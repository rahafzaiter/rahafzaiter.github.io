/* The palace mirror: one component for the hall and for the opening of every case study.
   It shows the original screen of a project and opens it large in a dialog. */
(()=>{
const DATA={
 "bazark": {
  "src": "img/exhibits/bazark.webp",
  "w": 356,
  "h": 776,
  "bg": "#f3f4f6",
  "name": [
   "Bazark",
   "بازارك"
  ],
  "alt": [
   "Bazark home screen: categories, stories, a request box and a banner to start selling",
   "الشاشة الرئيسية في بازارك: الفئات والقصص وصندوق الطلبات ولافتة لبدء البيع"
  ]
 },
 "velrene": {
  "src": "img/exhibits/velrene.jpg",
  "w": 780,
  "h": 1756,
  "bg": "#ffffff",
  "name": [
   "VELRÈNE",
   "VELRÈNE"
  ],
  "alt": [
   "VELRÈNE product page for the Aria 85: photos, price £890 and a choice of sizes",
   "صفحة حذاء Aria 85 في VELRÈNE: صور وسعر £890 واختيار المقاس"
  ]
 },
 "cook-buddy": {
  "src": "img/exhibits/cook.jpg",
  "w": 780,
  "h": 1688,
  "bg": "#ffffff",
  "name": [
   "Cook Buddy",
   "كووك بودي"
  ],
  "alt": [
   "Cook Buddy home screen in Arabic: What do we cook today, chicken kabsa and dishes ready in 20 minutes",
   "الشاشة الرئيسية في كووك بودي: وش نطبخ اليوم؟ كبسة دجاج وأطباق في 20 دقيقة"
  ]
 },
 "rida": {
  "src": "img/exhibits/rida.webp",
  "w": 395,
  "h": 857,
  "bg": "#f8f4ee",
  "name": [
   "RIDA",
   "رداء"
  ],
  "alt": [
   "A chat with Afnan in Arabic, ending with two suggested abayas",
   "محادثة مع أفنان بالعربية، تنتهي باقتراح عباءتين"
  ]
 },
 "ux-writing": {
  "src": "img/exhibits/anjez.jpg",
  "w": 383,
  "h": 684,
  "bg": "#ffffff",
  "name": [
   "Anjez",
   "أنجز"
  ],
  "alt": [
   "Anjez work timer in Arabic, paused at 01:20:23, with the day’s progress and sessions",
   "عدّاد العمل في أنجز، متوقف مؤقتًا عند 01:20:23، مع تقدّم اليوم وجلساته"
  ]
 }
};
const L=document.documentElement.lang==='ar'?1:0,T=[['Enlarge the screen: ','Close'],['كبّر الشاشة: ','إغلاق']][L];
const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7"/></svg>';
/* the hall builds its mirrors here; case pages already have the button in their HTML */
function make(id){const p=DATA[id],b=document.createElement('button');b.type='button';b.className='mirror';b.dataset.mirror=id;b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label',T[0]+p.alt[L]);b.style.setProperty('--bg',p.bg);b.innerHTML=`<img class="ui" alt="" width="${p.w}" height="${p.h}" decoding="async"><span class="expand" aria-hidden="true">${ICON}</span>`;return b}
let box,from;
function open(id,b){const p=DATA[id];if(!box){box=document.createElement('dialog');box.className='zoom';box.setAttribute('aria-labelledby','zoom-name');box.innerHTML=`<div class="zoom-top"><b id="zoom-name"></b><button type="button" class="zoom-x" aria-label="${T[1]}">×</button></div><div class="zoom-in" tabindex="0"><img alt=""></div>`;document.body.append(box);
    box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.zoom-x'))box.close()});box.addEventListener('close',()=>{document.documentElement.classList.remove('zooming');from&&from.focus({preventScroll:true})})}
  from=b;box.querySelector('b').textContent=p.name[L];const i=box.querySelector('img');i.src=p.src;i.width=p.w;i.height=p.h;i.alt=p.alt[L];box.querySelector('.zoom-in').setAttribute('aria-label',p.alt[L]);box.style.setProperty('--r',p.w/p.h);document.documentElement.classList.add('zooming');box.showModal();box.querySelector('.zoom-x').focus()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mirror]');if(b){e.preventDefault();open(b.dataset.mirror,b)}});
/* Escape closes the picture only, never the case study behind it */
addEventListener('keydown',e=>{if(e.key==='Escape'&&box&&box.open){e.preventDefault();e.stopImmediatePropagation();box.close()}},true);
window.Mirror={make,data:DATA};
})();
