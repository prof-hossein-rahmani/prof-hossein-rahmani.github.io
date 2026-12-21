(()=>{const cv=document.getElementById('researchGlobe'),ctx=cv.getContext('2d');if(!ctx)return;
ctx.scale(2,2);
const places=[["Lancaster University", "United Kingdom", 54.01, -2.78, ["Haoxuan Qu", "Jun Liu", "Qiuchi Xiang", "Xiaofei Hui", "Yu Xue", "Zhuoling Li", "Jiarui Zhang", "Ming Wang", "Corina Sas", "Zheheng Jiang", "Sue Black", "Bryan M. Williams", "Ritesh Vyas", "Ricki Boswell-Challand", "Plamen Angelov", "Xinyu Yang", "Nada Alsalmi", "Keivan Navaie", "Stephen Mander", "Scott Piao", "Nathanael Baisa", "Haoran Peng", "Nigel Davies", "Sophie Nightingale", "Feixiang Zhou", "Peipei Xu", "Xiaowei Gu", "Andrei Banica", "Jordan Coker", "Filip Zajac", "Indre Aruodziute", "Marko Bracanovic", "Ognyan Harbov", "Abeer Alotaibi", "Bingxi Zhao", "Jiashu Liao", "Rajarajalakshmi Kodhandapani"], ""],
["University of Leicester", "United Kingdom", 52.62, -1.12, ["Zheheng Jiang", "Huiyu Zhou", "Feixiang Zhou"], ""],
["University of Bristol", "United Kingdom", 51.46, -2.6, ["Majid Mirmehdi", "Shuchao Duan", "Alan Whone"], ""],
["Cardiff University", "United Kingdom", 51.49, -3.18, ["Wei Zhou"], ""],
["University of Nottingham", "United Kingdom", 52.94, -1.19, ["Yichen Wu"], ""],
["University of Dundee", "United Kingdom", 56.46, -2.97, ["Lucina Hackman", "Chris Rowland", "Dylan Gauld"], ""],
["St John’s College, University of Oxford", "United Kingdom", 51.76, -1.26, ["Sue Black"], ""],
["Birmingham City University", "United Kingdom", 52.48, -1.88, ["Neeranjan Chitare"], ""],
["Digital Rail Limited", "United Kingdom", 54.04, -2.8, [], "FAST"],
["Station10", "United Kingdom", 51.51, -0.13, [], "Station 10"],
["National Crime Agency", "United Kingdom", 51.49, -0.12, [], "Biometric AI"],
["University of Western Australia", "Australia", -31.98, 115.82, ["Mohammed Bennamoun", "Farid Boussaïd", "Ajmal Mian", "Arif Mahmood", "Du Q. Huynh", "Cameron Hodges", "Uzair Nadeem", "Craig Scanlan", "Syed Afaq Ali Shah", "Jian Liu", "Zichen Geng", "Hoda Mohaghegh", "Qiuhong Ke", "Richard Bowles", "Asim Jalwana"], ""],
["Monash University", "Australia", -37.91, 145.13, ["Qiuhong Ke", "Jianfei Cai", "Anqi Zhu", "Jingmin Zhu", "Ming Cheng", "Zhaolin Chen", "Zhuokun Chen", "Boying Li", "Weiqiang Wang", "Yusheng Dai"], ""],
["University of Melbourne", "Australia", -37.8, 144.96, ["Haopeng Li", "Qiuhong Ke", "James Bailey", "Basim Azam", "Naveed Akhtar", "Yunsheng Pang"], ""],
["Murdoch University", "Australia", -32.07, 115.84, ["Hamid Laga", "Ferdous Sohel"], ""],
["Curtin University", "Australia", -32.0, 115.89, ["Senjian An"], ""],
["University of Queensland", "Australia", -27.5, 153.01, ["Yujun Cai"], ""],
["Australian National University", "Australia", -35.28, 149.12, ["Salman Khan"], ""],
["University of Technology Sydney", "Australia", -33.88, 151.2, ["Morteza Saberi", "Mojtaba Golzan", "Bahareh B. Azar", "Rhett Loban", "Marina Zhang", "Mehran Tamjidi"], ""],
["Macquarie University", "Australia", -33.77, 151.11, ["Ali Cheraghian"], ""],
["Singapore University of Technology and Design", "Singapore", 1.34, 103.96, ["Jun Liu", "Jia Gong", "Lin Geng Foo", "Tianjiao Li", "Li Xu", "De Wen Soh", "Qian Wu", "Zhengbo Zhang", "Ziyan Guo", "Duo Peng", "Yixuan He", "Shuyi Jiang", "Qihao Zhao", "Na Zhao", "Jianhong Pan", "Qichen Zheng", "Zehua Sun", "Xianzheng Ma", "Rui En Ho", "Haoran Peng", "He Huang", "Jiayi Yuan"], ""],
["Nanyang Technological University", "Singapore", 1.35, 103.68, ["Henghui Ding", "Lin Wang", "Jian Liu", "Haobo Jiang", "Siyuan Yang"], ""],
["National University of Singapore", "Singapore", 1.3, 103.77, ["Hui Yang", "Gim Hee Lee"], ""],
["NVIDIA AI Tech Centre", "Singapore", 1.29, 103.85, ["Jianxiong Yin", "Simon See"], "Industry"],
["University of Trento", "Italy", 46.07, 11.12, ["Nicu Sebe", "Chongpei Liu", "Seyed Mostafa Kia"], ""],
["Max Planck Institute for Informatics", "Germany", 49.26, 7.04, ["Christian Theobalt", "Bernt Schiele"], ""],
["Institute of Advanced Research in Artificial Intelligence", "Austria", 48.21, 16.37, ["Pedram Ghamisi"], ""],
["Harvard University", "United States", 42.37, -71.12, ["Shuohong Wang", "Jeff W. Lichtman"], ""],
["Boston University", "United States", 42.35, -71.1, ["Ping Hu"], ""],
["New York University", "United States", 40.73, -73.99, ["Zhipeng Fan"], ""],
["University of Central Florida", "United States", 28.6, -81.2, ["Andong Deng", "Mubarak Shah"], ""],
["University at Buffalo", "United States", 43.0, -78.79, ["Junsong Yuan"], ""],
["Adobe Research", "United States", 37.33, -121.89, ["Jason Kuen", "Jiuxiang Gu"], "Industry"],
["Meta", "United States", 37.48, -122.15, [], "Industry collaboration"],
["NVIDIA", "United States", 37.37, -121.97, [], "Industry collaboration"],
["York University", "Canada", 43.77, -79.5, ["Aijun An", "Hamidreza Dastmalchi"], ""],
["Pandit Deendayal Energy University", "India", 23.15, 72.67, ["Ritesh Vyas"], ""],
["North South University", "Bangladesh", 23.82, 90.43, ["Shafin Rahman"], ""],
["Information Technology University", "Pakistan", 31.48, 74.34, ["Arif Mahmood"], ""],
["Shahid Beheshti University", "Iran", 35.8, 51.39, ["Mohsen Ebrahimi Moghaddam", "Reza Mortezaei", "Mohammad Reza Bonyadi", "Amir Momeni", "Maghsoud Abbaspour", "Sajjad Arshad", "Mohammad Mehdi Faghih"], ""],
["Shiraz University", "Iran", 29.64, 52.52, ["Maryam Dialameh", "Ali Hamzeh"], ""],
["Tehran University of Medical Sciences", "Iran", 35.7, 51.4, ["Amir Reza Radmard"], ""],
["Bushehr University of Medical Sciences", "Iran", 28.93, 50.83, ["Safoura Dialameh"], ""],
["Hong Kong Polytechnic University", "Hong Kong", 22.3, 114.18, ["Ajay Kumar"], ""],
["Hong Kong University of Science and Technology", "Hong Kong", 22.34, 114.26, ["Dan Xu"], ""],
["Peking University", "China", 39.99, 116.31, ["Yihang Lou", "Yongxing Dai", "Yan Bai"], ""],
["Tsinghua University", "China", 40.0, 116.33, ["Tao He", "Xingyu Liu"], ""],
["Tsinghua Shenzhen International Graduate School", "China", 22.59, 113.97, ["Bo Yan"], ""],
["Renmin University of China", "China", 39.97, 116.32, ["Hongyu Sun"], ""],
["South China University of Technology", "China", 23.15, 113.35, ["Hongbin Xu"], ""],
["University of Electronic Science and Technology of China", "China", 30.75, 103.93, ["Ping Hu"], ""],
["Hunan University", "China", 28.18, 112.94, ["Jian Liu", "Wei Sun", "Hui Yang", "Chongpei Liu", "Zhiwen Zeng", "Jian Xiao", "Tao Xie", "Kai Zeng", "Jun Yue", "Leyuan Fang"], ""],
["Central South University", "China", 28.17, 112.93, ["Jin Zheng"], ""],
["Xi’an Jiaotong University", "China", 34.25, 108.98, ["Pengchao Deng"], ""],
["University of Science and Technology of China", "China", 31.84, 117.26, ["Wenxiao Zhang", "Xun Yang"], ""],
["Sun Yat-sen University", "China", 23.1, 113.3, ["Fuwei Zhang", "Tao Lin"], ""],
["Sun Yat-sen University, Shenzhen", "China", 22.8, 113.95, ["Yulan Guo"], ""],
["Xidian University", "China", 34.13, 108.84, ["Xiang Yan", "Hanlin Qin", "Zhicheng Guo", "Jiahao Wang", "Tianqi Shan", "Shiqi Yang", "Shuai Yuan"], ""],
["Jiangnan University", "China", 31.48, 120.27, ["Cong Wu", "Rongchang Li"], ""],
["Wuhan University", "China", 30.54, 114.36, ["Mang Ye", "Jiaxu Zhang", "Yuanzhong Liu", "Xianzheng Ma", "Bin Yang", "Jun Chen"], ""],
["Harbin Institute of Technology", "China", 45.75, 126.63, ["Jinghua Wang"], ""],
["ByteDance", "China", 39.97, 116.35, ["Xindi Shang", "Zehuan Yuan", "Anran Wang"], "Industry"],
["Alibaba Group", "China", 30.28, 120.03, ["Gang Wang"], "Industry"],
["NetEase", "China", 30.18, 120.19, ["Jia Gong", "Shengyu Ji", "Kang Chen"], "Industry"],
["BOE Technology Group", "China", 39.8, 116.5, ["Xianbin Liu"], "Industry"],
["University of Oslo", "Norway", 59.94, 10.72, [], "Invited seminar"],
["EPFL", "Switzerland", 46.52, 6.57, [], "Academic examination"],
["University of New South Wales", "Australia", -33.92, 151.23, ["Mohammadreza Alimoradijazi"], ""],
["Northern Illinois University", "United States", 41.93, -88.77, ["Hamed Barzamini"], ""],
["University of Waterloo", "Canada", 43.47, -80.54, ["Hyock Ju Kwon"], ""],
["Hefei University of Technology", "China", 31.84, 117.29, ["Yu Liu"], ""],
["Beijing Jiaotong University", "China", 39.95, 116.34, ["Bingxi Zhao"], ""],
["Yunnan University", "China", 25.06, 102.7, ["Yanan Liu", "Hao Zhang"], ""],
["Hohai University", "China", 32.06, 118.76, ["Yirui Wu"], ""],
["Bruno Kessler Foundation", "Italy", 46.06, 11.15, ["Seyed Mostafa Kia"], ""],
["Douran Software Technologies", "Iran", 35.71, 51.41, ["Amer Namazi"], "Industry"],
["Vivix AI", "Hong Kong", 22.31, 114.17, ["Yi Zhang"], "Industry"],
["Massachusetts Institute of Technology", "United States", 42.36, -71.09, ["Kamal Youcef-Toumi"], ""]];
const fullNames={
 "65": "Salman Khan, Syed Afaq Ali Shah, Mohammed Bennamoun",
 "66": "Haoxuan Qu, Li Xu, Bryan M. Williams, Jun Liu",
 "67": "Cameron Hodges, Mohammed Bennamoun",
 "68": "Bingxi Zhao, Lin Geng Foo, Ping Hu, Christian Theobalt, Hossein Rahmani, Jun Liu",
 "69": "Du Q. Huynh, Arif Mahmood, Ajmal Mian",
 "70": "Du Q. Huynh, Arif Mahmood, Ajmal Mian",
 "71": "Shiqi Yang, Hanlin Qin, Shuai Yuan, Xiang Yan, Hossein Rahmani",
 "72": "Nada Alsalmi, Keivan Navaie",
 "73": "Nathanael Baisa, Bryan M. Williams, Plamen Angelov, Sue Black",
 "74": "Craig Scanlan, Uzair Nadeem, Mohammed Bennamoun, Richard Bowles",
 "75": "Maryam Dialameh, Ali Hamzeh, Safoura Dialameh, Hyock Ju Kwon",
 "76": "Cameron Hodges, Senjian An, Mohammed Bennamoun",
 "77": "Ritesh Vyas, Bryan M. Williams, Ricki Boswell-Challand, Plamen Angelov, Sue Black",
 "78": "Qiuhong Ke, Jun Liu, Mohammed Bennamoun, Senjian An, Ferdous Sohel, Farid Boussaïd",
 "79": "Seyed Mostafa Kia, Hossein Rahmani, Reza Mortezaei, Mohsen Ebrahimi Moghaddam, Amer Namazi",
 "80": "Reza Mortezaei, Mohsen Ebrahimi Moghaddam",
 "81": "Jia Gong, Shengyu Ji, Lin Geng Foo, Kang Chen, Hossein Rahmani, Jun Liu",
 "82": "Ritesh Vyas, Bryan M. Williams, Ricki Boswell-Challand, Zheheng Jiang, Plamen Angelov, Sue Black",
 "83": "Nathanael Baisa, Bryan M. Williams, Plamen Angelov, Sue Black",
 "84": "Craig Scanlan, Mohammed Bennamoun, Richard Bowles",
 "85": "Qiuhong Ke, Mohammed Bennamoun, Senjian An, Ferdous Sohel, Farid Boussaïd",
 "86": "Reza Mortezaei, Mohsen Ebrahimi Moghaddam",
 "87": "Hoda Mohaghegh, Farid Boussaïd, Hamid Laga, Mohammed Bennamoun",
 "88": "Maryam Dialameh, Ali Hamzeh, Hossein Rahmani, Amir Reza Radmard, Safoura Dialameh",
 "89": "Yanan Liu, Jun Liu, Hao Zhang, Dan Xu, Hossein Rahmani, Mohammed Bennamoun, Qiuhong Ke",
 "90": "Ziyan Guo, Haoxuan Qu, De Wen Soh, Ping Hu, Qiuhong Ke, Jun Liu",
 "91": "Jian Liu, Wei Sun, Kai Zeng, Jin Zheng, Hui Yang, Lin Wang, Hossein Rahmani, Ajmal Mian",
 "92": "Hossein Rahmani, Sajjad Arshad, Mohsen Ebrahimi Moghaddam",
 "93": "Haopeng Li, Mohammed Bennamoun, Jun Liu, Qiuhong Ke",
 "94": "Haoran Peng, He Huang, Li Xu, Tianjiao Li, Jun Liu, Hossein Rahmani, Qiuhong Ke, Zhicheng Guo, Cong Wu, Rongchang Li, Mang Ye, Jiahao Wang, Jiaxu Zhang, Yuanzhong Liu, Tao He, Fuwei Zhang, Xianbin Liu, Tao Lin",
 "95": "Mohammad Reza Bonyadi, Amir Momeni, Mohsen Ebrahimi Moghaddam, Maghsoud Abbaspour",
 "96": "Yichen Wu, Haoxuan Qu, Yongxing Dai, Yan Bai, Yihang Lou, Yuqi Lin, Hossein Rahmani, Jun Liu",
 "97": "Haoxuan Qu, Yujun Cai, Hossein Rahmani, Ajay Kumar, Junsong Yuan, Jun Liu",
 "98": "Ritesh Vyas, Bryan M. Williams, Ricki Boswell-Challand, Zheheng Jiang, Plamen Angelov, Sue Black",
 "99": "Maryam Dialameh, Ali Hamzeh, Hossein Rahmani, Amir Reza Radmard, Safoura Dialameh",
 "100": "Mohammad Mehdi Faghih, Mohsen Ebrahimi Moghaddam",
 "101": "Mohammad Reza Bonyadi, Mohsen Ebrahimi Moghaddam",
 "102": "Wenxiao Zhang, Hossein Rahmani, Jun Liu",
 "103": "Yixuan He, Lin Geng Foo, Ajmal Mian, Jun Liu, Christian Theobalt",
 "104": "Mohsen Ebrahimi Moghaddam",
 "105": "Yichen Wu, Haoxuan Qu, Yihang Lou, Hossein Rahmani, Jun Liu",
 "106": "Mehran Tamjidi, Hamidreza Dastmalchi, Ali Cheraghian, Mohammadreza Alimoradijazi, Aijun An, Hossein Rahmani",
 "107": "Ali Cheraghian, Hamidreza Dastmalchi, Hamed Barzamini, Morteza Saberi, Mojtaba Golzan, Shafin Rahman, Hossein Rahmani",
 "108": "Yu Xue, Haoxuan Qu, Zhuoling Li, Yihang Lou, Yan Bai, Hossein Rahmani, Jun Liu",
 "109": "Ming Cheng, Hongyu Sun, Zhaolin Chen, Jun Liu, Hossein Rahmani, Qiuhong Ke",
 "110": "Jiayi Yuan, Li Xu, Haobo Jiang, De Wen Soh, Jun Liu",
 "111": "Nada Alsalmi, Keivan Navaie",
 "112": "Mohsen Ebrahimi Moghaddam",
 "113": "Abeer Alotaibi, Corina Sas",
 "114": "Basim Azam, Naveed Akhtar",
 "115": "Shuchao Duan, Alan Whone, Hossein Rahmani, Jun Liu, Majid Mirmehdi",
 "116": "Xiaofei Hui, Haoxuan Qu, Shuohong Wang, Jeff W. Lichtman, Jun Liu",
 "117": "Haoxuan Qu, Qiuchi Xiang, Yujun Cai, Yirui Wu, Majid Mirmehdi, Hossein Rahmani, Jun Liu",
 "118": "Stephen Mander, Scott Piao"
};
const select=document.getElementById('globeSelect'),detail=document.getElementById('globeDetail'),rad=Math.PI/180,R=205,X=450,Y=235;let lon=-3,tilt=25,selected=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,drag=false,last=0,lastY=0,moved=0,visible=true,raf=0,pins=[],land=null,previous=0;
// Publication IDs refer to publications.js. Project teams come from Lancaster's
// project records, SPRITE+, iCVL and the site's People and Grants pages.
const teams={
 'SPRITE+':'Morteza Saberi,Mojtaba Golzan,Bahareh B. Azar,Rhett Loban,Marina Zhang,Neeranjan Chitare',
 'TAILOR':'Plamen Angelov,Feixiang Zhou',
 'H-Unique':'Sue Black,Bryan M. Williams,Lucina Hackman,Chris Rowland,Plamen Angelov,Nigel Davies,Ricki Boswell-Challand,Zheheng Jiang,Xinyu Yang,Dylan Gauld,Andrei Banica,Rajarajalakshmi Kodhandapani,Jiashu Liao,Peipei Xu,Ritesh Vyas,Xiaowei Gu,Nathanael Baisa,Jordan Coker,Filip Zajac,Indre Aruodziute,Marko Bracanovic,Ognyan Harbov',
 'Biometric AI':'Bryan M. Williams,Sophie Nightingale',
 'Healthcare robotics':'Mohammed Bennamoun,Kamal Youcef-Toumi,Uzair Nadeem,Asim Jalwana'
};
const projectLinks={'Healthcare robotics':'https://research-repository.uwa.edu.au/en/projects/advanced-robotics-with-3d-computer-vision-for-automatic-healthca/','SPRITE+':'https://www.spritehub.org/ifcyber-projects/ai-based-face-anti-spoofing-technology'};
const projectKey = title => title.trim().toLowerCase();
const teamByTitle = new Map(Object.entries(teams).map(([title,names])=>[projectKey(title),names]));
const linkByTitle = new Map(Object.entries(projectLinks).map(([title,url])=>[projectKey(title),url]));
const projectRecords=grants.map(([,title,description,,,slug])=>({
 title,description,url:linkByTitle.get(projectKey(title))||(slug?'https://research.lancaster-university.uk/en/projects/'+slug+'/':'/grants/')
}));
const people=new Map();
function person(name){
 if(!people.has(name))people.set(name,{name,papers:[],projects:[],sites:[]});
 return people.get(name);
}
for(const paper of publications){
 const names=(fullNames[paper.id]||paper.authors).replace('Ajmal S. Mian','Ajmal Mian').replace('Farid Boussaid','Farid Boussaïd');
 for(const name of new Set(names.split(/,\s*/))){
  if(name&&!/^(Hossein Rahmani|H Rahmani|\.\.\.|…)$/.test(name))person(name).papers.push(paper);
 }
}
for(const project of projectRecords){
 for(const name of (teamByTitle.get(projectKey(project.title))||'').split(',').filter(Boolean))person(name).projects.push(project);
}
// Keep outdated affiliation entries from interrupting globe setup.
for (const place of places) place[4] = place[4].filter(name => people.has(name));
const directory=[...people.values()];
const byName=(a,b)=>a.name.localeCompare(b.name,'en');
const orgs=places.map(([name,country,,,names,kind],i)=>{
 names.forEach(n=>people.get(n).sites.push(i));
 return {name,country,kind,sites:[i],org:true,projects:projectRecords.filter(g=>projectKey(g.title)===projectKey(kind||"")),papers:[]};
}).sort(byName);
for(const item of orgs)select.add(new Option(item.name,item.sites[0]));
const el=id=>document.getElementById(id),list=el('netList'),search=el('peopleSearch'),filter=el('netFilter'),info=el('netDetails');
el('networkSummary').textContent='Select a name to see shared work. Markers include past affiliations and company headquarters.';
const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[.ʼ’'–-]/g,'');
const items=[...directory.sort(byName),...orgs];
for(const a of items){
 a.index=normal([a.name,...a.sites.map(i=>places[i].slice(0,2).join(' ')),...a.projects.map(g=>g.title+' '+g.description),...a.papers.map(p=>p.title+' '+p.venue+' '+p.year)].join(' '));
}
function add(parent,tag,label){
 const node=document.createElement(tag);node.textContent=label;parent.append(node);return node;
}
function button(parent,label,action){
 const b=add(parent,'button',label);b.type='button';b.onclick=action;return b;
}
function link(parent,label,url){
 const a=add(parent,'a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';
}
function projectsFor(records){
 for(const g of records){
  link(info,g.title+' · '+g.description,g.url);
  if(g.title==='H-Unique')link(info,'H-Unique research team at iCVL','https://wp.lancs.ac.uk/icvl/people/');
 }
}
function counts(a){
 return [a.papers.length?a.papers.length+' publication'+(a.papers.length===1?'':'s'):'',a.projects.length?a.projects.length+' project'+(a.projects.length===1?'':'s'):''].filter(Boolean).join(' · ');
}
function mark(name){
 for(const b of list.children)b.setAttribute('aria-pressed',String(b.dataset.name===name));
}
function focusMap(){
 if(!matchMedia('(max-width:740px)').matches)return;
 if(el('network').matches('section')){
  document.querySelector('.netMap').scrollIntoView({block:'start'});
  return;
 }
 el('network').scrollTop+=document.querySelector('.netMap').getBoundingClientRect().top-el('network').getBoundingClientRect().top-64;
}
const shared=el('sharedPapers'),sharedResults=el('sharedResults'),sharedMore=el('sharedMore');
function showPapers(name,papers,institution=false,expand=true){
 sharedResults.replaceChildren();
 shared.hidden=!papers.length;
 shared.open=expand && papers.length>0;
 sharedMore.onclick=null;
 if(!papers.length)return;
 el('sharedTitle').textContent='Shared publications ('+papers.length+') · '+name;
 el('sharedScope').hidden=!institution;
 let limit=6;
 function update(){
  renderPublicationList(sharedResults,papers.slice(0,limit));
  sharedMore.hidden=papers.length<=limit;
 }
 sharedMore.onclick=()=>{
  const firstNew=limit;
  limit+=8;
  update();
  sharedResults.querySelectorAll('article')[firstNew]?.querySelector('a').focus({preventScroll:true});
 };
 update();
}
function showPerson(a,i=a.sites[0]){
 if(i!==undefined)choose(i,true,false);
 else{selected=-1;select.selectedIndex=-1;paused=true;sync();draw(0)}
 mark(a.name);
 detail.textContent=a.name+' · '+(i===undefined?'Affiliation unconfirmed':places[i][0]+' · '+places[i][1]);
 info.replaceChildren();info.scrollTop=0;
 if(a.sites.length>1)for(const site of a.sites)button(info,places[site][0],()=>showPerson(a,site));
 projectsFor(a.projects);
 showPapers(a.name,a.papers);
 focusMap();
}
function results(){
 const terms=normal(search.value.trim()).split(/\s+/),mode=filter.value;
 const matches=items.filter(a=>(!mode|| (mode==='paper'?a.papers.length:mode==='grant'?a.projects.length:a.org))&&terms.every(t=>a.index.includes(t)));
 if(search.value.trim())matches.sort((a,b)=>Number(normal(b.name).includes(terms[0]))-Number(normal(a.name).includes(terms[0])));
 el('netCount').textContent=matches.length?matches.length+' result'+(matches.length===1?'':'s'):'No matches. Try a surname or project title.';
 list.replaceChildren();
 for(const a of matches){
  const b=button(list,a.name,()=>{if(a.org){choose(a.sites[0],true);focusMap()}else showPerson(a)});
  b.dataset.name=a.name;
  add(b,'small',a.org?a.country:counts(a));
 }
 list.scrollTop=0;
}
search.oninput=filter.onchange=results;
search.onkeydown=e=>{if(e.key==='Enter')list.firstElementChild?.click()};
el('netReset').onclick=()=>{search.value=filter.value='';results();choose(0,true,true,false)};
results();
function choose(i,center,showInstitution=true,expand=true){
 selected=i;select.value=i;
 const [name,country,lat,lon0,names,kind]=places[i];
 if(center){lon=lon0;tilt=lat;paused=true;sync()}
 draw(0);
 if(!showInstitution)return;
 mark(name);
 detail.textContent=[name,country,i===0?'Research hub':kind].filter(Boolean).join(' · ');
 info.replaceChildren();info.scrollTop=0;
 projectsFor(projectRecords.filter(g=>projectKey(g.title)===projectKey(kind||"")));
 if(names.length){
  add(info,'strong','Collaborators ('+names.length+')');
  const group=add(info,'div','');
  for(const n of [...names].sort())button(group,n,()=>showPerson(people.get(n),i));
 }
 // Preserve the publication catalogue order, including papers with several co-authors here.
 const ids=new Set(names.flatMap(n=>people.get(n).papers.map(p=>p.id)));
 showPapers(name,publications.filter(p=>ids.has(p.id)),true,expand);
}
function vector(lat,lng){return [Math.cos(lat*rad)*Math.cos(lng*rad),Math.sin(lat*rad),Math.cos(lat*rad)*Math.sin(lng*rad)]}
function project(v,r=R){const a=lon*rad,b=tilt*rad,x=v[2]*Math.cos(a)-v[0]*Math.sin(a),z=v[0]*Math.cos(a)+v[2]*Math.sin(a),y=v[1];return [X+r*x,Y-r*(y*Math.cos(b)-z*Math.sin(b)),y*Math.sin(b)+z*Math.cos(b)]}
function stroke(vs,color,w=1){ctx.beginPath();let on=false;for(const v of vs){const q=project(v);if(q[2]>=0){if(on)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);on=true}else on=false}ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke()}
function dot(x,y,r,col){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()}
function draw(t){ctx.clearRect(0,0,900,470);let g=ctx.createRadialGradient(390,160,5,X,Y,R);g.addColorStop(0,'#285774');g.addColorStop(1,'#0b243a');ctx.beginPath();ctx.arc(X,Y,R,0,7);ctx.fillStyle=g;ctx.shadowColor='#258dd0';ctx.shadowBlur=18;ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#6b9ab5';ctx.stroke();
for(let a=-60;a<=60;a+=30)stroke(Array.from({length:181},(_,i)=>vector(a,i*2-180)),'#8eb7d333',.7);for(let b=-180;b<180;b+=30)stroke(Array.from({length:91},(_,i)=>vector(i*2-90,b)),'#8eb7d333',.7);
if(land)for(const ring of land)stroke(ring,'#80b2bd',1);
pins=[];const home=vector(places[0][2],places[0][3]);places.forEach((p,i)=>{const v=vector(p[2],p[3]);if(i){const angle=Math.acos(Math.max(-1,Math.min(1,home.reduce((s,x,j)=>s+x*v[j],0)))),sin=Math.sin(angle);function arc(f){return home.map((x,j)=>(x*Math.sin((1-f)*angle)+v[j]*Math.sin(f*angle))/sin)}ctx.beginPath();let on=false;for(let j=0;j<=80;j++){let f=j/80,q=project(arc(f),R+35*Math.sin(Math.PI*f));if(q[2]>=0){if(on)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);on=true}else on=false}ctx.strokeStyle=i===selected?'#ffd47c':p[5].startsWith('Industry')?'#ff9c5577':'#48d8f53d';ctx.lineWidth=i===selected?2.6:1;ctx.stroke();let f=(t/2400+i*.17)%1,q=project(arc(f),R+35*Math.sin(Math.PI*f));if(q[2]>0)dot(q[0],q[1],1.8,'#b1faff')}
const q=project(v);if(q[2]<0)return;const color=p[5].startsWith('Industry')?'#ff9c55':i?'#65eaff':'#ffd47c';dot(q[0],q[1],i===selected?11:6,color+'44');dot(q[0],q[1],i?3:5,color);pins.push([q[0],q[1],i]);});
const pin=pins.find(q=>q[2]===selected);
if(pin){
 const [x,y]=pin;
 dot(x,y,8,'#08172a');dot(x,y,5,'#ffd47c');
 ctx.font='600 17px system-ui';
 const label=places[selected][0];
 const half=Math.min(450,235*cv.clientWidth/(cv.clientHeight||1));
 const width=Math.min(ctx.measureText(label).width,2*half-24);
 const left=Math.max(X-half+10,Math.min(X+half-10-width,x-width/2)),top=y<48?y+32:y-18;
 ctx.fillStyle='#08172aec';ctx.fillRect(left-6,top-19,width+12,26);
 ctx.fillStyle='#fff';ctx.fillText(label,left,top,width);
}
}
function loop(t){raf=0;if(previous)lon+=Math.min(t-previous,50)*.008;previous=t;draw(t);if(!paused&&visible&&!document.hidden)raf=requestAnimationFrame(loop)}
function sync(){if(raf)cancelAnimationFrame(raf);raf=0;previous=0;if(!paused&&visible&&!document.hidden)raf=requestAnimationFrame(loop)}
select.onchange=()=>choose(+select.value,true);
cv.onkeydown=e=>{
 if(e.key===' '){e.preventDefault();paused=!paused;sync();return}
 const step={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,15],ArrowDown:[0,-15]}[e.key];
 if(!step)return;
 e.preventDefault();paused=true;sync();
 lon+=step[0];tilt=Math.max(-89.9,Math.min(89.9,tilt+step[1]));draw(0);
};
function resumeRotation(){
 if(paused){paused=false;sync()}
}
cv.parentElement.addEventListener('click',e=>{
 if(e.target===cv.parentElement)resumeRotation();
});
cv.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 drag=true;last=e.clientX;lastY=e.clientY;moved=0;
 paused=true;sync();cv.setPointerCapture(e.pointerId);
};
cv.onpointermove=e=>{
 if(!drag||!e.isPrimary)return;
 const dx=e.clientX-last,dy=e.clientY-lastY;
 moved+=Math.hypot(dx,dy);
 lon-=dx*.5;tilt=Math.max(-89.9,Math.min(89.9,tilt+dy*.5));
 last=e.clientX;lastY=e.clientY;draw(0);
};
cv.onpointerup=e=>{
 if(!drag||!e.isPrimary)return;
 drag=false;
 if(moved>=5)return;
 const b=cv.getBoundingClientRect(),scale=Math.max(b.width/900,b.height/470);
 const x=450+(e.clientX-b.left-b.width/2)/scale,y=235+(e.clientY-b.top-b.height/2)/scale;
 const nearby=pins.map(([a,b,i])=>[i,Math.hypot(x-a,y-b)]).filter(q=>q[1]<14).sort((a,b)=>a[1]-b[1]);
 if(!nearby.length){resumeRotation();return}
 const k=nearby.findIndex(q=>q[0]===selected);
 choose(nearby[(k+1)%nearby.length][0],false);
};
cv.onpointercancel=e=>{if(e.isPrimary)drag=false};
document.addEventListener('visibilitychange',sync);if('IntersectionObserver'in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;sync()}).observe(cv);
fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(t=>{land=t.arcs.map(a=>{let x=0,y=0;return a.map(p=>{x+=p[0];y+=p[1];return vector(y*t.transform.scale[1]+t.transform.translate[1],x*t.transform.scale[0]+t.transform.translate[0])})});draw(0)}).catch(()=>{});
choose(0,false,true,false);sync();
})();
