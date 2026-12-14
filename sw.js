const C='study-v14';
const OFFLINE='<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>مذاكرة مصطفى</title><body style="background:#04060f;color:#e8f6ff;font-family:system-ui,-apple-system,sans-serif;padding:28px;text-align:center"><div style="font-size:44px">📚</div><h2>مفيش نت دلوقتي</h2><p style="opacity:.75">افتح التطبيق تاني أول ما النت يرجع.</p><button onclick="location.reload()" style="margin-top:18px;padding:12px 24px;border-radius:12px;border:0;background:#22d3ee;color:#04121a;font-size:16px;font-weight:700">جرب تاني</button></body></html>';
const off=()=>new Response(OFFLINE,{status:200,headers:{'Content-Type':'text/html; charset=utf-8'}});
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.json'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  const nav=e.request.mode==='navigate';
  const fresh=nav||/hist1\.js|control\.json|app\.js|app\.css|index\.html/.test(u.pathname);
  e.respondWith(fetch(e.request,{cache:fresh?'no-store':'default'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>0);return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html')).then(r=>r||(e.request.mode==='navigate'?off():new Response('',{status:504,statusText:'offline'}))).catch(()=>e.request.mode==='navigate'?off():new Response('',{status:504,statusText:'offline'}))))
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
