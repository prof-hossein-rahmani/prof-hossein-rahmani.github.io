// Original, deterministic teaching illustrations for the nine chapters of
// A Guide to Convolutional Neural Networks for Computer Vision (2018).
(() => {
  'use strict';
  const mint = '#6ce3d0', gold = '#ffcc77', white = '#effaff', blue = '#81bbfb';
  const pixels = ['0001000','0011100','0111110','1111111','0111110','0110110','0110110'].join('').split('').map(Number);
  const sobel = [-1,0,1,-2,0,2,-1,0,1];
  const indices = n => Array.from({length:n}, (_, i) => i);
  // Stride one, valid cross-correlation. An output on the left edge is
  // positive because the right column of the Sobel filter is positive.
  const edges = indices(25).map(i => {
    const start = Math.floor(i/5)*7 + i%5;
    return sobel.reduce((acc,w,j) => acc + w*pixels[start + 7*Math.floor(j/3) + j%3], 0);
  });
  const captions = [
    ['What does the network see?', 'A house is easy to recognise. To a network, this tiny image starts as 49 numbers, one for each light or dark pixel.'],
    ['Finding an edge', 'Scanning left to right, the image changes from dark to light at the left wall and back to dark at the right wall. The filter marks these edges in different colours.'],
    ['Passing signals forward', 'Each neuron combines weighted inputs, adds a bias and applies an activation function. Its output becomes an input to the next layer.'],
    ['One filter, 25 positions', 'At each step, multiply the nine highlighted pixels by the matching filter weights and add the products. Reusing the filter at every position creates a feature map.'],
    ['Learning from error', 'A loss measures how far a prediction is from its target. Here, each gradient step adjusts one weight to reduce a simple squared error.'],
    ['Building a network', 'Early layers detect local patterns. Later layers combine them over larger regions. A classifier uses the resulting features to score possible labels.'],
    ['Finding the object', 'A classifier asks what is in the image. A detector also estimates where it is. The box shows the location of the house.'],
    ['Putting layers into code', 'Deep learning libraries provide operations for building a network. This example applies a filter, keeps positive responses and pools neighbouring values.'],
    ['From pixels to a label', 'The same filter can detect an edge anywhere in an image. Combining many learned features lets a network recognise a complete object.']
  ];
  const starts = [0,5,11,17,32,38,44,50,55,60];
  const total = starts[9];
  const clamp = x => Math.max(0,Math.min(1,x));
  function ease(x) { const t=clamp(x); return t*t*(3-2*t); }
  function label(x,y,s,c=white,size=16) {
    return '<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" font-weight="600" text-anchor="middle" dominant-baseline="central">'+s+'</text>';
  }
  function line(x,y,u,v,c='#45637d',w=2) {
    return '<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
  }
  function dot(x,y,r,c) {
    return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  }
  function rect(x,y,w,h,c,r=4,stroke='none',width=1) {
    return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
  }
  function group(content,opacity=1,x=0,y=0) {
    return '<g opacity="'+clamp(opacity)+'" transform="translate('+x+' '+y+')">'+content+'</g>';
  }
  function arrow(x,y,d,p) {
    return line(x,y,x+d,y) + line(x+d-6,y-6,x+d,y) + line(x+d-6,y+6,x+d,y) + dot(x+clamp(p)*d,y,4,mint);
  }
  function grid(values,n,x,y,size,kind,through=values.length-1,numbers=false) {
    return values.map((v,i) => {
      const a=x+i%n*size, b=y+Math.floor(i/n)*size;
      let fill = v ? white : '#29445e';
      if (kind==='edge') fill = v>0 ? mint : v<0 ? blue : '#29445e';
      if (kind==='weight') fill = v>0 ? mint : v<0 ? blue : '#3a5268';
      if (i>through) fill='#192f45';
      return rect(a+1,b+1,size-2,size-2,fill,Math.min(4,size/5)) +
        (numbers && i<=through ? label(a+size/2,b+size/2,v,v?'#0b2439':white,Math.min(17,size*.6)) : '');
    }).join('');
  }
  function house(x,y,size) {
    return '<g transform="translate('+x+' '+y+') scale('+size/100+')"><path fill="'+white+'" d="M0 48 50 0 100 48H88V100H58V70H42V100H12V48Z"/></g>';
  }
  function convolution(p) {
    const t = clamp((p-.025)/.93)*25;
    const i = Math.min(Math.floor(t),24);
    const reveal = t-i >= .4;
    const moving = ease((t-i)/.36);
    const last = Math.max(0,i-1);
    const col = last%5 + (i%5-last%5)*moving;
    const row = Math.floor(last/5) + (Math.floor(i/5)-Math.floor(last/5))*moving;
    let s=label(104,29,'Input · 7 × 7')+label(274,29,'Filter · 3 × 3')+label(440,29,'Output · 5 × 5');
    s+=grid(pixels,7,20,60,24,'pixel',48,true);
    s+=rect(20+col*24,60+row*24,72,72,'none',5,gold,3);
    s+=label(209,143,'×',gold,24)+grid(sobel,3,232,102,28,'weight',8,true)+label(338,143,'→',gold,24);
    s+=grid(edges,5,360,64,32,'edge',reveal?i:i-1,true);
    if (reveal) s+=rect(360+i%5*32,64+Math.floor(i/5)*32,32,32,'none',4,gold,3);
    s+=label(104,262,'Patch '+(i+1)+' of 25',gold);
    s+=label(440,262,'Vertical edges',mint);
    return s;
  }

  function scene(ch,p) {
    const phase = p*4;
    switch (ch) {
      case 0: {
        const q=ease((p-.08)*1.5);
        return house(58,77,136)+arrow(222,145,75,q)+
          group(grid(pixels,7,332,54,26,'pixel',48,true),.15+.85*q)+
          (q<1?line(333+q*180,47,333+q*180,243,gold,3):'')+
          label(126,263,'A house')+label(423,263,'7 × 7 pixels',mint);
      }
      case 1: {
        const count=Math.min(24,Math.floor(p*31));
        return grid(pixels,7,48,54,26,'pixel')+
          arrow(249,145,44,(p*5)%1)+grid(edges,5,319,55,36,'edge',count)+
          label(139,28,'Image')+label(409,28,'Vertical edges')+
          dot(108,264,6,mint)+label(178,264,'Dark to light',mint)+
          dot(317,264,6,blue)+label(387,264,'Light to dark',blue);
      }
      case 2: {
        const layers=[[92,148,204],[58,118,178,238],[83,148,213],[115,181]];
        let s='';
        layers.forEach((ys,i) => {
          if (!i) return;
          const q=ease(phase-i+1);
          for (const y of layers[i-1]) for (const v of ys) {
            const x=61+(i-1)*139;
            s+=line(x,y,x+139,v,'#38556b',1.5);
            if (q>0 && q<1) s+=dot(x+139*q,y+(v-y)*q,3,gold);
          }
        });
        layers.forEach((ys,i) => ys.forEach(y=>{
          s+=dot(61+i*139,y,13,phase>=i?(i===3?gold:mint):'#52718a');
        }));
        return s+label(61,268,'Inputs')+label(270,268,'Hidden layers')+label(478,268,'Scores',gold);
      }
      case 3: return convolution(p);
      case 4: {
        const step=Math.min(5,Math.floor(p*6)), t=Math.min(5,step+ease((p*6-step-.32)*1.7));
        const point=n=>[335-240*Math.pow(.6,n),231-171*Math.pow(.6,2*n)];
        const [x,y]=point(t);
        let s=line(52,235,505,235)+line(52,235,52,32)+
          '<path d="M95 60 Q275 316.5 455 188.25" fill="none" stroke="'+mint+'" stroke-width="3"/>';
        for(let i=0;i<=step;i++){const [a,b]=point(i);s+=dot(a,b,4,white);}
        return s+dot(x,y,9,gold)+label(102,26,'Loss')+label(460,260,'Weight')+
          label(352,51,'Update '+step+' of 5',gold,19)+label(352,83,'Loss  '+Math.pow(.36,t).toFixed(3),white);
      }
      case 5: {
        let s=grid(pixels,7,22,96,14,'pixel')+label(71,235,'Pixels');
        for (let i=0;i<3;i++){
          const q=ease(phase-i);
          s+=arrow([130,284,399][i],145,[30,19,28][i],q);
          const x=177+i*132;
          if (i<2) {
            for(let j=0;j<4+i*2;j++) {
              const size=78-i*28, px=x+j*6, py=145-size/2-j*4;
              s+=group(rect(px,py,size,size,'#183b54',5,i?blue:mint,1.8),.14+.86*q,0,(1-q)*12);
            }
          } else {
            [67,27,16].forEach((w,j)=>{s+=rect(x,109+j*28,w*q,14,j?blue:gold);});
          }
        }
        return s+label(217,235,'Edges',mint)+label(350,235,'Parts',blue)+label(473,235,'Scores',gold);
      }
      case 6: {
        const q=ease((p-.09)*1.7);
        let s=rect(50,34,440,220,'#1c3851',9)+dot(128,90,23,gold)+
          '<path d="M50 208 146 122 227 180 381 98 490 201V251H50Z" fill="#345977"/>'+
          rect(50,215,440,39,'#23555c')+house(288,104,110);
        s+=rect(70+q*205,57+q*34,400-264*q,177-49*q,'none',5,mint,3);
        return s+group(rect(275,62,85,27,mint)+label(317,75,'House','#0c2438'),ease((p-.64)*5));
      }
      case 7: {
        const layers=['Convolution','ReLU','Max pooling'];
        const positive=edges.map(v=>Math.max(0,v));
        const pooled=indices(4).map(i=>{
          const start=(i%2)*2+Math.floor(i/2)*10;
          return Math.max(...[0,1,5,6].map(j=>positive[start+j]));
        });
        const step=Math.min(2,Math.floor(p*3));
        let s=layers.map((name,i)=>rect(29,55+i*66,201,50,i===step?mint:'#213c55',7)+
          label(130,80+i*66,name,i===step?'#0c2438':white,17)).join('');
        s+=arrow(245,146,52,(p*3)%1);
        return s+grid([edges,positive,pooled][step],step===2?2:5,326,56,step===2?90:36,'edge',24,true)+
          label(413,263,['Filter responses','Negative values set to 0','2 × 2, stride 2'][step],mint,15);
      }
      case 8: {
        return grid(pixels,7,24,88,16,'pixel')+arrow(153,143,42,ease(p*3))+
          group(grid(edges,5,214,88,22,'edge'),.2+.8*ease(p*3))+
          arrow(345,143,42,ease(p*3-1))+
          group(house(409,90,105),.2+.8*ease(p*3-1))+
          label(80,240,'Pixels')+label(269,240,'Features',mint)+label(461,240,'House',gold);
      }
    }
  }

  window.createCNNBookTour = (host,topics) => {
    host.innerHTML = `
      <div class="cnn-film">
        <div class="cnn-screen">
          <svg viewBox="0 0 540 290" role="img" aria-label="Illustration of the current chapter"></svg>
        </div>
        <div class="cnn-copy">
          <label>Jump to chapter<select></select></label>
          <h3></h3><p></p>
        </div>
        <div class="cnn-transport">
          <button type="button" class="cnn-play">Play</button>
          <button type="button" class="cnn-reset" aria-label="Restart animation" title="Restart">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4v6h6M4 10a8 8 0 1 1 .5 5"/></svg>
          </button>
          <input type="range" aria-label="Animation time" min="0" max="60" step="0.1" value="0">
          <span class="cnn-clock"></span>
        </div>
      </div>
      <p class="rx-caption">A one-minute visual guide to the book. The house and network are teaching illustrations.</p>`;
    const get = selector => host.querySelector(selector);
    const screen=get('.cnn-screen svg'), select=get('select'), seek=get('input');
    const play=get('.cnn-play'), restart=get('.cnn-reset'), clock=get('.cnn-clock');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dialog = host.closest('dialog');
    topics.forEach(([,name],i) => select.add(new Option((i+1)+'. '+name,i)));
    let current=-1, time=0, playing=false, timer=0, origin=0, previousFrame=-1;
    const stamp = n => Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
    function paint() {
      let chapter=0;
      while (chapter<8 && time>=starts[chapter+1]) chapter++;
      if (chapter!==current) {
        current=chapter;
        select.selectedIndex=chapter;
        get('h3').textContent=captions[chapter][0];
        get('.cnn-copy p').textContent=captions[chapter][1];
        screen.setAttribute('aria-label',topics[chapter][1]+' illustration. '+captions[chapter][1]);
      }
      const p=clamp((time-starts[current])/(starts[current+1]-starts[current]));
      const frame=scene(current,p);
      if (frame!==previousFrame) { screen.innerHTML=frame; previousFrame=frame; }
      seek.value=String(time);
      const elapsed=stamp(time);
      if (clock.dataset.stamp!==elapsed) {
        clock.dataset.stamp=elapsed;
        clock.textContent=elapsed+' / 1:00';
        seek.setAttribute('aria-valuetext',elapsed+' of 1 minute');
      }
      const state=playing?'Pause':time>=total?'Replay':'Play';
      if (play.textContent!==state) play.textContent=state;
    }
    function pause() {
      clearTimeout(timer);
      playing=false;
      paint();
    }
    function tick() {
      if (!playing || !dialog.open || host.hidden || document.hidden) return pause();
      time=Math.min(total,Math.max(0,(performance.now()-origin)/1000));
      if (time>=total) return pause();
      paint();
      timer=setTimeout(tick,40);
    }
    function start() {
      if (playing || document.hidden || host.hidden || !dialog.open) return;
      if (time>=total) time=0;
      playing=true;
      origin=performance.now()-time*1000;
      tick();
    }
    function jump(t) {
      time=t;
      origin=performance.now()-t*1000;
      if (t>=total) pause();
      else paint();
    }
    play.onclick=()=>playing?pause():start();
    restart.onclick=()=>{jump(0);start();};
    select.onchange=()=>jump(starts[select.selectedIndex]);
    seek.oninput=()=>{time=Number(seek.value);pause();};
    dialog.addEventListener('close',()=>{time=0;pause();});
    document.addEventListener('visibilitychange',()=>{if (document.hidden && playing) pause();});
    reduced.addEventListener('change',()=>{if (reduced.matches) pause();});
    paint();
    return active => {
      if (!active) pause();
      else if (reduced.matches) paint();
      else start();
    };
  };
})();
