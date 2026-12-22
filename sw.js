const CACHE='mostafa-net-first-v5';
const OFFLINE='<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>مفيش نت</title><body style="font-family:system-ui;background:#f7f3ea;color:#4b3f2a;text-align:center;padding:40px 20px"><h2>مفيش نت دلوقتي</h2><p style="line-height:1.9">الصفحة دي مش متخزنة على تليفونك. افتح التطبيق أول مرة وانت متصل، وبعد كده هيشتغل أوفلاين.<br>الريكوردات بتتخزن أول ما تسمعها.</p><button onclick="location.reload()" style="margin-top:18px;padding:12px 22px;border-radius:14px;border:none;background:#7a8f5a;color:#fff;font-size:16px">جرب تاني</button></body></html>';

self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e){
  var req=e.request;
  if(req.method!=='GET') return;
  var url=new URL(req.url);
  if(url.origin!==location.origin) return;

  if(/\.(m4a|mp3|wav|ogg)$/i.test(url.pathname)){
    e.respondWith(caches.open(CACHE).then(function(c){
      return c.match(req).then(function(hit){
        if(hit) return hit;
        return fetch(req).then(function(res){
          if(res && res.ok) c.put(req,res.clone());
          return res;
        }).catch(function(){ return new Response('',{status:504,statusText:'offline'}); });
      });
    }));
    return;
  }

  if(req.mode==='navigate'){
    e.respondWith(fetch(req,{cache:'no-store'}).then(function(res){
      if(res && res.ok){ var cl2=res.clone(); caches.open(CACHE).then(function(c){c.put(req,cl2)}); }
      return res;
    }).catch(function(){ return caches.match(req).then(function(hit){ return hit || caches.match('./index.html').then(function(ix){ return ix || new Response(OFFLINE,{headers:{'Content-Type':'text/html; charset=utf-8'}}) }) }) }));
    return;
  }

  e.respondWith(fetch(req).then(function(res){
    if(res && res.ok && res.type==='basic'){ var cl=res.clone(); caches.open(CACHE).then(function(c){c.put(req,cl)}); }
    return res;
  }).catch(function(){
    return caches.match(req).then(function(hit){
      if(hit) return hit;
      return caches.match('./index.html').then(function(ix){
        return ix || new Response(OFFLINE,{headers:{'Content-Type':'text/html; charset=utf-8'}});
      });
    });
  }));
});
