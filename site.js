
// Global visitor map: exclude application pages from third-party tracking.
(function(){
  if (/^\/join(?:\/|$)/i.test(location.pathname) || document.getElementById('global-visitor-map')) return;
  const footer=document.querySelector('footer .wrap');
  if(!footer)return;
  const section=document.createElement('section');
  section.id='global-visitor-map';
  section.setAttribute('aria-label','Global website reach');
  section.style.cssText='padding:20px 0;text-align:center;border-top:1px solid var(--line,#ddd);';
  section.innerHTML='<h3 style="margin:0 0 12px;font-size:1rem">Global Website Reach</h3><a href="https://www.visitordots.com/details/vd_p0e6FeMr9udc7eKC1K8PiwfB" target="_blank" rel="noopener"><img src="https://map.visitordots.com/vmap/80143327057090.png" alt="Visitor map" style="display:block;width:100%;max-width:420px;height:auto;border:0;margin:0 auto"></a><a href="https://www.visitordots.com/create?widget=map&amp;theme_key=white-gray-dots&amp;dot_color=blue&amp;dot_shape=circle&amp;flag_theme=light&amp;columns=4&amp;maximum=24&amp;layout=footer&amp;from=widget" target="_blank" rel="noopener" style="font-size:0.75rem">Get a free visitor map like this</a>';
  footer.insertBefore(section,footer.querySelector('.foot.base'));
})();

const $=id=>document.getElementById(id);
const paths={
 mail:"M2 5h20v14H2z M2 6l10 8 10-8",
 campus:"M2 9h20L12 3z M5 12v6m5-6v6m4-6v6m5-6v6M2 21h20",
 menu:"M3 5h18M3 12h18M3 19h18",close:"M5 5l14 14M19 5 5 19",
 moon:"M21 14A9.4 9.4 0 0 1 10 3 9.5 9.5 0 1 0 21 14Z",
 sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
 scholar:"M1 9l11-5 11 5-11 5zM5 11v6q7 5 14 0v-6m3 0v6",
 orcid:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 10v6m0-9v.1M11 8v8h2a4 4 0 0 0 0-8z",
 dblp:"M4 3l9 4v10l-9-4zM11 8l9 4v10l-9-4z",down:"M6 9l6 6 6-6",
 search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
 download:"M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
 copy:"M9 9h12v12H9z M5 15H3V3h12v2",
 cube:"M2.7 6.7 12 1.5l9.3 5.2v10.6L12 22.5l-9.3-5.2zM3 7l9 5 9-5m-9 5v10M7.3 4.2l9.4 5.2v5.4",
 shield:"M12 2 3.5 5v6Q4 18 12 22q8-4 8.5-11V5zM8 12l3 3 5-6",
 stars:"M10 4c1 6 2 7 8 8-6 1-7 2-8 8-1-6-2-7-8-8 6-1 7-2 8-8ZM18 2v5m-2.5-2.5h5M19 16v5m-2.5-2.5h5",
 run:"M14 4a1.8 1.8 0 1 1 3.6 0A1.8 1.8 0 1 1 14 4M4 10l3-3 6 1-3 6 5 2v6M13 8l3 4h5M10 14l-4 5H2"
};
const icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" aria-hidden="true"><path d="'+paths[n]+'"/></svg>';
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i));
function theme(){let dark=document.documentElement.dataset.theme==='dark';$('theme').innerHTML=icon(dark?'sun':'moon');$('theme').title='Switch to '+(dark?'light':'dark')+' mode';$('theme').setAttribute('aria-label',$('theme').title)}
theme();$('theme').onclick=()=>{let el=document.documentElement;el.dataset.theme=el.dataset.theme==='dark'?'light':'dark';try{localStorage.hrTheme=el.dataset.theme}catch{}theme();drawWave()};
function toggleMenu(show){$('nav').classList.toggle('open',show);$('menu').setAttribute('aria-expanded',show);$('menu').innerHTML=icon(show?'close':'menu')}
$('menu').onclick=()=>toggleMenu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu')&&$('nav').classList.contains('open'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
if(!document.querySelector('#nav a[href="/"]')){const home=document.createElement('a');home.href='/';home.textContent='Home';document.getElementById('nav').prepend(home)}
const nav=[...document.querySelectorAll('nav a')];
function locate(){const path=location.pathname.replace(/index\.html$/,'');for(const a of nav){const u=new URL(a.href);if(u.pathname===path)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}}
window.addEventListener('scroll',locate,{passive:true});
const news=[
['Dec 2026','Our paper on <a href="https://arxiv.org/abs/2609.38114">streaming video diffusion</a> was accepted at <b>ICLR 2027</b>.'],
['Dec 2026','I gave an invited talk on <em><a href="https://www.integreat.no/events/public/tuesday-seminars/2026/1201.html">Towards Trustworthy AI Systems</a></em> at the University of Oslo’s Integreat seminar.'],
['Nov 2026','Lancaster hosted <a href="https://bmvc2026.bmva.org/">BMVC 2026</a>, where I served as Programme Chair.'],
['Sep 2026','I received the <b><a href="/ACM_CSUR_Associate_Editor_Hossein%20Rahmani.pdf" target="_blank" rel="noopener noreferrer">Outstanding Associate Editor Award</a></b> from ACM Computing Surveys.'],
['Oct 2026','I gave a keynote on privacy, copyright and security in AI systems at <a href="https://phy.xidian.edu.cn/info/1011/12483.htm">IWOP 2026</a>.'],
['Sep 2026','Our work on <a href="https://arxiv.org/abs/2606.02432">dexterous grasp generation</a> was accepted at NeurIPS 2026.'],
['Jun 2026','Five papers were accepted at ECCV 2026: <a href="https://doi.org/10.1007/978-3-032-37718-0_17">controllable human motion generation (spotlight)</a>, <a href="https://doi.org/10.1007/978-3-032-37592-6_31">HRDiT</a>, <a href="https://doi.org/10.1007/978-3-032-37086-0_29">automatic method illustration</a>, <a href="https://doi.org/10.1007/978-3-032-37432-5_24">strategic agent selection</a> and <a href="https://doi.org/10.1007/978-3-032-37324-3_37">GenHOI</a>.'],
['May 2026','ICML 2026 accepted our work on <a href="https://proceedings.mlr.press/v306/xiang26c.html">jailbreak attacks</a> and <a href="https://proceedings.mlr.press/v306/liu26gr.html">one-shot action recognition</a>.'],
['Apr 2026','IEEE Transactions on Robotics accepted our paper on <a href="https://doi.org/10.1109/tro.2026.3686251">object pose estimation</a>.'],
['Mar 2026','Our work on <a href="https://doi.org/10.1109/tpami.2026.3680873">zero-shot action recognition (DynaPURLS)</a> was accepted at IEEE TPAMI.'],
['Feb 2026','CVPR 2026 accepted <a href="https://openaccess.thecvf.com/content/CVPR2026/papers/Li_DiffGraph_An_Automated_Agent-driven_Model_Merging_Framework_for_In-the-Wild_Text-to-Image_CVPR_2026_paper.pdf">DiffGraph</a> and our study of <a href="https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Translating_Signals_to_Languages_for_sEMG-Based_Activity_Recognition_CVPR_2026_paper.pdf">activity recognition from muscle signals</a>.'],
['Feb 2026','I represented Lancaster University at the India AI Impact Summit as part of the UK delegation. <a href="https://www.lancaster.ac.uk/scc/about-us/news/lancasters-ai-research-expertise-showcased-at-major-international-summit">Lancaster University news coverage</a> (March 2026).'],
['Jan 2026','Two papers were accepted by the International Journal of Computer Vision: <a href="https://doi.org/10.1007/s11263-026-02761-y">visual privacy protection</a> and <a href="https://doi.org/10.1007/s11263-026-02734-1">Sports-QA</a>.'],
['Oct 2025','IJCV accepted our <a href="https://doi.org/10.1007/s11263-025-02646-6">survey of deep learning for object pose estimation</a>.'],
['Sep 2025','NeurIPS accepted our work on <a href="https://proceedings.neurips.cc/paper_files/paper/2025/hash/958b631012454391121f96fdc719d034-Abstract-Conference.html">zero-shot action recognition</a>.'],
['Jun 2025','We had three papers accepted at ICCV 2025: <a href="https://openaccess.thecvf.com/content/ICCV2025/papers/Hui_Boundary_Probing_for_Input_Privacy_Protection_When_Using_LMM_Services_ICCV_2025_paper.pdf">Boundary Probing for input privacy</a>, <a href="https://openaccess.thecvf.com/content/ICCV2025/papers/Li_DiffIP_Representation_Fingerprints_for_Robust_IP_Protection_of_Diffusion_Models_ICCV_2025_paper.pdf">DiffIP</a> and <a href="https://openaccess.thecvf.com/content/ICCV2025/papers/Zhang_Performing_Defocus_Deblurring_by_Modeling_its_Formation_Process_ICCV_2025_paper.pdf">defocus deblurring</a>.'],
['Apr 2025','ACM Computing Surveys accepted our <a href="https://doi.org/10.1145/3728633">survey of AI-generated content across data modalities</a>.'],
['Mar 2025','IEEE TPAMI accepted our study of <a href="https://doi.org/10.1109/tpami.2025.3552132">9-DoF object pose estimation (Diff9D)</a>.'],
['Feb 2025','Two papers were accepted at CVPR 2025: <a href="https://openaccess.thecvf.com/content/CVPR2025/papers/Li_LongDiff_Training-Free_Long_Video_Generation_in_One_Go_CVPR_2025_paper.pdf">LongDiff</a> and <a href="https://openaccess.thecvf.com/content/CVPR2025/papers/Hui_An_Image-like_Diffusion_Method_for_Human-Object_Interaction_Detection_CVPR_2025_paper.pdf">human-object interaction detection</a>.'],
['Jan 2025','Our group had papers accepted at ICLR (<a href="https://proceedings.iclr.cc/paper_files/paper/2025/hash/af5509c72a244497c999ac39ba068ff4-Abstract-Conference.html">GaussianBlock</a>) and ICRA (<a href="https://doi.org/10.1109/icra55743.2025.11127837">MonoDiff9D</a>).'],
['Apr 2024','Our research on using large language models for sign language translation was featured by Lancaster University. <a href="https://research.lancaster-university.uk/en/clippings/can-large-language-models-llms-translate-sign-language/">Can Large Language Models translate Sign Language?</a>'],
['Oct 2019','Our collaborative forensic hand identification research was featured by BBC Radio 4 and the Daily Mail. <a href="https://research.lancaster-university.uk/en/persons/hossein-rahmani/">University media records</a>.'],
['Dec 2016','Our Australian research applying computer vision to gravel soil assessment was featured in World Soil Day coverage. <a href="https://soilswest.org.au/project/new-approaches-to-assessing-gravel-and-sampling-inverted-soils/">SoilsWest research project</a>.']];
function showNews(all=false){$('news').innerHTML=news.slice(0,all?news.length:4).map(([d,t])=>'<li><time>'+d+'</time><div>'+t+'</div></li>').join('');$('moreNews').innerHTML=(all?'Show less':'View all news')+icon('down');$('moreNews').setAttribute('aria-expanded',all)}
showNews();$('moreNews').onclick=()=>showNews($('moreNews').getAttribute('aria-expanded')!=='true');
const journals={'PR':'Pattern Recognition','IJCV':'International Journal of Computer Vision','TPAMI':'IEEE Transactions on Pattern Analysis and Machine Intelligence','T-RO':'IEEE Transactions on Robotics','CSUR':'ACM Computing Surveys','TMM':'IEEE Transactions on Multimedia','TIP':'IEEE Transactions on Image Processing','TGRS':'IEEE Transactions on Geoscience and Remote Sensing'};
const conferences={'ICLR':'International Conference on Learning Representations','CVPR':'IEEE/CVF Conference on Computer Vision and Pattern Recognition','ICCV':'IEEE International Conference on Computer Vision','ECCV':'European Conference on Computer Vision','NeurIPS':'Advances in Neural Information Processing Systems','ICML':'International Conference on Machine Learning','ICRA':'IEEE International Conference on Robotics and Automation','ACM MM':'ACM International Conference on Multimedia','ICPR':'International Conference on Pattern Recognition','AAAI':'AAAI Conference on Artificial Intelligence'};
function officialPublication(p){
 if(p.official) return p.official;
 if(p.url && !/arxiv\.org|scholar\.google\.com|dblp\.org/.test(p.url)) return p.url;
 const match=p.supplement && decodeURIComponent(p.supplement).match(/\/esm\/(?:chp|art):(10\.[^/]+\/[^/]+)\//);
 return match?'https://doi.org/'+match[1]:'';
}
Object.assign(conferences,{
 BMVC:'British Machine Vision Conference',WACV:'IEEE/CVF Winter Conference on Applications of Computer Vision',
 ICASSP:'IEEE International Conference on Acoustics, Speech and Signal Processing',
 ICME:'IEEE International Conference on Multimedia and Expo',ACCV:'Asian Conference on Computer Vision',
 IPTA:'International Conference on Image Processing Theory, Tools and Applications',
 IJCB:'IEEE International Joint Conference on Biometrics',
 IDC:'International Conference on Digital Content, Multimedia Technology and its Applications',
 PDCCS:'International Conference on Parallel and Distributed Computing and Communication Systems',
 'ICCV Workshop':'IEEE/CVF International Conference on Computer Vision Workshops',
 'ECCV Workshop':'European Conference on Computer Vision Workshops'
});
function publicationType(p){
 return p.type || (journals[p.venue]?'article':/^(arXiv|Preprint|Unspecified)$/.test(p.venue)?'misc':'inproceedings');
}
function bib(p){
 const type=publicationType(p), preprint=type==='misc';
 const fields={title:'{'+p.title+'}',author:p.authors.split(', ').join(' and ')};
 if(type==='article')fields.journal=journals[p.venue]||p.venue;
 if(type==='incollection'||type==='inproceedings')fields.booktitle=conferences[p.venue]||p.venue;
 if(preprint)fields.note='Preprint';
 if((p.note==='Accepted'||p.id===105) && !officialPublication(p) && !preprint)fields.note='Accepted for publication';
 Object.assign(fields,{year:p.year,volume:p.volume,number:p.number,pages:p.pages?.replace(/[-–]+/,'--'),articleno:p.articleno,
 series:p.series,publisher:p.publisher,doi:p.doi,url:preprint?(p.preprint||p.manuscript):officialPublication(p)});
 const key=p.authors.split(',')[0].split(' ').pop().replace(/[^A-Za-z]/g,'')+p.year+'pub'+p.id;
 const rows=Object.entries(fields).filter(([,v])=>v).map(([k,v])=>{
   const value=['url','doi'].includes(k)?v:String(v).replace(/[&%_#$]/g,'\\$&');
   return '  '+k+' = {'+value+'}';
 });
 return '@'+type+'{'+key+',\n'+rows.join(',\n')+'\n}';
}
const save=(s,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'application/x-bibtex'}));a.download=name+'.bib';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
let timer;
async function copy(s,button){let ok=true;try{await navigator.clipboard.writeText(s)}catch{const e=document.createElement('textarea');e.value=s;($('cite').open?$('cite'):document.body).append(e);e.select();ok=document.execCommand('copy');e.remove()}
clearTimeout(timer);if(button===$('copy')){button.textContent=ok?'Copied':'Select text above';timer=setTimeout(()=>button.innerHTML=icon('copy')+'Copy citation',1800)}else{$('toast').textContent=ok?'Email copied':s;timer=setTimeout(()=>$('toast').textContent='',2500)}}
$('copyEmail').onclick=()=>copy('h.rahmani@lancaster.ac.uk');
$('close').onclick=()=>$('cite').close();
function cite(p){$('citeTitle').textContent=publicationType(p)==='misc'?'BibTeX Citation (Preprint)':'BibTeX Citation';const s=bib(p);$('cite').querySelector('textarea').value=s;$('save').onclick=()=>save(s,'rahmani-'+p.year+'-'+p.id);$('copy').onclick=()=>copy(s,$('copy'));$('cite').showModal()}
const q=$('query'),y=$('year'),v=$('venue'),sort=$('sort');
for(const k of ['year','venue'])for(const a of [...new Set(publications.map(p=>p[k]))].sort(k==='year'?(a,b)=>b-a:undefined))$(k).add(new Option(a,a));
const themeTopics={'Trustworthy, Privacy-Preserving and Secure AI':['Trustworthy AI'],'Generative AI and Multimodal Foundation Models':['Generative AI','Multimodal Learning'],'Human Action Understanding and 3D Perception':['Human Motion','3D Vision & Robotics','Visual Recognition']};
const coreRanks={CVPR:'A*',ICCV:'A*',ECCV:'A*',NeurIPS:'A*',ICML:'A*',ICLR:'A*','ACM MM':'A*',AAAI:'A*',ICRA:'A*',ICPR:'B'};
let topic='',limit=6,filtered=[];
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
function presentationLabel(p) {
  const note = distinction(p);
  return note ? 'Conference (' + (note === 'Oral' ? 'oral' : note) + ')' : '';
}
function distinction(p) {
  return ['Oral','Spotlight','Best Scientific Paper Award'].includes(p.note) ? p.note : '';
}
// Both the Publications page and the collaboration map use the same records and actions.
function renderPublicationList(container,records,groupYears=true){
 container.innerHTML=records.map((p,i)=>(groupYears&&(i===0||records[i-1].year!==p.year)?'<h3 class="pub-year">'+p.year+'</h3>':'')+'<article><div class="venue">'+p.venue+' '+p.year+(distinction(p)?'<span class="distinction">'+presentationLabel(p)+'</span>':'<small>'+(({article:'Journal',misc:'Preprint',book:'Book',incollection:'Book chapter'})[publicationType(p)]||'Conference')+'</small>')+'</div><div><h3><a class="title" href="'+(officialPublication(p)||p.preprint||p.manuscript||p.record||'#')+'">'+p.title+'</a></h3><p>'+p.authors.replace(/\b(?:Hossein|H) Rahmani\b/g,name=>'<strong>'+name+'</strong>')+'</p><div class="actions">'+(officialPublication(p)?'<a href="'+officialPublication(p)+'">Official publication</a>':'')+(p.preprint?'<a href="'+p.preprint+'">arXiv</a>':'')+resourceLinks(p)+(p.record?'<a href="'+p.record+'">'+(p.record.includes('scholar.google.com')?'Scholar':p.record.includes('/journals/corr/')?'DBLP (preprint)':'DBLP')+'</a>':'')+'<button data-id="'+p.id+'">'+(publicationType(p)==='misc'?'BibTeX (preprint)':'BibTeX')+'</button><span>'+p.topics.join(' · ')+'</span></div></div></article>').join('');
 container.onclick=e=>{
  const button=e.target.closest('button[data-id]');
  if(button)cite(publications.find(p=>p.id===Number(button.dataset.id)));
 };
}
const graphSubtopics={'Privacy':[14,19,110,117],'Security':[6,8,39,47,80,110],'Safety':[6,8,114],'Reliability & authenticity':[96,106,107],'Copyright & IP protection':[20,80,86,112]};
function render(reset=true){
 if(reset)limit=6;
 const words=q.value.toLowerCase().trim().split(/\s+/).map(clean);
 filtered=publications.filter(p=>{const field=clean([p.title,p.authors,p.year,p.venue,distinction(p),resourceSearchText(p),journals[p.venue]||conferences[p.venue],...p.topics,...Object.keys(graphSubtopics).filter(t=>graphSubtopics[t].includes(p.id))].join(' '));return (!window.researchGraphThroughYear||p.year<=window.researchGraphThroughYear)&&(!topic||p.topics.includes(topic)||themeTopics[topic]?.some(t=>p.topics.includes(t)))&&(!y.value||p.year===+y.value)&&(!v.value||p.venue===v.value)&&words.every(w=>field.includes(w))});
 if(sort.value==='older')filtered.sort((a,b)=>a.year-b.year);if(sort.value==='alpha')filtered.sort((a,b)=>a.title.localeCompare(b.title));
 for(const a of $('topics').children)a.setAttribute('aria-pressed',a.dataset.topic===topic);
 window.researchGraphRecords=filtered.slice();if(window.researchGraphFilter)filtered=filtered.filter(p=>window.researchGraphFilter.has(p.id));window.dispatchEvent(new Event('publication-results-changed'));const n=filtered.length;$('count').textContent='Showing '+Math.min(n,limit)+' of '+n+(n===1?' publication':' publications');$('reset').hidden=!(window.researchGraphThroughYear||window.researchGraphFilter||q.value||topic||y.value||v.value||sort.value!=='recent');$('export').hidden=!n;
 renderPublicationList($('results'),filtered.slice(0,limit),sort.value!=='alpha');
 if(!n)$('results').innerHTML='<p>No papers match these filters. Try a different title, year or author.</p>';
 $('more').hidden=n<=limit;
}
for(const t of ['',...Object.keys(themeTopics)]){const b=document.createElement('button');b.textContent=t||'All topics';b.dataset.topic=t;b.onclick=()=>{window.researchGraphFilter=null;topic=t;render()};$('topics').append(b)}
if(location.pathname==='/publications/'){const sub=document.createElement('select');sub.setAttribute('aria-label','Trustworthy AI subtopic');sub.add(new Option('All subtopics',''));Object.keys(graphSubtopics).forEach(t=>sub.add(new Option(t,t)));document.getElementById('year').before(sub);sub.onchange=()=>{window.researchGraphFilter=sub.value?new Set(graphSubtopics[sub.value]):null;render()};document.getElementById('reset').addEventListener('click',()=>{sub.value=''})}
for(const el of [q,y,v,sort])el.oninput=()=>{if(el!==sort)window.researchGraphFilter=null;render()};
function reset(t='',word=''){window.researchGraphThroughYear=null;window.dispatchEvent(new Event('publication-clear-filters'));window.researchGraphFilter=null;topic=t;q.value=word;y.value=v.value='';sort.value='recent';render()}
function jump(t,word){if(location.pathname!='/publications/'){location.href='/publications/?topic='+encodeURIComponent(t||'')+'&q='+encodeURIComponent(word||'');return}reset(t,word);$('publications').scrollIntoView()}
$('reset').onclick=()=>reset();$('more').onclick=()=>{const old=limit;limit+=8;render(false);$('results').querySelectorAll('article')[old]?.querySelector('a').focus({preventScroll:true})};
$('export').onclick=()=>save(filtered.map(bib).join('\n\n'),'rahmani-publications');
window.addEventListener('research-graph-filter',()=>render());
render();
for(const [i,label] of [['shield','Trustworthy, Privacy-Preserving and Secure AI'],['stars','Generative AI and Multimodal Foundation Models'],['cube','Human Action Understanding and 3D Perception']]){
 const b=document.createElement('button');b.innerHTML='<span>'+icon(i)+'</span>'+label;b.title='Show related papers';b.onclick=()=>jump(label);$('areas')?.append(b)
}
const pi='Principal Investigator',co='Co-Investigator',base='https://research.lancaster-university.uk/en/';
const grants=[
['2025–2026','SPRITE+','Accessibility of AI face anti-spoofing for marginalised Australian communities',pi,'EPSRC','sprite-assessing-the-accessibility-of-ai-based-face-anti-spoofing'],
['2020–2024','TAILOR','Foundations of trustworthy AI through reasoning, learning and optimisation',pi,'European Commission · Horizon 2020','h2020-foundations-of-trustworthy-ai-integrating-reasoning-learnin'],
['2019–2024','H-Unique','Using anatomical variation to distinguish individual hands in images',co,'European Research Council','h-unique-in-search-of-uniqueness-harnessing-anatomical-hand-varia'],
['2022–2023','Station 10','Accelerated Knowledge Transfer Project with Station 10 Ltd',pi,'Innovate UK and Station10 Limited'],
['2021–2022','Tackling Waste Crime','IAA: Tackling Waste Crime through Satellite Imagery Data',pi,'EPSRC and ESRC'],
['2020–2024','Target-Aware High-Quality Video Generation','Target-Aware High-Quality Video Generation via 3D CNN based Self-Supervised Adversary Learning',co,'Huawei Technologies Co., Ltd.'],
['2021–2022','Biometric AI','IAA: Biometric-based artificial intelligence to identify suspects of serious crime in large datasets',co,'EPSRC and ESRC','https://wp.lancs.ac.uk/icvl/2021/07/30/biometric-based-artificial-intelligence-to-identify-suspects-of-serious-crime-in-large-datasets/'],
['2019–2020','FAST','Fast autonomous screening on trains',pi,'Defence and Security Accelerator (DASA) · Digital Rail Limited','fast-autonomous-screening-on-trains'],
['2018–2019','Healthcare Robotics','3D computer vision for automated healthcare monitoring',co,'With Mohammed Bennamoun, principal investigator']];
function projects(){const filter=$('grantRole').value;$('projects').innerHTML=grants.filter(g=>!filter||g[3]===filter).map(([d,title,desc,role,info,url])=>'<div class="project"><time>'+d+'</time><div><h3><a href="'+(url?.startsWith('https://')?url:base+(url?'projects/'+url+'/':'persons/hossein-rahmani/'))+'">'+title+'</a></h3>'+desc+'</div><div><strong>'+role+'</strong><p>'+info+'</p></div></div>').join('')}
$('grantRole').onchange=projects;projects();locate();

/* Publication records are the single source for both sets of resource links. */
function resourceEntries(p) {
  const links = new Map();
  if (p.supplement) links.set(p.supplement, p.supplement.endsWith('.zip') ? 'Supp. (ZIP)' : 'Supp. (PDF)');
  if (p.appendix) links.set(p.appendix, p.appendixLabel || 'Appendix');

  if (p.code) links.set(p.code, p.codeLabel || 'Code');
  if (p.project && !links.has(p.project)) links.set(p.project, p.projectLabel || 'Project page');
  for (const [label,url] of p.resources || []) links.set(url,label);
  for (const [label,url] of p.datasets || []) links.set(url,label);
  return links;
}

function resourceSearchText(p) {
  return [p.resourceName, ...resourceEntries(p).values(),
    p.datasets ? 'dataset' : '', p.supplement || p.appendix ? 'supplementary material' : '',
    p.datasets?.some(([name])=>name.includes('UWA3DII')) ? 'UWAII3D UWA 3D II' : ''].join(' ');
}

function resourceLinks(p) {
  return Array.from(resourceEntries(p), ([url,label]) => {
    if (!/^https?:\/\//i.test(url)) return '';
    const a = document.createElement('a');
    a.href = url;
    a.textContent = label;
    a.setAttribute('aria-label', label+' for '+(p.resourceName || p.title));
    return a.outerHTML;
  }).join('');
}

function setupResources() {
  const list = $('resourceList');
  if (!list) return;
  const groups = Object.values(themeTopics);
  const records = publications.filter(p=>p.code || p.project || p.resources?.length);
  const pinned = [61,20,24,60,41,7,19,4,15];
  const rank = p => pinned.includes(p.id) ? pinned.indexOf(p.id) : pinned.length;
  const items = records.filter(p=>!p.resourceGroup || !records.some(r=>r.id===p.resourceGroup))
    .sort((a,b)=>rank(a)-rank(b) || b.year-a.year);
  const buttons = Array.from($('resourceFilters').querySelectorAll('button'));
  const search = $('resourceSearch'), more = $('resourceMore');
  let active = 0, expanded = false;
  function draw() {
    const words = search.value.trim().toLowerCase().split(/\s+/);
    const matches = items.filter(p=>{
      const topics = p.resourceThemes || groups.map((g,i)=>g.some(t=>p.topics.includes(t)) ? i : -1);
      const text = [resourceSearchText(p),p.title,p.authors,p.venue,p.year,distinction(p),p.codeLabel,p.projectLabel,p.code,p.project,
        ...p.topics,...(p.resources || []).flat()].join(' ').toLowerCase();
      return (!active || topics.includes(active-1)) && words.every(w=>text.includes(w));
    });
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
    list.replaceChildren();
    const shown = expanded ? matches : matches.slice(0,9);
    for (const p of shown) {
      const li = document.createElement('li');
      const meta = document.createElement('small'), heading = document.createElement('h4');
      const paper = document.createElement('a'), actions = document.createElement('div');
      meta.textContent = [p.venue,p.year,presentationLabel(p)].filter(Boolean).join(' · ');
      paper.href = officialPublication(p) || p.preprint || p.record || p.project || p.code;
      paper.textContent = p.resourceName || p.title;
      paper.title = p.title;
      heading.append(paper);
      actions.className = 'actions';
      actions.innerHTML = resourceLinks(p);
      li.append(meta,heading,actions);
      list.append(li);
    }
    $('resourceCount').textContent = matches.length ? 'Showing '+shown.length+' of '+matches.length+
      (matches.length===1?' project':' projects') : 'No matches. Try a different theme or search term.';
    more.hidden = matches.length<=9;
    more.textContent = expanded ? 'Show fewer projects' : 'Show all '+matches.length+' projects';
    more.setAttribute('aria-expanded',String(expanded));
  }
  buttons.forEach((b,i)=>b.onclick=()=>{active=i;expanded=false;draw()});
  search.oninput=()=>{expanded=false;draw()};
  more.onclick=()=>{
    expanded=!expanded;draw();
    if (!expanded) $('resourceFilters').scrollIntoView({block:'start'});
  };
  draw();
}
setupResources();
