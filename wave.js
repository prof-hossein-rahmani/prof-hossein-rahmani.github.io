// Parametric dot surfaces projected behind the portrait.
const canvas=$('wave'),ctx=canvas.getContext('2d');
function drawWave(){
 const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio,2),mobile=w<=760;
 canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);
 const dark=document.documentElement.dataset.theme==='dark',scale=mobile?Math.min(300,w*.6):h;
 const W=mobile?w:Math.max(640,w*.59),from=w-W,top=mobile?scale*.55:h*.49;
 let seed=37;const random=()=>((seed=seed*16807%2147483647)-1)/2147483646;
 for(let layer=0;layer<2;layer++){
 for(let j=0;j<=43;j++){
 const v=j/43;
 const step=mobile?5:7;
 for(let i=0;i<W+10;i+=step){
 const t=i/W,phase=6.7*t+v*1.9;
 const x=from+i+v*14;
 const z=layer?.22*Math.sin(phase+2.5)+.35*v-.16:.245*Math.sin(phase-1.5)+.32*v-.12;
 const y=top+scale*(z+.05*Math.sin(t*11-v*3)+.09);
 const alpha=(mobile?.7:Math.max(0,Math.min(1,(t-.11)*2.7)))*(.3+.63*Math.sin(Math.PI*v))*(layer?.55:.8);
 ctx.fillStyle=layer?(dark?'#7aafff':'#2477ad'):(dark?'#47d7cc':'#069e9f');
 ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,(mobile?.78:1.17)+.4*Math.sin(phase+1),0,2*Math.PI);ctx.fill();
 if(random()<.21){ctx.globalAlpha=alpha*.63;ctx.beginPath();ctx.arc(x+random()*32,y+(random()-.5)*scale*.63,random()*1.6+.25,0,Math.PI*2);ctx.fill()}
 }
 }
 }
 ctx.globalAlpha=1;
}
new ResizeObserver(drawWave).observe(canvas);drawWave();
