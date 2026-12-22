// The original paper card is the fallback. Set data-enabled="false" on the
// script in research/index.html to restore it for everyone.
(() => {
  'use strict';
  if (document.currentScript?.dataset.enabled !== 'true' ||
      new URLSearchParams(location.search).get('contributions') === 'classic' ||
      !window.HTMLDialogElement?.prototype.showModal) return;

  const titleLink = document.querySelector('#featured .featured-card h3 a[href="https://arxiv.org/pdf/1602.00828"]');
  const card = titleLink?.closest('article');
  const figure = card?.querySelector('img[src="figures/research-2.webp"]');
  if (!figure || card.classList.contains('rn-card')) return;

  // Crops refer to the existing 1000 × 410 illustration, Fig. 2 (training).
  const stages = [
    ['Overview', '0 18 1000 392', 'Can a model recognise an action from a camera angle it has never seen?',
     'A gesture can look very different from above and from the side. We trained one network to map different views of a movement to a shared representation, without needing to know the camera angle.',
     'Training pipeline from motion capture to a shared representation.'],
    ['3D motion', '42 36 443 155', 'Start with a recorded movement',
     'We fitted a 3D body model to a motion capture sequence. This let us change the camera angle while keeping the movement exactly the same.',
     'A 3D human model followed by four poses from the same motion sequence.'],
    ['Camera views', '660 41 303 195', 'One movement, 108 camera angles',
     'We projected each movement through 108 virtual cameras. The red lines trace visible points over time. Compare the paths from above with those from the side.',
     'Two synthetic views of the same movement, with red trajectories linking successive poses.'],
    ['Shared model', '247 206 423 201', 'Learn what the views share',
     'Each motion sequence had its own identifier. The network learnt to predict the same identifier from every view. We then used its features to classify actions in real videos.',
     'View-specific motion histograms feeding the R-NKTM neural network from right to left.']
  ];

  // Rahmani, Mian & Shah, IEEE TPAMI 2018, Table 3. Published percentages,
  // including the reported means. R-NKTM and the earlier NKTM, respectively.
  const mean = [67.4, 63.5];
  const splits = [
    ['1 + 2', {3: [64.9, 60.1], 4: [67.7, 61.3]}],
    ['1 + 3', {2: [61.2, 57.1], 4: [68.4, 65.1]}],
    ['1 + 4', {2: [64.9, 61.6], 3: [70.1, 66.8]}],
    ['2 + 3', {1: [73.6, 70.6], 4: [66.5, 59.5]}],
    ['2 + 4', {1: [73.6, 73.2], 3: [60.8, 59.3]}],
    ['3 + 4', {1: [75.5, 72.5], 2: [61.2, 54.5]}]
  ];

  const launch = document.createElement('div');
  launch.className = 'rn-launch';
  launch.innerHTML = `
    <button type="button" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/></svg>Explore method</button>
    <button type="button" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18M8 16v-5m5 5V5m5 11V8"/></svg>Compare results</button>`;

  const dialog = document.createElement('dialog');
  dialog.className = 'rn';
  dialog.setAttribute('aria-labelledby', 'rn-title');
  dialog.innerHTML = `
    <div class="rn-top"><strong>IEEE TPAMI · 2018</strong>
      <button type="button" class="rn-close" aria-label="Close paper explorer" autofocus>×</button>
    </div>
    <h2 id="rn-title"></h2>
    <p class="rn-by">Hossein Rahmani, Ajmal Mian and Mubarak Shah</p>
    <div class="rn-modes" role="group" aria-label="Paper sections">
      <button type="button" aria-controls="rn-method">Method</button>
      <button type="button" aria-controls="rn-comparison">Results</button>
    </div>
    <div id="rn-method">
      <div class="rn-stages" role="group" aria-label="Explore Figure 2"></div>
      <div class="rn-grid">
        <div class="rn-visual">
          <svg role="img" preserveAspectRatio="xMidYMid meet">
            <image width="1000" height="410"/>
          </svg>
          <p hidden>See Figure 2 in the linked paper.</p>
        </div>
        <div class="rn-text" aria-live="polite" aria-atomic="true">
          <strong>Figure 2 · R-NKTM</strong><h3></h3><p></p>
        </div>
      </div>
    </div>
    <div id="rn-comparison" hidden>
      <p>We trained the action classifier on two camera views and tested it on a third. Select an accuracy to compare the two models on that split.</p>
      <div class="rn-grid">
        <table>
          <caption>UWA3DII · R-NKTM accuracy (%)</caption>
          <thead><tr><th scope="col">Train</th><th scope="col">Test 1</th><th scope="col">Test 2</th><th scope="col">Test 3</th><th scope="col">Test 4</th></tr></thead>
          <tbody></tbody>
        </table>
        <div class="rn-bars">
          <div aria-live="polite" aria-atomic="true">
            <strong>Table 3 · Accuracy</strong><h3></h3>
            <div class="rn-stat">R-NKTM <b></b></div><div class="rn-track"><span></span></div>
            <div class="rn-stat">NKTM <b></b></div><div class="rn-track"><span></span></div>
            <p></p>
          </div>
          <button type="button" class="rn-mean">Mean of all 12 splits</button>
        </div>
      </div>
    </div>
    <div class="rn-links">
      <a href="https://doi.org/10.1109/TPAMI.2017.2691768">Journal article ↗</a>
      <a href="https://www.crcv.ucf.edu/papers/07893732.pdf#page=2" class="rn-source">Figure 2 (PDF) ↗</a>
      <a href="https://research.lancaster-university.uk/en/datasets/uwa3dii-dataset-rgb/">UWA3DII RGB ↗</a>
    </div>`;

  const find = selector => dialog.querySelector(selector);
  const all = selector => [...dialog.querySelectorAll(selector)];
  const mark = (buttons, current) => buttons.forEach(button =>
    button.setAttribute('aria-pressed', String(button === current)));
  find('h2').textContent = titleLink.textContent;
  all('a').forEach(a => { a.target = '_blank'; a.rel = 'noopener noreferrer'; });
  const svg = find('svg');
  const image = find('image');
  image.addEventListener('error', () => {
    svg.style.display = 'none';
    find('.rn-visual p').hidden = false;
  });

  const stageButtons = stages.map(([name, box, heading, description, alt]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.onclick = () => {
      mark(stageButtons, button);
      svg.setAttribute('viewBox', box);
      svg.setAttribute('aria-label', alt);
      find('.rn-text h3').textContent = heading;
      find('.rn-text p').textContent = description;
    };
    find('.rn-stages').append(button);
    return button;
  });
  stageButtons[0].click();

  function compare(button, heading, [current, previous]) {
    mark(all('#rn-comparison button'), button);
    find('.rn-bars h3').textContent = heading;
    [current, previous].forEach((value, i) => {
      all('.rn-stat b')[i].textContent = value.toFixed(1) + '%';
      all('.rn-track span')[i].style.width = value + '%';
    });
    find('.rn-bars p').textContent = 'R-NKTM improves on NKTM by ' +
      (current - previous).toFixed(1) + ' percentage points.';
  }
  for (const [train, tests] of splits) {
    const tr = find('tbody').insertRow();
    const th = document.createElement('th');
    th.scope = 'row';
    th.textContent = train;
    tr.append(th);
    for (let test = 1; test <= 4; test++) {
      const cell = tr.insertCell();
      const values = tests[test];
      if (!values) {
        cell.textContent = '–';
        cell.setAttribute('aria-label', 'Training view');
        continue;
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = values[0].toFixed(1);
      button.setAttribute('aria-label', 'Train ' + train + ', test ' + test + ', accuracy ' + button.textContent + '%');
      button.onclick = () => compare(button, 'Train ' + train + ' → Test ' + test, values);
      cell.append(button);
    }
  }
  const average = find('.rn-mean');
  average.onclick = () => compare(average, 'Mean across 12 splits', mean);
  average.click();

  const modes = all('.rn-modes button');
  function show(index) {
    mark(modes, modes[index]);
    find('#rn-method').hidden = index !== 0;
    find('#rn-comparison').hidden = index !== 1;
    if (!index && !image.hasAttribute('href')) image.setAttribute('href', figure.src);
    const source = find('.rn-source');
    source.hash = index ? 'page=11' : 'page=2';
    source.textContent = index ? 'Table 3 (PDF) ↗' : 'Figure 2 (PDF) ↗';
  }
  modes.forEach((button, i) => {
    button.onclick = () => show(i);
    launch.children[i].onclick = () => {
      show(i);
      dialog.showModal();
      dialog.scrollTop = 0;
    };
  });
  find('.rn-close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  document.body.append(dialog);
  card.classList.add('rn-card');
  figure.alt = 'R-NKTM training with synthetic views of a motion capture sequence';
  card.append(launch);
})();
