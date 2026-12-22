// The original four can be restored without deleting any assets. Set
// data-layout="four" or preview with ?contributions=four. Classic also
// turns off the original four interactive controls.
(() => {
  'use strict';
  const mode = new URLSearchParams(location.search).get('contributions');
  const grid = document.querySelector('#featured .featured-grid');
  if (!grid) return;
  if (mode === 'four' || mode === 'classic' || document.currentScript.dataset.layout === 'four') {
    grid.querySelectorAll('[data-showcase]').forEach(el => el.remove());
    for (const i of [2,3,4,5]) {
      const card = grid.querySelector('img[src="figures/research-'+i+'.webp"]')?.closest('article');
      if (card) grid.append(card);
    }
    return;
  }
  window.installResearchShowcase = ({install, button, choices}) => {
    const path = 'figures/showcase/';
    function select(host, label, options, value, change) {
      const wrap = document.createElement('label');
      wrap.textContent = label;
      const el = document.createElement('select');
      options.forEach((name,i) => el.add(new Option(name,i)));
      el.value = value;
      el.onchange = () => change(+el.value);
      wrap.append(el);
      host.append(wrap);
      return el;
    }

    // Clips from the LongDiff project page, in the order FreeNoise,
    // FreeLong, LongDiff. Each trio has the same backbone, rate and length.
    function longdiff(a,b) {
      const examples = [
        ['Video of yacht sailing in the ocean','LaVie',8,5],
        ['A footage of a frozen river','LaVie',8,10],
        ['A red panda eating leaves','VideoCrafter1',10,20]
      ];
      const host = document.createElement('div');
      host.innerHTML = `
        <div class="sc-controls"></div>
        <div class="sc-videos">
          <div><h3>LongDiff</h3><video muted playsinline aria-label="LongDiff output"></video></div>
          <div><h3></h3><video muted playsinline></video></div>
        </div>
        <div class="sc-transport"><button type="button">Play</button>
          <input type="range" min="0" max="127" value="0" aria-label="Video frame">
          <output>1 / 128</output></div>
        <p role="status"></p><p class="rx-caption"></p>`;
      const [lead, other] = host.querySelectorAll('video');
      const [play, seek, frame] = ['button','input','output'].map(s => host.querySelector(s));
      const controls = host.firstElementChild;
      const methods = ['FreeNoise','FreeLong'];
      let compare = false, fps, active = [], tick, revision = 0;
      const prompt = select(controls,'Text prompt',examples.map(x=>x[0]),0,load);
      const method = select(controls,'Compare with',methods,0,load);
      const status = host.querySelector('[role=status]');
      function pause() {
        ++revision;
        cancelAnimationFrame(tick);
        active.forEach(v=>v.pause());
        play.textContent = 'Play';
      }
      function display(n) {
        seek.value = n;
        frame.value = (n+1)+' / 128';
        seek.setAttribute('aria-valuetext','Frame '+(n+1)+' of 128');
      }
      function load() {
        pause();
        status.textContent = '';
        const [description,model,rate,start] = examples[prompt.value];
        fps = rate;
        active = compare ? [lead,other] : [lead];
        method.parentElement.hidden = other.parentElement.hidden = !compare;
        other.previousElementSibling.textContent = methods[method.value];
        host.querySelector('.rx-caption').textContent = model+' · '+rate+' fps · 128 frames. '+
          (compare ? 'Drag the timeline to compare both methods at the same frame.' :
            'Watch how the subject and background change over time.')+
          ' Web previews from the LongDiff project.';
        play.disabled = seek.disabled = true;
        display(0);
        active.forEach((v,i) => {
          const name = i ? methods[method.value] : 'LongDiff';
          v.setAttribute('aria-label',name+' — '+description);
          v.muted = true;
          v.onloadeddata = () => {
            if (active.every(video => video.readyState >= 2)) play.disabled = seek.disabled = false;
          };
          v.onerror = () => {
            if (!active.includes(v)) return;
            pause();
            status.textContent = 'Video unavailable here. Follow Original videos below to view the examples.';
          };
          v.src = path+'clip'+(start+(i ? +method.value : 2))+'.mp4';
          v.preload = 'auto';
          v.load();
        });
      }
      function update() {
        const t = lead.currentTime;
        display(Math.min(127,Math.floor(t*fps)));
        if (lead.ended) return pause();
        if (compare && !other.seeking && Math.abs(t-other.currentTime) > 0.75/fps) other.currentTime = t;
        tick = requestAnimationFrame(update);
      }
      seek.oninput = () => {
        pause();
        const n = +seek.value;
        display(n);
        active.forEach(v => v.currentTime = (n+0.1)/fps);
      };
      play.onclick = async () => {
        if (play.textContent === 'Pause') return pause();
        const token = ++revision;
        const t = +seek.value === 127 ? 0 : lead.currentTime;
        play.textContent = 'Pause';
        status.textContent = '';
        try {
          active.forEach(v=>v.currentTime=t);
          await Promise.all(active.map(v=>v.play()));
          if (token === revision) update();
        } catch {
          if (token !== revision) return;
          pause();
          status.textContent = 'Playback interrupted. Try Play again or open Original videos below.';
        }
      };
      a.closest('dialog').addEventListener('close',pause);
      document.addEventListener('visibilitychange',()=>{if (document.hidden) pause();});
      return first => {
        compare = !first;
        (first?a:b).append(host);
        load();
      };
    }

    // Figures use view boxes in the coordinates of their source images.
    function excerpt(file,w,h,box,label) {
      return '<svg viewBox="'+box+'" role="img" aria-label="'+label+'" overflow="hidden">'+
        '<image href="'+path+file+'.webp" width="'+w+'" height="'+h+'"/></svg>';
    }
    function metric(label,value) {
      return '<div class="sc-metric">'+label+' <b>'+value.toFixed(1)+'%</b>'+
        '<div><div style="width:'+value+'%"></div></div></div>';
    }

    function privacy(a,b) {
      // Supplement, Fig. 1 and Table 2. These are separate experiments.
      const examples = [
        ['Pool party',52,'What kind of gathering is this?','Pool party.'],
        ['Crouching',318,'What motion is this person making?','Crouching.'],
        ['Baseball',581,'If he misses what is it called?','Strike.'],
        ['Snowboarding',845,'Why would you need warm clothes?',
          'You would need warm clothes because the person is snowboarding on a snowy mountain.']
      ];
      a.innerHTML = `<div class="rn-stages"></div><div class="sc-pair">
        <div><div class="sc-wipe"></div><div class="sc-labels"><b>Original</b><b>Anonymised</b></div>
        <input type="range" min="0" max="100" value="50" aria-label="Reveal original image"></div>
        <div aria-live="polite"><strong>Visual question</strong><h3></h3>
        <strong>Model answer</strong><p></p>
        <p class="rx-caption">Move the slider to see what changed. The model answered using the anonymised image. Examples from Figure 1 of the supplement.</p></div></div>`;
      const wipe = a.querySelector('.sc-wipe'), range = a.querySelector('input');
      range.oninput = () => {
        wipe.style.setProperty('--split',range.value+'%');
        range.setAttribute('aria-valuetext',range.value+'% original');
      };
      choices(a.firstElementChild,examples.map(e=>e[0]),2,i=>{
        const [label,y,q,answer] = examples[i];
        wipe.innerHTML = excerpt('privacy',1206,1112,'285 '+y+' 242 242',label+' anonymised')+
          excerpt('privacy',1206,1112,'24 '+y+' 242 242',label+' original');
        a.querySelector('h3').textContent = q;
        a.querySelector('p').textContent = answer;
      });
      const budgets = [[42,50.1],[45.3,52.7],[47.9,54.3],[50,57.4]];
      b.innerHTML = `<h3>How much action recognition accuracy should be preserved?</h3>
        <p class="rx-note">The method probes the model with small changes to the anonymiser. Its answers help locate the boundary where performance falls below the required level.</p>
        <div class="rn-stages" role="group" aria-label="Utility budget"></div>
        <div class="sc-report" aria-live="polite"></div>
        <p class="rx-caption">Supplement, Table 2 · Action recognition. Higher accuracy is better. Lower cMAP means the privacy classifier finds private attributes harder to predict. These scores describe the test set as a whole.</p>`;
      choices(b.querySelector('.rn-stages'),['τ = 0.80','τ = 0.85','τ = 0.90','τ = 0.95'],2,i=>{
        b.querySelector('.sc-report').innerHTML = metric('Action accuracy ↑',budgets[i][0])+
          metric('Private attribute prediction · cMAP ↓',budgets[i][1]);
      });
    }

    function review(a,b) {
      // Table 1 of the review. Images depict different example actions.
      const data = [
        ['RGB video',0,'Hand waving','Colour and texture help identify the objects someone handles.','Lighting, camera angle and background can change the appearance of the same action.'],
        ['3D skeleton',2,'Looking at a watch','Joint locations capture posture without the background.','Joints alone miss fine details such as the object in a hand.'],
        ['Depth',3,'Mopping the floor','Distances reveal the shape of the body and its surroundings.','Depth sensors have a limited range and depth maps omit colour.'],
        ['Infrared',4,'Pushing','Infrared sequences can show motion in the dark.','Sunlight can interfere with some sensors. Colour cues are lost.'],
        ['Point cloud',5,'Bending over','3D points preserve the geometry of the visible surface.','Dense clouds can be expensive to process.'],
        ['Event stream',6,'Running','Individual brightness changes capture rapid motion with little blur.','Still regions generate few events, leaving gaps in the scene.'],
        ['Audio',7,'Jumping','Sound peaks help locate events in time.','Sound alone cannot show the posture of a person.'],
        ['Accelerometer',1,'Walking','A wearable records fine changes in motion without a camera.','The person must carry or wear the sensor.'],
        ['Radar',9,'Falling','Changes in reflected signals capture motion in low light.','A spectrogram contains little information about appearance.'],
        ['WiFi',8,'Falling','Movement changes the wireless channel without a wearable device.','Room layout and signal noise can change the measurements.']
      ];
      function info(el,i) {
        const [name,n,action,pro,con] = data[i];
        el.innerHTML = '<img class="sc-sample" src="'+path+'sensor'+n+'.webp" alt="'+
          name+' example of '+action.toLowerCase()+'"><h3>'+action+'</h3><strong>What it captures</strong><p>'+
          pro+'</p><strong>Limitation</strong><p>'+con+'</p>';
      }
      const names = data.map(x=>x[0]);
      a.innerHTML = `<div class="rn-stages"></div>
        <div class="sc-sensor" aria-live="polite"></div>
        <p class="rx-caption">Table 1 · The first six modalities are visual. The other four measure sound, acceleration or radio signals.</p>`;
      choices(a.firstElementChild,names,1,i=>info(a.querySelector('.sc-sensor'),i));
      b.innerHTML = `<div class="sc-columns"><div></div><div></div></div>
        <h3>How can two modalities work together?</h3><div class="rn-stages"></div><p class="rx-note"></p>
        <p class="rx-caption">Table 1 · Each image illustrates its own example. Section 3 describes how to combine modalities.</p>`;
      const panels = [...b.firstElementChild.children];
      const selectors = panels.map((panel,i)=>{
        const content = document.createElement('div');
        content.setAttribute('aria-live','polite');
        const menu = select(panel,i?'Second modality':'First modality',names,i,refresh);
        panel.append(content);
        return menu;
      });
      let approach = 0;
      function refresh() {
        const [x,y] = selectors.map(e=>+e.value);
        selectors.forEach((el,i)=>{
          for (const option of el.options) option.disabled = +option.value === (i?x:y);
          info(panels[i].lastElementChild,+el.value);
        });
        b.querySelector('.rx-note').textContent = approach === 0 ?
          'Fusion uses both inputs at prediction time. A system could combine evidence from '+names[x]+' and '+names[y]+' to decide which action took place.' :
          'In co-learning, '+names[y]+' can provide extra supervision during training. At prediction time the system can work with '+names[x]+' alone.';
      }
      choices(b.querySelector('.rn-stages'),['Fusion','Co-learning'],0,i=>{approach=i;refresh();});
    }

    function hopc(a,b) {
      // Figure 8 and Table 4 in the linked arXiv manuscript.
      const activities = [
        ['One-hand punch',10,4],['Answering a phone',672,4],
        ['Drinking',10,437],['Mopping the floor',672,437]
      ];
      a.innerHTML = `<div class="rn-stages"></div><div class="sc-views"></div>
        <p class="rx-caption">Figure 8 · Ten participants performed 30 activities. The camera was moved between performances, so the four views show separate recordings.</p>
        <h3>How well does the model recognise an unseen view?</h3>
        <div class="sc-controls"></div><div class="sc-report" aria-live="polite"></div>
        <p class="rx-caption">Table 4 · Local HOPC with STK-D. Scores cover all activities in each test view. Mean accuracy across the 12 splits was 52.2%.</p>`;
      choices(a.firstElementChild,activities.map(x=>x[0]),0,i=>{
        const [name,x,y] = activities[i];
        a.querySelector('.sc-views').innerHTML = [0,1,2,3].map(j=>{
          const label = 'View '+(j+1);
          return '<div>'+excerpt('uwa',1347,873,[x+j*163,y,162,396].join(' '),name+' · '+label)+label+'</div>';
        }).join('');
      });
      const scores = [[52.7,51.8],[59,57.5],[42.8,44.2],[58.1,38.4],[63.2,43.8],[66.3,48]];
      const pairs = ['12','13','14','23','24','34'];
      function split(i) {
        const test = [1,2,3,4].filter(n=>!pairs[i].includes(n));
        a.querySelector('.sc-report').innerHTML = test.map((v,j)=>metric('Test view '+v,scores[i][j])).join('');
      }
      select(a.querySelector('.sc-controls'),'Training views',pairs.map(p=>'Views '+p[0]+' and '+p[1]),0,split);
      split(0);
      b.innerHTML = `<div class="sc-pair">
        <div><canvas width="680" height="480" role="img" aria-label="A simulated elongated point cloud and its principal axis"></canvas>
          <label>Rotation <output></output><input type="range" min="-180" max="180" value="28"></label></div>
        <div><strong>Local orientation</strong><h3>Which direction does the cloud point?</h3>
          <p>Rotate this patch of points. The orange arrow marks its longest axis. As it turns, the strongest response moves between the 20 reference directions.</p>
          <div class="sc-hist" aria-hidden="true"></div><b></b></div></div>
        <p class="rx-caption">Teaching illustration using simulated points and one principal axis. The full Histogram of Oriented Principal Components (HOPC) encodes three axes from local spatial and spatio-temporal neighbourhoods.</p>`;
      const canvas = b.querySelector('canvas'), ctx = canvas.getContext('2d');
      const angle = b.querySelector('input');
      const phi = (1+Math.sqrt(5))/2;
      const axes = [];
      for (const x of [-1,1]) for (const y of [-1,1]) {
        axes.push([x,y,1],[x,y,-1],[0,x/phi,y*phi],[x/phi,y*phi,0],[x*phi,0,y/phi]);
      }
      const bars = axes.map(()=>{
        const bar = document.createElement('span');
        b.querySelector('.sc-hist').append(bar);
        return bar;
      });
      angle.oninput = () => {
        const t = +angle.value*Math.PI/180, c = Math.cos(t), s = Math.sin(t);
        b.querySelector('output').value = angle.value+'°';
        // Orthographic projection with a fixed camera tilt.
        const project = (x,y,z) => [340+c*x-s*z,240-y*.85+.52*(s*x+c*z),.85*(s*x+c*z)+.52*y];
        const points = [];
        for (let j=-18;j<=18;j++) for (let k=0;k<18;k++) {
          const r = Math.sqrt(1-(j/19)**2), v = Math.PI*k/9;
          points.push(project(j*13,90*r*Math.sin(v),55*r*Math.cos(v)));
        }
        ctx.clearRect(0,0,680,480);
        points.sort((a,b)=>a[2]-b[2]).forEach(([x,y,z])=>{
          ctx.fillStyle='hsl('+(200-z*.11)+' 73% '+(42+z*.08)+'%)';
          ctx.beginPath(); ctx.arc(x,y,4.8,0,Math.PI*2); ctx.fill();
        });
        const [x,y]=project(290,0,0);
        ctx.save(); ctx.translate(340,240); ctx.rotate(Math.atan2(y-240,x-340));
        const len = Math.hypot(y-240,x-340);
        ctx.fillStyle='#e96a17'; ctx.fillRect(0,-5,len-22,10);
        ctx.beginPath();ctx.moveTo(len,0);ctx.lineTo(len-32,17);ctx.lineTo(len-32,-17);ctx.fill();ctx.restore();
        const votes=axes.map(([u,,w])=>Math.max(0,(u*c+w*s)/Math.sqrt(3)-Math.sqrt(5)/3));
        const norm = Math.hypot(...votes);
        bars.forEach((bar,i)=>bar.style.height=(100*votes[i]/norm)+'%');
        b.querySelector('b').textContent='Strongest bin · '+(votes.indexOf(Math.max(...votes))+1)+' of 20';
      };
      angle.oninput();
    }

    install({id:'privacy', number:6, alt:'A batter before and after anonymisation',
      venue:'ICCV · 2025', authors:'Xiaofei Hui, Haoxuan Qu, Ping Hu, Hossein Rahmani and Jun Liu',
      actions:["Reveal changes","Privacy vs utility"], pages:["Reveal changes","Privacy vs utility"], build:privacy,
      resources:()=>[["Paper (PDF)","https://openaccess.thecvf.com/content/ICCV2025/papers/Hui_Boundary_Probing_for_Input_Privacy_Protection_When_Using_LMM_Services_ICCV_2025_paper.pdf"],
        ["Supplement","https://openaccess.thecvf.com/content/ICCV2025/supplemental/Hui_Boundary_Probing_for_ICCV_2025_supplemental.pdf"],
        ["Annotations","https://github.com/phoebehxf/okvqa-privacy-attribute"]]
    });
    install({id:'longdiff', number:7, alt:'LongDiff frames showing a yacht, a frozen river and a red panda',
      venue:'CVPR · 2025', authors:'Zhuoling Li, Hossein Rahmani, Qiuhong Ke and Jun Liu',
      actions:["Watch videos","Compare methods"], pages:["Watch videos","Compare methods"], build:longdiff,
      resources:()=>[["Paper (PDF)","https://openaccess.thecvf.com/content/CVPR2025/papers/Li_LongDiff_Training-Free_Long_Video_Generation_in_One_Go_CVPR_2025_paper.pdf"],
        ["Original videos","https://zhuoling.site/longdiff-page/"],
        ["Supplement","https://openaccess.thecvf.com/content/CVPR2025/supplemental/Li_LongDiff_Training-Free_Long_CVPR_2025_supplemental.pdf"]]
    });
    install({id:'review', number:8, alt:'Ten ways to sense human actions, including video, depth, radar and WiFi',
      venue:'IEEE TPAMI · 2023', authors:'Zehua Sun, Qiuhong Ke, Hossein Rahmani, Mohammed Bennamoun, Gang Wang and Jun Liu',
      actions:["Explore sensors","Compare sensors"], pages:["Explore sensors","Compare sensors"], build:review,
      resources:()=>[["Journal article","https://doi.org/10.1109/tpami.2022.3183112"],
        ["Review (PDF)","https://arxiv.org/pdf/2012.11866"]]
    });
    install({id:'hopc', number:9, alt:'Point clouds showing the same action from the front and side',
      venue:'ECCV · 2014 and IEEE TPAMI · 2016', authors:'Hossein Rahmani, Arif Mahmood, Du Q. Huynh and Ajmal S. Mian',
      actions:["Explore UWA3DII","Rotate point cloud"], pages:["Explore UWA3DII","Rotate point cloud"], build:hopc,
      resources:()=>[["ECCV 2014","https://doi.org/10.1007/978-3-319-10605-2_48"],
        ["TPAMI 2016","https://doi.org/10.1109/tpami.2016.2533389"],
        ["Figures and results","https://arxiv.org/pdf/1409.6813#page=10"],
        ["MATLAB","https://drive.google.com/file/d/1La-9AFKWbJ4MfjnVB0FxBlmWFBlNhXx5/view?usp=sharing"],
        ["UWA3DII Skeleton","https://research.lancaster-university.uk/en/datasets/uwa3dii-dataset-skeleton/"],
        ["UWA3DII Depth ROI","https://research.lancaster-university.uk/en/datasets/uwa3dii-dataset-depth-roi/"],
        ["UWA3DII RGB","https://research.lancaster-university.uk/en/datasets/uwa3dii-dataset-rgb/"]]
    });
  };
})();
