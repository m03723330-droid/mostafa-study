/* mysum — ملفات الملخصات: مصطفى يضيف ملف باسم الدرس تحت مادته، ويتحفظ على الجهاز */
(function(){
var KEY='msumV1';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return []}}
function save(a){try{localStorage.setItem(KEY,JSON.stringify(a));return true}catch(e){return false}}
function uid(){return 'm'+Date.now()+Math.floor(Math.random()*999)}

function subjectOf(n){
  var f=document.querySelector('.fold[data-n="'+n+'"]');
  if(!f) return '';
  return (f.textContent||'').replace(/[0-9\u0660-\u0669]+/g,'').replace(/درس/g,'').replace(/[📊🌍🏛️📚💚\s]+/g,' ').trim();
}
function currentSubject(){ return window.__msumSubj||''; }

/* ---------- style ---------- */
function css(){
  if(document.getElementById('msumCss')) return;
  var s=document.createElement('style'); s.id='msumCss';
  s.textContent=
  '#msumFab{position:fixed;bottom:86px;left:14px;z-index:9998;border:0;border-radius:999px;padding:12px 16px;font:800 16px Tajawal,system-ui;background:#1f3b57;color:#fff;box-shadow:0 8px 22px rgba(0,0,0,.22);cursor:pointer}'+
  '#msumOv{position:fixed;inset:0;z-index:10000;background:rgba(20,16,10,.55);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:18px}'+
  '#msumOv.on{display:flex}'+
  '#msumBox{background:#fffdf7;border:1px solid #e6d3ad;border-radius:20px;max-width:720px;width:100%;padding:16px;direction:rtl;text-align:right;font-family:Tajawal,system-ui;box-shadow:0 20px 50px rgba(0,0,0,.3)}'+
  '#msumBox h3{margin:2px 0 12px;font-size:21px;color:#1f1a12}'+
  '#msumBox label{display:block;margin:10px 0 4px;font-weight:800;font-size:16px;color:#3b3226}'+
  '#msumBox input,#msumBox select,#msumBox textarea{width:100%;box-sizing:border-box;padding:10px;border:1px solid #d9c9a8;border-radius:12px;font:16px Tajawal,system-ui;background:#fff;direction:rtl}'+
  '#msumBox textarea{min-height:130px;resize:vertical}'+
  '#msumRow{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}'+
  '#msumRow button{flex:1;min-width:120px;border:0;border-radius:14px;padding:12px;font:800 16px Tajawal,system-ui;cursor:pointer}'+
  '#msumSave{background:#1f7a4d;color:#fff}#msumCancel{background:#eee4d2;color:#3b3226}'+
  '#msumList{margin:10px 0 16px;border:1px dashed #d9c9a8;border-radius:16px;padding:10px;background:#fff}'+
  '#msumList .msh{font-weight:800;color:#1f3b57;margin-bottom:8px;font-size:17px}'+
  '.msrow{display:flex;align-items:center;gap:8px;padding:10px;border:1px solid #eee2c8;border-radius:12px;margin-bottom:8px;background:#fffdf7;cursor:pointer}'+
  '.msrow b{flex:1;font-size:17px;color:#2a2318}.msrow small{color:#8a7b62}'+
  '.msrow .del{border:0;background:#f7e7e7;color:#a33;border-radius:10px;padding:6px 10px;font-weight:800;cursor:pointer}'+
  '#msumView{position:fixed;inset:0;z-index:10001;background:#fffdf7;display:none;flex-direction:column;direction:rtl}'+
  '#msumView.on{display:flex}'+
  '#msumVTop{display:flex;align-items:center;gap:10px;padding:12px;border-bottom:1px solid #e6d3ad;background:#f7f0e0}'+
  '#msumVTop b{flex:1;font:800 18px Tajawal,system-ui;color:#1f1a12}'+
  '#msumVTop button{border:0;background:#1f3b57;color:#fff;border-radius:12px;padding:9px 14px;font-weight:800;cursor:pointer}'+
  '#msumVBody{flex:1;overflow:auto;padding:16px;font:18px/1.9 Tajawal,system-ui;white-space:pre-wrap;color:#2a2318}'+
  '#msumVBody iframe{width:100%;height:100%;border:0;white-space:normal}#msumVBody img{max-width:100%;height:auto}';
  document.head.appendChild(s);
}

/* ---------- viewer ---------- */
function view(item){
  css();
  var v=document.getElementById('msumView');
  if(!v){v=document.createElement('div');v.id='msumView';document.body.appendChild(v);}
  v.innerHTML='';
  var top=document.createElement('div');top.id='msumVTop';
  var b=document.createElement('b');b.textContent=item.title;
  var x=document.createElement('button');x.textContent='✕ قفل';x.onclick=function(){v.classList.remove('on')};
  top.appendChild(b);top.appendChild(x);v.appendChild(top);
  var body=document.createElement('div');body.id='msumVBody';
  if(item.kind==='file'&&item.dataUrl){
    if(/\.pdf$/i.test(item.fileName||'')||/pdf/i.test(item.mime||'')){var f=document.createElement('iframe');f.src=item.dataUrl;body.appendChild(f);}
    else{var im=document.createElement('img');im.src=item.dataUrl;body.appendChild(im);}
  }else{body.textContent=item.text||'';}
  v.appendChild(body);v.classList.add('on');
}

/* ---------- add form ---------- */
function openForm(){
  css();
  var ov=document.getElementById('msumOv');
  if(!ov){ov=document.createElement('div');ov.id='msumOv';document.body.appendChild(ov);}
  var subs=[...document.querySelectorAll('.fold')].map(function(f){return subjectOf(f.dataset.n)}).filter(Boolean);
  var cur=currentSubject();
  ov.innerHTML='<div id="msumBox"><h3>➕ ضيف ملخص جديد</h3>'+
   '<label>المادة</label><select id="msSubj">'+subs.map(function(s){return '<option'+(s===cur?' selected':'')+'>'+s+'</option>'}).join('')+'</select>'+
   '<label>الوحدة / الفصل (اختياري)</label><input id="msUnit" placeholder="مثال: الوحدة الأولى">'+
   '<label>اسم الدرس (هو اللي هيظهر في القايمة)</label><input id="msTitle" placeholder="مثال: الدرس ١">'+
   '<label>المحتوى: الصق النص هنا</label><textarea id="msText" placeholder="الصق ملخص الدرس..."></textarea>'+
   '<label>أو ارفع ملف (PDF أو صورة)</label><input id="msFile" type="file" accept=".pdf,image/*">'+
   '<div id="msumRow"><button id="msumSave">💾 حفظ</button><button id="msumCancel">إلغاء</button></div>'+
   '<div id="msErr" style="color:#a33;font-weight:800;margin-top:8px"></div></div>';
  ov.classList.add('on');
  document.getElementById('msumCancel').onclick=function(){ov.classList.remove('on')};
  document.getElementById('msumSave').onclick=function(){
    var subj=document.getElementById('msSubj').value.trim();
    var title=document.getElementById('msTitle').value.trim();
    var unit=document.getElementById('msUnit').value.trim();
    var text=document.getElementById('msText').value;
    var file=document.getElementById('msFile').files[0];
    var err=document.getElementById('msErr');
    if(!title){err.textContent='اكتب اسم الدرس الأول';return}
    if(!file&&!text.trim()){err.textContent='الصق نص أو ارفع ملف';return}
    var item={id:uid(),subj:subj,unit:unit,title:title,kind:'text',text:text,ts:Date.now()};
    function done(){
      var a=load();a.push(item);
      if(!save(a)){err.textContent='المساحة اتملّت — امسح ملف قديم أو صغّر الملف';return}
      ov.classList.remove('on');render();
    }
    if(file){
      if(file.size>3.5*1024*1024){err.textContent='الملف كبير (أكبر من ٣.٥ ميجا) — صغّره أو الصق النص';return}
      var r=new FileReader();
      r.onload=function(){item.kind='file';item.fileName=file.name;item.mime=file.type;item.dataUrl=r.result;done()};
      r.readAsDataURL(file);
    }else done();
  };
}

/* ---------- list inside subject view ---------- */
function block(){
  var subj=currentSubject(); if(!subj) return null;
  var nb=document.getElementById('nbList'); if(!nb) return null;
  var items=load().filter(function(x){return x.subj===subj});
  var box=document.createElement('div'); box.id='msumList';
  var h=document.createElement('div'); h.className='msh';
  h.textContent='📄 ملفات '+subj+' ('+items.length+')';
  box.appendChild(h);
  if(!items.length){
    var p=document.createElement('div'); p.style.cssText='color:#8a7b62;font-weight:700';
    p.textContent='مفيش ملفات لسه — دوس «➕ ضيف ملخص» تحت.'; box.appendChild(p);
  }
  items.forEach(function(it){
    var row=document.createElement('div'); row.className='msrow';
    var b=document.createElement('b'); b.textContent=it.title;
    var s=document.createElement('small'); s.textContent=(it.unit?it.unit+' · ':'')+(it.kind==='file'?'ملف':'نص');
    var d=document.createElement('button'); d.className='del'; d.textContent='🗑';
    d.onclick=function(ev){ev.stopPropagation();if(confirm('تمسح «'+it.title+'»؟')){var a=load().filter(function(x){return x.id!==it.id});save(a);render();}};
    row.onclick=function(){view(it)};
    row.appendChild(b);row.appendChild(s);row.appendChild(d);box.appendChild(row);
  });
  var ex=document.createElement('button'); ex.textContent='⬇️ نسخة احتياطية (JSON)';
  ex.style.cssText='border:0;background:#eee4d2;color:#3b3226;border-radius:12px;padding:9px 12px;font-weight:800;cursor:pointer;margin-top:4px';
  ex.onclick=function(){
    var blob=new Blob([JSON.stringify(load(),null,1)],{type:'application/json'});
    var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ملخصاتي.json';a.click();
  };
  box.appendChild(ex);
  return box;
}
function render(){
  var nb=document.getElementById('nbList'); if(!nb) return;
  var subj=currentSubject();
  var old=document.getElementById('msumList'); if(old) old.remove();
  if(!subj) return;
  var b=block(); if(!b) return;
  var card=nb.querySelector('.card');
  if(card&&card.nextSibling) nb.insertBefore(b,card.nextSibling); else nb.insertBefore(b,nb.firstChild);
}

/* ---------- hook subject open ---------- */
function hook(){
  if(window.__msumHooked||typeof window.openSubj!=='function') return;
  window.__msumHooked=true;
  var orig=window.openSubj;
  window.openSubj=function(n){
    window.__msumSubj=subjectOf(n)||'';
    var r=orig.apply(this,arguments);
    setTimeout(render,150); setTimeout(render,600);
    return r;
  };
}
function fab(){
  if(document.getElementById('msumFab')) return;
  var b=document.createElement('button'); b.id='msumFab'; b.textContent='➕ ضيف ملخص';
  b.onclick=openForm; document.body.appendChild(b);
}
css(); fab(); hook();
setInterval(function(){hook();fab();},1200);
})();
