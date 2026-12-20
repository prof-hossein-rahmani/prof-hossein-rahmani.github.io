"""Refresh the public Scholar statistics. Never replace the cache with a partial response."""
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import urllib.request

PROFILE = 'zFyT_gwAAAAJ'
URL = 'https://scholar.google.com/citations?user=' + PROFILE + '&hl=en'


class Profile(HTMLParser):
    def __init__(self):
        super().__init__()
        self.fields = {'name': [], 'stats': [], 'years': [], 'bars': []}
        self.field = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        css = attrs.get('class', '').split()
        if attrs.get('id') == 'gsc_prf_in':
            self.field = 'name'
        elif 'gsc_rsb_std' in css:
            self.field = 'stats'
        elif 'gsc_g_t' in css:
            self.field = 'years'
        elif 'gsc_g_al' in css:
            self.field = 'bars'

    def handle_data(self, text):
        if self.field and text.strip():
            self.fields[self.field].append(text.strip())
            self.field = None

    def handle_endtag(self, tag):
        self.field = None


def parse(html, today):
    parser = Profile()
    parser.feed(html)
    f = parser.fields
    if 'hossein rahmani' not in ' '.join(f['name']).lower():
        raise ValueError('No matching public profile. Previous snapshot retained.')
    def numbers(key):
        return [int(re.sub(r'[,\s]', '', v)) for v in f[key]]
    stats = numbers('stats')
    years, bars = numbers('years'), numbers('bars')
    if len(stats) != 6 or len(years) != len(bars) or len(years) < 3:
        raise ValueError('Incomplete metrics or citation graph')
    total, h, i10 = stats[::2]
    if not (total >= h*h and 10 <= h <= i10 <= total//10 and min(bars) >= 0
            and max(bars) <= total and 1950 < years[0] and today.year-1 <= years[-1] <= today.year
            and years == list(range(years[0], years[-1]+1))):
        raise ValueError('Unexpected Scholar values')
    return dict(profile=PROFILE, updated=today.isoformat(), citations=total, h=h,
                i10=i10, annual=list(zip(years, bars)))


if __name__ == '__main__':
    request = urllib.request.Request(URL, headers={'User-Agent': 'RahmaniAcademicProfile/1.0 (+https://prof-hossein-rahmani.github.io/)'})
    with urllib.request.urlopen(request, timeout=25) as response:
        data = parse(response.read().decode('utf-8'), datetime.now(timezone.utc).date())
    Path('metrics.json').write_text(json.dumps(data, indent=2) + '\n')
    print('Verified Scholar profile and annual metrics for', data['updated'])
