// يطبّق اللون والخط قبل ظهور الصفحة
const COLORS=[['berry','توتي','#a81241'],['red','أحمر','#b3261e'],['rose','وردي','#b8327a'],['orange','برتقالي','#a84300'],['gold','ذهبي','#7d5700'],['olive','زيتوني','#5b6417'],['green','أخضر','#1f6b3a'],['mint','نعناعي','#0a6b57'],['teal','تركواز','#0b6470'],['sky','سماوي','#0a6a9c'],['blue','أزرق','#1554a0'],['navy','كحلي','#26336e'],['lavender','لافندر','#6450a8'],['purple','بنفسجي','#6a2c91'],['brown','بني','#7a3e17'],['grey','رمادي','#4a5058']];
const SIZES=[[18,'عادي'],[21,'كبير'],[25,'كبير جداً'],[30,'الأكبر']];
const LOOKS=[['','مثل الهاتف'],['light','فاتح'],['dark','غامق']];
const PAPERS=[['white','أبيض','#ffffff'],['cream','كريمي','#fff6e0'],['pink','وردي','#ffeef3'],['mint','نعناعي','#eafaf0'],['sky','سماوي','#eaf5ff'],['lilac','ليلكي','#f5efff']];
const FONTS=[['plex','حديث','"IBM Plex Sans Arabic"','Lalezar'],['cairo','واضح','Cairo','Cairo'],['almarai','ناعم','Almarai','Almarai'],['amiri','مثل الكتاب','Amiri','Amiri']];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const near=n=>SIZES.reduce((a,b)=>Math.abs(b[0]-n)<Math.abs(a[0]-n)?b:a)[0];
const prefs={color:load('mama-color','berry'),size:near(load('mama-size',21)),look:load('mama-look',''),paper:load('mama-paper','white'),font:load('mama-font','plex'),bold:load('mama-bold','')};
const mainColor=()=>(COLORS.find(c=>c[0]===prefs.color)||COLORS[0])[2];
function applyPrefs(){const s=document.documentElement.style,c=mainColor(),f=FONTS.find(f=>f[0]===prefs.font)||FONTS[0];
  s.setProperty('--main',c);s.setProperty('--fs',prefs.size+'px');s.setProperty('--paper',(PAPERS.find(p=>p[0]===prefs.paper)||PAPERS[0])[2]);
  s.setProperty('--font',f[2]);s.setProperty('--head',f[3]);s.setProperty('--wt',prefs.bold?700:400);s.setProperty('--hw',f[3]==='Lalezar'?400:700);
  s.colorScheme=prefs.look;document.documentElement.dataset.look=prefs.look;document.querySelector('meta[name=theme-color]').content=c}
applyPrefs();
// هاتف قديم جداً لا يفهم ملفات التطبيق: رسالة واضحة بدل شاشة فارغة
addEventListener('load',()=>{if(window.mamaReady)return;const p=document.createElement('p');p.className='old';p.textContent='لم يفتح التطبيق على هذا الهاتف. حدّثي الهاتف من الإعدادات (آيفون ١٦٫٤ أو أحدث)، ثم افتحيه من جديد.';document.body.prepend(p)});
