// يعمل التطبيق بدون إنترنت. الملفات: الشبكة أولاً، وإذا تأخرت ٤ ثوانٍ نستخدم النسخة المحفوظة حتى لا تنتظري.
// الصور والخطوط لا تتغير، فنأخذها من الهاتف أولاً. إذا استبدلت صورة بالاسم نفسه، غيّر رقم FILES.
const C='mama-v5',FILES='mama-files-1',PHOTOS='mama-photos',KEEP=[C,FILES,PHOTOS];
const CORE=['./','fonts.css','style.css','prefs.js','recipes.js','kitchen.js','logic.js','app.js','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>!KEEP.includes(n)).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const keep=(name,req,r)=>{const k=r.clone();return caches.open(name).then(c=>c.put(req,k)).catch(()=>{})};
const saved=(e,name)=>caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.status===200)e.waitUntil(keep(name,e.request,r));return r}));
const sorry=()=>new Response('<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>وصفات ماما</title><body style="font:20px/1.7 Tahoma,Arial,sans-serif;text-align:center;padding:60px 20px"><p>لا يوجد اتصال بالإنترنت.</p><p><a href="/" style="display:inline-block;padding:14px 24px;border-radius:14px;background:#a81241;color:#fff;text-decoration:none">جرّبي من جديد</a></p>',{status:503,headers:{'content-type':'text/html; charset=utf-8'}});
let slow=false; // إذا أخذنا ملفاً محفوظاً، نأخذ بقية ملفات الصفحة محفوظة أيضاً، حتى لا تختلط نسختان
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(u.pathname==='/api/photo')return e.respondWith(saved(e,PHOTOS));
  if(u.pathname.startsWith('/api/')||u.pathname==='/login')return;
  if(/^\/(pages|fonts)\//.test(u.pathname))return e.respondWith(saved(e,FILES));
  const nav=e.request.mode==='navigate';if(nav)slow=false;
  e.respondWith((async()=>{
    const old=await caches.match(e.request,{ignoreSearch:true});
    if(slow&&old)return old;
    const net=fetch(e.request).then(r=>{if(r.status===200&&!r.redirected)e.waitUntil(keep(C,e.request,r));return r});
    if(!old)return net.catch(()=>nav?sorry():Response.error());
    const late=new Promise(ok=>setTimeout(()=>ok(null),4000)),r=await Promise.race([net.catch(()=>null),late]);
    if(r&&r.status<500)return r;
    e.waitUntil(net.catch(()=>{}));slow=true;return old;
  })());
});
