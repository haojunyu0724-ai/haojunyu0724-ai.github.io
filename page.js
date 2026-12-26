const $=s=>document.querySelector(s);
let autoplay=!matchMedia('(prefers-reduced-motion: reduce)').matches;let cn=false,photoId=-1,projectId=-1;
try{cn=localStorage.haoLang==='zh'}catch{}
const pick=(p,i=0)=>p[i+Number(cn)],t=(en,zh)=>cn?zh:en;
const arrow='<svg class="arrow" viewBox="0 0 24 24"><path d="M5 19L19 5M5 5H19V19"/></svg>';
const emailIcon='<svg viewBox="0 0 24 24"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="M3 6L12 13L21 6"/></svg>';
const social='<svg viewBox="0 0 24 24" fill="currentColor" style="stroke:none"><path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5V9.6h3zM6.5 8.3a1.75 1.75 0 110-3.5 1.75 1.75 0 010 3.5zM19.2 19h-3v-4.6c0-1.2 0-2.4-1.6-2.4s-1.8 1.2-1.8 2.4V19H10V9.6h2.8v1.3a3.15 3.15 0 012.8-1.5c3 0 3.6 2 3.6 4.5z"/></svg>';
const linkedin=`<a href="${linkedIn}" target="_blank" rel="noopener noreferrer">${social}LinkedIn</a>`;
const emailLink=(addr,label=addr)=>`<a href="mailto:${addr}" title="${addr}">${emailIcon}${label}</a>`;
const block=(id,content,title=pick(sections[id]))=>`<section id="${id}"><h2>${title}</h2>${content}</section>`;
let field='all';
function radar(){
 return `<a class="radar" href="${radarURL}" target="_blank" rel="noopener noreferrer">
 <div class="scope" aria-hidden="true"><i></i><b></b></div>
 <div><small>${t('Research tool','科研工具')}</small><h3>${t('Floating Wind Radar','浮式风电雷达')}</h3>
 <p>${t('I use this archive to follow papers, offshore projects and policy changes. Search by topic, compare sources or browse the weekly briefs.','我用这个网站跟踪浮式风电论文、工程项目和政策变化。可以按系泊、平台结构等主题检索，对照原文，也可以按周回看进展。')}</p>
 <span>${t('Open radar','访问网站')}${arrow}</span><em>${t('Restricted access','需访问权限')}</em></div></a>`
}
function filters(){
 return `<div class="fields" role="group" aria-label="${t('Project filters','筛选项目')}">${Object.entries(fields).map(([k,v])=>`<button data-filter="${k}" aria-pressed="${k===field}">${pick(v)} <sup>${projects.filter(p=>k==='all'||p.field===k).length}</sup></button>`).join('')}</div>`
}
function filterProjects(key){
 field=key;
 for(const el of document.querySelectorAll('[data-filter]'))el.setAttribute('aria-pressed',el.dataset.filter===key);
 for(const el of document.querySelectorAll('[data-project]'))el.hidden=key!=='all'&&projects[+el.dataset.project].field!==key
}
function scopePanel(){
 return `<div class="experiment"><div class="legend"><span>${t('Input','原信号')} · 12 Hz</span><span>${t('Observed','观测频率')} · <output id="freq"></output></span></div>
 <svg id="trace" role="img" aria-label="${t('Sampled cosine over half a second','半秒内的余弦波与采样点')}" viewBox="0 0 600 202"></svg>
 <label for="rate">${t('Sampling rate','采样率')}<output id="rateValue"></output></label><input id="rate" type="range" min="8" max="64" step="1" value="16">
 <div id="interpret" aria-live="polite"></div></div>`
}
function sample(){
 const fs=Number($('#rate').value),f=Math.abs(12-fs*Math.round(12/fs));
 const y=(time,hz)=>(101-78*Math.cos(2*Math.PI*time*hz)).toFixed(3);
 const line=(hz,color)=>`<polyline fill="none" stroke="${color}" stroke-width="3.2" points="${Array.from({length:561},(_,x)=>(x+20)+','+y(x/1120,hz)).join(' ')}"/>`;
 $('#trace').innerHTML='<path d="M20 101H580M20 23H580M20 179H580" stroke="#315d76"/>'+line(12,'#62daff')+(f===12?'':line(f,'#ffb976'))+Array.from({length:Math.floor(fs/2)+1},(_,n)=>`<circle cx="${20+1120*n/fs}" cy="${y(n/fs,12)}" r="5" fill="white"/>`).join('');
 $('#freq').textContent=f+' Hz';$('#rateValue').textContent=fs+' Hz';
 $('#interpret').textContent=fs<24?t('Aliasing. The samples also fit a '+f+' Hz signal.','发生混叠，采样点也落在 '+f+' Hz 的波形上。'):fs===24?t('Exactly two samples per cycle. The result depends on phase.','每个周期恰好采两个点，结果受初始相位影响。'):t('Above twice the input frequency. The traces coincide.','采样率超过信号频率的两倍，两条曲线重合。')
}
function render(){
document.documentElement.lang=cn?'zh-CN':'en';document.title=t('Junyu Hao · Ocean Engineering','郝钧宇 · 海洋工程');
$('#hi').textContent=t('Hi, I’m','你好，我是');
$('#affil').innerHTML=t('Ocean Engineering <span>at</span> Tsinghua University','郝钧宇　<span>·</span>　清华大学海洋工程硕士生');
$('#cue').textContent=t('Scroll','向下探索');$('#lang').textContent=t('中文','EN');
$('#links').innerHTML=Object.entries(sections).map(([id,a])=>`<a href="#${id}">${pick(a)}</a>`).join('');
$('.contact').innerHTML=emailLink(contactEmail,t('Tsinghua','清华邮箱'))+emailLink(personalEmail,t('163 Mail','163 邮箱'))+linkedin;
$('#body').innerHTML=`<section id="intro"><div><h2>Junyu Hao <span>郝钧宇</span></h2>
${bio.map(p=>'<p>'+pick(p)+'</p>').join('')}<div class="contact">${emailLink(contactEmail)}${emailLink(personalEmail)}${linkedin}</div></div><button class="portrait" data-photo="-1"><img src="assets/${portrait}" alt="Junyu Hao · 郝钧宇"></button></section>`
+block('news',updates.map(p=>`<article class="line"><time>${p[0]}</time><p>${pick(p,1)}</p></article>`).join(''))
+block('research',radar()+filters()+projects.map((p,i)=>`<button class="project" data-project="${i}"><img src="assets/${p.photo}" loading="lazy" alt="${pick(p.labels[0])}"><span><small>${pick(p.meta)}</small><strong>${pick(p.title)}</strong><span>${pick(p.desc)}</span><em>${p.tool}</em></span>${arrow}</button>`).join(''),t('Research & engineering','科研与工程项目'))
+block('experience',positions.map(p=>`<article class="line exp"><time>${p[0].endsWith('—')?p[0]+t(' Present',' 至今'):p[0]}</time><div><h3>${pick(p,1)}</h3><p>${pick(p,3)}</p></div></article>`).join(''))
+block('awards',awards.map(p=>`<article class="line award"><time>${pick(p)}</time><p>${pick(p,2)}</p></article>`).join(''),t('Selected honors & awards','荣誉与奖励'))
+block('gallery',`<div class="ctrl"><button data-step="-1" aria-label="Previous">←</button><button id="auto" aria-label="${autoplay?t('Pause slideshow','暂停轮播'):t('Play slideshow','播放轮播')}">${autoplay?'Ⅱ':'▷'}</button><button data-step="1"  aria-label="Next">→</button></div><div class="strip">${photos.map((p,i)=>`<button data-photo="${i}"><img loading="lazy" src="assets/${p[0]}" alt="${pick(p,1)}"><span>${pick(p,1)}</span></button>`).join('')}</div>`,t('Gallery','照片墙'));
$('footer').innerHTML=`<a href="#top">© Junyu Hao <span>↑</span></a><div class="footer-mails"><a href="mailto:${contactEmail}">${contactEmail}</a><a href="mailto:${personalEmail}">${personalEmail}</a></div>`;
filterProjects(field);document.dispatchEvent(new Event('langchange'));active()
}
const dialog=$('#modal');
function showPhoto(i){
photoId=i;projectId=-1;const p=i<0?[portrait,'Junyu Hao','郝钧宇']:photos[i],caption=pick(p,1);
dialog.className='lightbox';
$('#inside').innerHTML=`<img src="assets/${p[0]}" alt="${caption}"><div>${i<0?'':'<button data-turn="-1" aria-label="Previous">←</button>'}<div id="title">${caption} ${i<0?'':' · '+(i+1)+' / '+photos.length}</div>${i<0?'':'<button data-turn="1" aria-label="Next">→</button>'}</div>`;
if(!dialog.open)dialog.showModal()
}
function showProject(i){
projectId=i;photoId=-1;const p=projects[i];dialog.className='detail';
$('#inside').innerHTML=`<small>${pick(p.meta)} · ${p.tool}</small><h2 id="title">${pick(p.title)}</h2><p>${pick(p.desc)}</p>${p.demo?scopePanel():`<div class="figures">${[p.photo,p.second].filter(Boolean).map((v,j)=>`<figure><img src="assets/${v}" alt="${pick(p.labels[j])}"><figcaption>${pick(p.labels[j])}</figcaption></figure>`).join('')}</div>`}<p>${pick(p.detail)}</p>${i===1?`<div class="figures"><figure><img src="assets/nacelle.jpg" alt="Nacelle"><figcaption>${t('Nacelle assembly','机舱装配')}</figcaption></figure><figure><img src="assets/rotor.jpg" alt="Rotor"><figcaption>${t('Rotor assembly','风轮装配')}</figcaption></figure></div>`:''}`;if(p.demo){$('#rate').oninput=sample;sample()}dialog.showModal();dialog.scrollTop=0
}
function turn(k){showPhoto((photoId+k+photos.length)%photos.length)}
function menu(open){$('header').classList.toggle('opened',open);$('#menu').setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>{
const b=e.target.closest('button');
if(!b||b.id!=='menu')menu(false);
if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
if(!b)return;let d=b.dataset;
if(b.id==='menu')menu(!$('header').classList.contains('opened'));
if(b.id==='lang'){let key=Object.keys(sections).reverse().find(id=>$('#'+id).getBoundingClientRect().top<135);const before=key?$('#'+key).getBoundingClientRect().top:0;cn=!cn;try{localStorage.haoLang=cn?'zh':'en'}catch{}render();if(key)window.scrollBy({top:$('#'+key).getBoundingClientRect().top-before,behavior:'instant'})}
if(d.filter)filterProjects(d.filter);
if(d.project!=null)showProject(+d.project);
if(d.photo!=null)showPhoto(+d.photo);
if(d.turn)turn(+d.turn);
if(b.classList.contains('close'))dialog.close();
if(b.id==='auto'){autoplay=!autoplay;b.textContent=autoplay?'Ⅱ':'▷';b.setAttribute('aria-label',autoplay?t('Pause slideshow','暂停轮播'):t('Play slideshow','播放轮播'))}
if(d.step){const el=$('.strip'),dx=el.firstChild.offsetWidth+18,edge=el.scrollWidth-el.clientWidth;el.scrollTo({left:+d.step>0&&el.scrollLeft>=edge-2?0:+d.step<0&&el.scrollLeft<2?edge:el.scrollLeft+dx*d.step,behavior:'smooth'})}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);if(!dialog.open||photoId<0)return;if(e.key==='ArrowLeft')turn(-1);if(e.key==='ArrowRight')turn(1)})
let startX;dialog.ontouchstart=e=>{startX=e.touches[0].clientX};dialog.ontouchend=e=>{let dx=e.changedTouches[0].clientX-startX;if(photoId>=0&&Math.abs(dx)>60)turn(dx<0?1:-1)}
function active(){
const current=scrollY+innerHeight>=document.documentElement.scrollHeight-4?'gallery':Object.keys(sections).reverse().find(id=>$('#'+id).getBoundingClientRect().top<innerHeight*.32)||'intro';
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))
}
render();addEventListener('scroll',active,{passive:true})

setInterval(()=>{
const el=$('.strip');
if(!autoplay||dialog.open||document.hidden||el.matches(':hover,:focus-within')||el.getBoundingClientRect().top>innerHeight-100)return;
const edge=el.scrollWidth-el.clientWidth;
el.scrollTo({left:el.scrollLeft>=edge-2?0:el.scrollLeft+el.firstChild.offsetWidth+18,behavior:'smooth'})
},4900)
