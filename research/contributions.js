// Each name in the script's data-enabled attribute enables one enhancement.
// Omit any name to bring back that card's original markup, or use
// ?contributions=classic to preview the whole section without enhancements.
(() => {
  'use strict';
  const enabled = (document.currentScript?.dataset.enabled || '').split(/\s+/);
  if (!window.HTMLDialogElement?.prototype.showModal ||
      new URLSearchParams(location.search).get('contributions') === 'classic') return;

  // Set data-cnn="manual" to restore only the earlier book demo.
  const animated = document.currentScript?.dataset.cnn === 'animation' &&
    typeof window.createCNNBookTour === 'function';
  const button = (label, action) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.onclick = action;
    return b;
  };

  function choices(host, labels, initial, change) {
    const select = index => {
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
      change(index);
    };
    const buttons = labels.map((label, i) => button(label, () => select(i)));
    host.append(...buttons);
    select(initial);
  }

  function link(text, href) {
    const a = document.createElement('a');
    a.textContent = text + ' ↗';
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }

  function install({id, number, alt, venue, authors, actions, pages, resources, build}) {
    if (!enabled.includes(id)) return;
    const img = document.querySelector('#featured .featured-card img[src="figures/research-' + number + '.webp"]');
    const card = img?.closest('article');
    const title = card?.querySelector('h3 a');
    if (!title || card.classList.contains('rn-card')) return;
    const launcher = document.createElement('div');
    launcher.className = 'rn-launch';
    const dialog = document.createElement('dialog');
    dialog.className = 'rn rx';
    dialog.setAttribute('aria-labelledby', 'rx-' + id);
    dialog.innerHTML = `
      <div class="rn-top"><strong></strong>
        <button type="button" class="rn-close" aria-label="Close explorer" autofocus>×</button>
      </div>
      <h2></h2><p class="rn-by"></p>
      <div class="rn-modes" role="group" aria-label="Explore this contribution"></div>
      <div class="rx-part"></div><div class="rx-part"></div>
      <div class="rn-links"></div>`;
    const find = s => dialog.querySelector(s);
    find('strong').textContent = venue;
    find('h2').id = 'rx-' + id;
    find('h2').textContent = title.textContent;
    find('.rn-by').textContent = authors;
    find('.rn-close').onclick = () => dialog.close();
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    });
    const parts = [...dialog.querySelectorAll('.rx-part')];
    let onPage;
    const tabs = pages.map((name, index) => {
      parts[index].id = 'rx-' + id + '-' + index;
      const b = button(name, () => {
        tabs.forEach((tab, i) => {
          tab.setAttribute('aria-pressed', String(i === index));
          parts[i].hidden = i !== index;
        });
        dialog.scrollTop = 0;
        if (dialog.open) onPage?.(index === 0);
      });
      b.setAttribute('aria-controls', parts[index].id);
      return b;
    });
    find('.rn-modes').append(...tabs);
    const footer = find('.rn-links');
    resources(title.href).forEach(([label, url]) => footer.append(link(label, url)));
    const icons = [
      id === 'cnn' && animated ? 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM10 8l6 4-6 4Z' : 'm12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
      id === 'cnn' ? 'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14' : 'M3 3v18h18M8 16v-5m5 5V5m5 11V8'
    ];
    let ready = false;
    actions.forEach((name, i) => {
      const b = button(name, () => {
        if (!ready) {
          onPage = build(parts[0], parts[1], img.src);
          ready = true;
        }
        tabs[i].click();
        dialog.showModal();
        onPage?.(i === 0);
        dialog.scrollTop = 0;
      });
      b.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[i] + '"/></svg>');
      b.setAttribute('aria-haspopup', 'dialog');
      launcher.append(b);
    });
    document.body.append(dialog);
    img.alt = alt;
    card.classList.add('rn-card');
    card.append(launcher);
    if (id === 'signllm') {
      const inline = document.createElement('div');
      inline.style.cssText = 'width:100%;margin:8px 0';
      img.insertAdjacentElement('afterend', inline);
      signAnimation(inline, img.src);
      img.hidden = true;
      img.style.display = 'none';
    }
  }

  // A new teaching example for Chapter 4. Unit stride, valid, zero bias,
  // CNN cross-correlation convention (no kernel reversal).
  function manualConvolution(lab) {
    lab.innerHTML = `
      <div class="rn-stages" role="group" aria-label="Choose a filter"></div>
      <p class="rx-note">Select a number in the output to see which nine pixels produced it. Try the same position with a different filter.</p>
      <div class="rx-math">
        <div><h3>Input image</h3><div class="rx-input"></div></div>
        <div><h3>Filter</h3><div class="rx-kernel"></div></div>
        <div><h3>Output</h3><div class="rx-output" role="group" aria-label="Choose output position"></div></div>
      </div>
      <div class="rx-sum" aria-live="polite" aria-atomic="true"><b></b><p></p></div>
      <p class="rx-caption">Teaching example for Chapter 4. The filter moves one pixel at a time, with no padding, bias or filter reversal.</p>`;
    const input = ['0000000','0011100','0011100','0011100','0011110','0011110','0000000'].join('').split('').map(Number);
    const filters = [
      ['Vertical edges', [-1,0,1, -2,0,2, -1,0,1], 1, 'The right column contributes positively and the left negatively. A positive value indicates a rise in brightness from left to right.'],
      ['Horizontal edges', [-1,-2,-1, 0,0,0, 1,2,1], 1, 'This filter compares the bottom row with the top. A horizontal boundary gives a strong response.'],
      ['Average', [1,1,1, 1,1,1, 1,1,1], 9, 'Each pixel has weight 1/9. The output is the proportion of bright pixels inside the highlighted square.']
    ];
    const get = name => lab.querySelector('.rx-' + name);
    function grid(name, values) {
      return values.map(value => {
        const cell = document.createElement('span');
        cell.textContent = value;
        get(name).append(cell);
        return cell;
      });
    }
    const pixels = grid('input', input);
    pixels.forEach((p,i) => { p.className = input[i] ? 'rx-bright' : 'rx-dark'; });
    const kernel = grid('kernel', filters[0][1]);
    const positions = Array.from({length:25}, (_, i) => {
      const first = Math.floor(i/5)*7 + i%5;
      return [0,1,2,7,8,9,14,15,16].map(offset => first + offset);
    });
    let selected = 11, filter = 0;
    const output = positions.map((_, i) => {
      const b = button('', () => { selected = i; draw(); });
      get('output').append(b);
      return b;
    });
    function draw() {
      const [,weights,divisor,explanation] = filters[filter];
      kernel.forEach((cell,i) => { cell.textContent = divisor === 1 ? weights[i] : '⅑'; });
      const totals = positions.map(indices => indices.reduce((sum, at, j) => sum + input[at]*weights[j], 0));
      pixels.forEach((cell,i) => cell.classList.toggle('rx-active', positions[selected].includes(i)));
      output.forEach((cell,i) => {
        const value = totals[i]/divisor;
        const score = divisor === 1 ? String(value) : value.toFixed(2);
        cell.textContent = score;
        cell.setAttribute('aria-pressed', String(i === selected));
        cell.setAttribute('aria-label', 'Row ' + (1+Math.floor(i/5)) + ', column ' + (1+i%5) + ', value ' + score);
        cell.dataset.sign = Math.sign(value);
      });
      const terms = positions[selected].map((at,j) => input[at]*weights[j]);
      const calculation = [0,3,6].map(j => terms.slice(j,j+3).reduce((a,b) => a+b,0))
        .map(v => v < 0 ? '(' + v + ')' : v).join(' + ');
      get('sum b').textContent = 'Sum of the three rows  ·  ' +
        (divisor === 1 ? calculation + ' = ' + totals[selected] :
        '(' + calculation + ') / 9 ≈ ' + output[selected].textContent);
      get('sum p').textContent = explanation;
    }
    choices(lab.querySelector('.rn-stages'), filters.map(f=>f[0]), 0, i => { filter = i; draw(); });

  }

  function book(lab, chapters, cover) {
    // Chapter numbers and pages follow the Springer edition.
    const topics = [
      ['1–9','Introduction','What can a computer learn from an image? Start with the problems that connect computer vision and machine learning.'],
      ['11–30','Features and classifiers','How do image features become a decision? Separate the description of an image from the rule used to classify it.'],
      ['31–41','Neural networks','Follow an input through connected units and see how their outputs combine.'],
      ['43–68','Convolutional layers','Why reuse one filter at every location? Explore how local connections and shared weights reduce the number of parameters.'],
      ['69–99','Training a CNN','Follow the training process from initial weights to gradient updates, and see where regularisation helps.'],
      ['101–115','Network architectures','Starting with LeNet, compare how different networks arrange their layers.'],
      ['117–158','Vision applications','See how the task changes when a model must locate an object as well as identify it.'],
      ['159–167','Tools and libraries','Explore the software available to researchers when the book appeared in 2018.'],
      ['169–171','Conclusion','Revisit the main ideas and how they fit together in a vision system.']
    ];
    chapters.innerHTML = `<div class="rx-book"><img alt="Book cover">
      <div><label>Chapter<select></select></label>
      <div aria-live="polite"><h3></h3><p></p><div class="rn-links"></div></div></div></div>`;
    chapters.querySelector('img').src = cover;
    const select = chapters.querySelector('select');
    topics.forEach(([,name],i) => select.add(new Option((i+1) + '. ' + name, i)));
    function chapter() {
      const i = select.selectedIndex;
      const [pages,name,summary] = topics[i];
      chapters.querySelector('h3').textContent = name + ' · pp. ' + pages;
      chapters.querySelector('p').textContent = summary;
      chapters.querySelector('.rn-links').replaceChildren(link('Open Chapter ' + (i+1) + ' on Springer',
        'https://link.springer.com/chapter/10.1007/978-3-031-01821-3_' + (i+1)));
    }
    select.onchange = chapter;
    select.selectedIndex = 3;
    chapter();
    if (animated) return window.createCNNBookTour(lab, topics);
    manualConvolution(lab);
  }

  // The project figures stay intact. The viewBox selects a published panel.
  function panel(container, src, width, height, box, alt) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns,'svg');
    const image = document.createElementNS(ns,'image');
    svg.setAttribute('role','img');
    image.setAttribute('width',width);
    image.setAttribute('height',height);
    image.addEventListener('error', () => {
      const note = document.createElement('p');
      note.textContent = 'Figure unavailable. See the linked paper.';
      svg.replaceWith(note);
    });
    image.setAttribute('href',src);
    svg.append(image);
    container.append(svg);
    function update(view, description) {
      svg.setAttribute('viewBox',view);
      svg.setAttribute('aria-label',description);
    }
    update(box,alt);
    return update;
  }

  // Both comparisons have a common zero baseline. Keep the scale fixed
  // when changing datasets, metrics, input poses or actions.
  function comparison(host, names, max, decimals, unit) {
    host.innerHTML = `<div class="rn-bars" aria-live="polite" aria-atomic="true">
      <strong></strong><h3></h3>
      <div class="rn-stat"><span></span><b></b></div><div class="rn-track"><span></span></div>
      <div class="rn-stat"><span></span><b></b></div><div class="rn-track"><span></span></div>
      <p></p></div>`;
    host.querySelectorAll('.rn-stat span').forEach((s,i) => { s.textContent = names[i]; });
    return (source, title, values, note) => {
      host.querySelector('strong').textContent = source;
      host.querySelector('h3').textContent = title;
      host.querySelectorAll('b').forEach((b,i) => { b.textContent = values[i].toFixed(decimals) + unit; });
      host.querySelectorAll('.rn-track span').forEach((s,i) => { s.style.width = values[i]*100/max + '%'; });
      host.querySelector('p').textContent = note;
    };
  }

  function signAnimation(method, figure) {
    // Animated inference walkthrough using the paper's published frame strip.
    method.innerHTML = `<div style="background:#101d32;color:#fff;border-radius:14px;padding:18px;text-align:center">
      <canvas width="960" height="440" style="width:100%;height:auto;display:block" aria-label="Animated SignLLM inference pipeline"></canvas>
      <div style="display:flex;justify-content:center;gap:12px;margin:10px"><button type="button" class="sl-play">Pause</button><button type="button" class="sl-replay">Replay</button></div>
      <small>Illustrative animation using published signing frames; not continuous source footage or live model inference.</small></div>`;
    const canvas=method.querySelector('canvas'), ctx=canvas.getContext('2d'), img=new Image();
    img.src=figure;
    let t=0,last=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    const play=method.querySelector('.sl-play');
    play.textContent=playing?'Pause':'Play';
    play.onclick=()=>{playing=!playing;play.textContent=playing?'Pause':'Play';};
    method.querySelector('.sl-replay').onclick=()=>{t=0;playing=true;play.textContent='Pause';};
    const stages=['Signing video','Visual encoder','VQ-Sign tokens','Grouped visual units','LLM projection','Text translation'];
    const words='am nachmittag wird es dann freundlicher'.split(' ');
    function label(str,x,y,size=22,color='#fff'){ctx.fillStyle=color;ctx.font=size+'px system-ui';ctx.textAlign='center';ctx.fillText(str,x,y);}
    function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,10);ctx.fill();}
    function draw(now){
      if(!canvas.isConnected)return;
      const visible=canvas.getClientRects().length>0;
      if(playing&&visible&&last)t=(t+Math.min(now-last,80)/1000)%20;
      last=now;
      const stage=Math.min(5,Math.floor(t/3.2)), p=(t-stage*3.2)/3.2;
      ctx.fillStyle='#101d32';ctx.fillRect(0,0,960,440);
      label('SignLLM  ·  From signing to language',480,38,25);
      stages.forEach((name,i)=>{const x=10+i*158;rect(x,60,150,48,i===stage?'#087e91':i<stage?'#29465e':'#1d2d44');label(name,x+75,90,15);});
      if(stage===0){
        if(img.complete&&img.naturalWidth){const k=Math.floor(t*2)%3;const sx=41+k*55;ctx.drawImage(img,sx*img.naturalWidth/1000,22*img.naturalHeight/455,55*img.naturalWidth/1000,173*img.naturalHeight/455,405,130,150,240);}
        label('Published input frames · illustrative playback',480,395,18,'#a8c7d9');
      }else if(stage===1){
        for(let i=0;i<7;i++)for(let j=0;j<9;j++){rect(280+i*58,145+j*23,46,17,'hsl('+ (185+35*Math.sin(i+j+t*3))+',55%,'+(35+20*Math.sin(i*2+j+t*4))+'%)');}
        label('Continuous spatiotemporal feature vectors',480,395,20);
      }else if(stage===2||stage===3){
        const tokens=['A','C','B','D','A','E'];
        tokens.forEach((v,i)=>{const x=185+i*100;rect(x,180,76,76,stage===3?['#157d8b','#157d8b','#157d8b','#9364bd','#9364bd','#c08a42'][i]:'#157d8b');label(v,x+38,228,32);});
        if(stage===3){label('Unit 1',323,300);label('Unit 2',573,300);label('Unit 3',723,300);}
        label(stage===2?'Discrete learned codes (not alphabet letters)':'Frequent code sequences form larger visual units',480,395,20);
      }else if(stage===4){
        for(let i=0;i<3;i++){rect(180,145+i*72,130,52,['#157d8b','#9364bd','#c08a42'][i]);label('Unit '+(i+1),245,178+i*72);}
        label('→',380,245,45);rect(430,155,350,180,'#29465e');label('Projection → frozen LLM',605,215,24);label('Language-model embeddings',605,270,20);
      }else{
        label('Generated German translation',480,170,23,'#a8c7d9');
        label(words.slice(0,Math.min(words.length,1+Math.floor(p*8))).join(' '),480,245,30);
        if(p>.65)label('The weather will brighten up in the afternoon.',480,320,23,'#a8c7d9');
      }
      rect(20,420,920,5,'#29465e');rect(20,420,920*t/20,5,'#30c8c5');
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);

  }

  function sign(method, scores, figure) {
    signAnimation(method, figure);

    // Tables 1 and 2. Rows per split: SignLLM then GFSLT-VLP.
    const benchmarks = [
      {name:'PHOENIX-2014T', language:'German', test:[[45.21,34.78,28.05,23.40,44.49],[43.71,33.18,26.11,21.44,42.49]],
        dev:[[46.88,36.59,29.91,25.25,47.23],[44.08,33.56,26.74,22.12,43.72]]},
      {name:'CSL-Daily', language:'Chinese', test:[[39.55,28.13,20.07,15.75,39.91],[39.37,24.93,16.26,11.00,36.44]],
        dev:[[42.45,26.88,17.90,12.23,39.18],[39.20,25.02,16.35,11.07,36.70]]}
    ];
    scores.innerHTML = `<div class="rx-two">
      <div class="rx-settings">
        <label>Dataset<select><option>PHOENIX-2014T</option><option>CSL-Daily</option></select></label>
        <label>Split<select><option value="test">Test</option><option value="dev">Development</option></select></label>
        <label>Translation metric<select><option>BLEU-1</option><option>BLEU-2</option><option>BLEU-3</option><option selected>BLEU-4</option><option>ROUGE-L</option></select></label>
        <p class="rx-caption"></p>
      </div><div class="rx-chart"></div></div>`;
    const [dataset,split,metric] = scores.querySelectorAll('select');
    const chart = comparison(scores.querySelector('.rx-chart'), ['SignLLM','GFSLT-VLP'], 50, 2, '');
    function draw() {
      const set = benchmarks[dataset.selectedIndex];
      const values = set[split.value].map(row => row[metric.selectedIndex]);
      const difference = (values[0]-values[1]).toFixed(2);
      scores.querySelector('p').textContent = (metric.selectedIndex === 4
        ? 'ROUGE-L measures how much of the reference word sequence appears in the translation in the same order.'
        : 'BLEU measures overlap with reference translations, using sequences of up to ' +
          ['one word','two words','three words','four words'][metric.selectedIndex] + ' and a penalty for overly short output.') + ' Higher is better.';
      chart('Table ' + (1 + dataset.selectedIndex) + ' · ' + set.language + ' · ' + split.selectedOptions[0].text,
        set.name + ' · ' + metric.value, values,
        'SignLLM scores ' + difference + ' points higher than GFSLT-VLP on this split.');
    }
    dataset.onchange = split.onchange = metric.onchange = draw;
    draw();
  }

  function pose(method, scores) {
    // Original image from https://github.com/GONGJIA0208/Diffpose/blob/main/resources/visualization_0.png
    // (blob 11cb8e1acbe9f6c0413584dadbd990fc35af0cef), Figure 3.
    method.innerHTML = `
      <div class="rn-stages" role="group" aria-label="Reverse diffusion snapshots"></div>
      <div class="rx-poses">
        <div><h3>Input frame</h3><div></div></div>
        <div><h3>DiffPose</h3><div></div></div>
        <div><h3>MixSTE</h3><div></div></div>
      </div>
      <div class="rx-step" aria-live="polite"></div>
      <p class="rx-caption">Figure 3 · Red shows the reference pose. Blue shows DiffPose estimates and teal shows MixSTE. The orange circles highlight the partly hidden arm.</p>`;
    const [frame,estimate,reference] = method.querySelectorAll('.rx-poses > div > div');
    const plot = (node, box, alt) => panel(node, 'figures/diffpose-steps.png', 1666, 350, box, alt);
    plot(frame,'1374 54 280 280','A seated person viewed from behind, with one arm partly hidden');
    plot(reference,'1097 51 272 284','MixSTE estimate and the reference pose with a circled arm');
    const update = plot(estimate,'0 51 272 284','Initial snapshot');
    const snapshots = [
      [15,0,'Several possible limb positions remain. Look at the spread of the blue estimates around the red skeleton.'],
      [10,274,'The estimates move closer together as the model uses information from neighbouring video frames.'],
      [5,548,'The blue poses now overlap more closely. Compare the bent arm with the red reference.'],
      [0,822,'At the final step, compare the circled arm with MixSTE. The DiffPose estimate lies closer to the reference in this example.']
    ];
    choices(method.querySelector('.rn-stages'), snapshots.map(([k])=>'k = ' + k), 0, i => {
      const [step,x,summary] = snapshots[i];
      update(x+' 51 272 284', 'DiffPose at step ' + step + '. ' + summary);
      method.querySelector('.rx-poses > div:nth-child(2) h3').textContent = 'DiffPose · ' + step;
      method.querySelector('.rx-step').textContent = summary;
    });

    // Human3.6M, Tables 1 and 3. Each row starts with the reported average.
    const activities = ['All actions','Directions','Discussion','Eating','Greeting','Phoning','Taking a photo',
      'Posing','Purchases','Sitting','Sitting down','Smoking','Waiting','Walking a dog','Walking','Walking together'];
    const errors = [
      {video:[36.9,33.2,36.6,33.0,35.6,37.6,45.0,35.7,35.5,46.4,49.9,37.3,35.6,36.5,24.4,24.1],
       frame:[49.7,42.8,49.1,45.2,48.7,52.1,63.5,46.3,45.2,58.6,66.3,50.4,47.6,52.0,37.6,40.2]},
      {video:[18.9,18.6,19.3,18.0,18.4,18.3,21.5,21.5,19.1,23.6,22.3,18.6,18.8,18.3,12.8,13.9],
       frame:[31.6,28.8,32.7,27.8,30.9,32.8,38.9,32.2,28.3,33.3,41.0,31.0,32.1,31.5,25.9,27.5]}
    ];
    scores.innerHTML = `<div class="rx-two">
      <div class="rx-settings">
        <label>Human3.6M action<select></select></label>
        <label>2D input<select><option>Detected joints (CPN)</option><option>Ground-truth joints</option></select></label>
        <p>Mean per-joint position error (MPJPE) measures the average distance between estimated and reference 3D joint positions. Lower is better.</p>
      </div><div class="rx-chart"></div></div>`;
    const [activity,input] = scores.querySelectorAll('select');
    activities.forEach(name => activity.add(new Option(name)));
    const chart = comparison(scores.querySelector('.rx-chart'), ['Video · 243 frames','Single frame'],70,1,' mm');
    function show() {
      const row = errors[input.selectedIndex];
      const index = activity.selectedIndex;
      const values = [row.video[index], row.frame[index]];
      chart('Tables 1 & 3 · MPJPE', activities[index], values,
        'The video model reports ' + (values[1]-values[0]).toFixed(1) + ' mm less error than the single-frame model.');
    }
    activity.onchange = input.onchange = show;
    show();
  }

  install({
    id:'cnn', number:3, alt:'Cover of A Guide to Convolutional Neural Networks for Computer Vision',
    venue:'Book · 2018', authors:'Salman Khan, Hossein Rahmani, Syed Afaq Ali Shah and Mohammed Bennamoun',
    actions:[animated ? 'Watch animation' : 'Try convolution','Browse chapters'],
    pages:[animated ? 'Animation' : 'Convolution','Chapters'],
    resources:url => [['Book on Springer',url],['Original edition','https://doi.org/10.2200/S00822ED1V01Y201712COV015']],
    build:book
  });
  install({
    id:'signllm', number:4, alt:'SignLLM training and inference, from signing video clips to a German sentence',
    venue:'CVPR · 2024', authors:'Jia Gong, Lin Geng Foo, Yixuan He, Hossein Rahmani and Jun Liu',
    actions:['Explore translation','Compare scores'], pages:['Method','Results'],
    resources:url => [['Paper (PDF)',url],['Tables 1 & 2',url+'#page=7'],
      ['Supplement (PDF)','https://openaccess.thecvf.com/content/CVPR2024/supplemental/Gong_LLMs_are_Good_CVPR_2024_supplemental.pdf']],
    build:sign
  });
  install({
    id:'diffpose', number:5, alt:'DiffPose reverse diffusion from uncertain poses to a 3D estimate',
    venue:'CVPR · 2023', authors:'Jia Gong, Lin Geng Foo, Zhipeng Fan, Qiuhong Ke, Hossein Rahmani and Jun Liu',
    actions:['Explore poses','Compare errors'], pages:['Diffusion steps','Results'],
    resources:url => [['Paper (PDF)',url],['Tables 1 & 3',url+'#page=7'],['Project & figures','https://gongjia0208.github.io/Diffpose/'],
      ['Code','https://github.com/GONGJIA0208/Diffpose'],['Video code','https://github.com/GONGJIA0208/Diffpose_video']],
    build:pose
  });
  window.installResearchShowcase?.({install, button, choices});
})();
