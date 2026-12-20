(function(){
var A=[
  {t:"الدرس التمهيدي — الجزء ١: تعريف الجغرافيا السياسية وكيفية الحل عليه", story:"geo01storys.mp3", expl:"geo01expls.mp3"},
  {t:"الدرس التمهيدي — الجزء ٢: أرسطو", story:"geo02storys.mp3", expl:"geo02expls.mp3"},
  {t:"الدرس التمهيدي — الجزء ٣: ابن خلدون", story:"geo03storys.mp3", expl:"geo03expls.mp3"},
  {t:"الدرس التمهيدي — الجزء ٤: فريدريك راتزل", story:"geo04storys.mp3", expl:"geo04expls.mp3"},
  {t:"الدرس التمهيدي — الجزء ٥: رودولف كيلين وعلم الجيوبوليتيك", story:"geo05storys.mp3", expl:"geo05expls.mp3"},
  {t:"الدرس التمهيدي — الجزء ٦: التقنيات الحديثة ودورها في الجغرافيا السياسية", story:"geo06storys.mp3", expl:"geo06expls.mp3"},
  {t:"الدرس التمهيدي — الجزء ٧: أهداف الجغرافيا السياسية", story:"geo07storys.mp3", expl:"geo07expls.mp3"},
  {t:"الدرس التمهيدي — الجزء ٨: مجالات الجغرافيا السياسية", story:"geo08storys.mp3", expl:"geo08expls.mp3"},
  {t:"الدرس التمهيدي — الجزء ٩: الخريطة وتغيراتها", story:"geo09storys.mp3", expl:"geo09expls.mp3"},
  {t:"الدرس التمهيدي — الجزء ١٠: الاندماج وتفكك الاتحاد السوفيتي", story:"geo10storys.mp3", expl:"geo10expls.mp3"},
  {t:"الدرس الأول (الوحدة الأولى): الدولة وتعريفها وخصائصها", story:"geo11storys.mp3", expl:"geo11expls.mp3"},
  {t:"الدرس الأول (الوحدة الأولى): الدولة — الجزء ٢ (الفيدرالية والكونفدرالية)", story:"geo12storys.mp3", expl:"geo12expls.mp3"},
  {t:"الدرس الأول (الوحدة الأولى): الدولة — الجزء ٣ (العواصم)", story:"geo13storys.mp3", expl:"geo13expls.mp3"},
  {t:"الدرس الثاني: المقومات الطبيعية — الجزء ١: النبات الطبيعي", story:"geo14storys.mp3", expl:"geo14expls.mp3"},
  {t:"الدرس الثاني: المقومات الطبيعية — الجزء ٢: المناخ", story:"geo15storys.mp3", expl:"geo15expls.mp3"},
  {t:"الدرس الثاني: المقومات الطبيعية — الجزء ٣: المساحة", story:"geo16storys.mp3", expl:"geo16expls.mp3"},
  {t:"الدرس الثاني: المقومات الطبيعية — الجزء ٤: التضاريس", story:"geo17storys.mp3", expl:"geo17expls.mp3"},
  {t:"الدرس الثاني: المقومات الطبيعية — الجزء ٥: الموقع الفلكي والجغرافي", story:"geo18storys.mp3", expl:"geo18expls.mp3"},
  {t:"الدرس الثاني: المقومات الطبيعية — الجزء ٦: المواقع الاستراتيجية والمضايق", story:"geo19storys.mp3", expl:"geo19expls.mp3"},
  {t:"الدرس الثاني: المقومات الطبيعية — الجزء ٧: الدول البحرية والحبيسة", story:"geo20storys.mp3", expl:"geo20expls.mp3"},
  {t:"الدرس الثاني: المقومات الطبيعية — الجزء ٨: أشكال الدول", story:"geo21storys.mp3", expl:"geo21expls.mp3"},
  {t:"الدرس الثالث (الوحدة الأولى): المقومات البشرية — الجزء ١", story:"geo22storys.mp3", expl:"geo22expls.mp3"},
  {t:"الدرس الثالث (الوحدة الأولى): المقومات البشرية — الجزء ٢", story:"geo23storys.mp3", expl:"geo23expls.mp3"},
  {t:"الدرس الرابع (الوحدة الأولى): النظام السياسي والانتخابي", story:"geo24storys.mp3", expl:"geo24expls.mp3"}
];
function blk(title,src,bg,bd){
  var d=document.createElement("div");
  d.className="audBlk";
  d.style.cssText="margin:12px 8px;padding:12px;border-radius:18px;background:"+bg+";border:1px solid "+bd+";direction:rtl;text-align:right";
  var h=document.createElement("div");
  h.style.cssText="font-weight:700;font-size:15px;color:#5a4d36;margin-bottom:8px";
  h.textContent=title;
  d.appendChild(h);
  var a=document.createElement("audio");
  a.controls=true; a.preload="none"; a.style.width="100%"; a.src=encodeURI(src);
  d.appendChild(a);
  return d;
}
function add(){
  try{
    var el=document.getElementById("nbList"); if(!el)return;
    if(el.querySelector(".audWrap"))return;
    var t=(el.innerText||"").slice(0,600);
    if(t.indexOf("رجوع")<0)return;
    var hit=null;
    for(var i=0;i<A.length;i++){ if(t.indexOf(A[i].t)>=0){hit=A[i];break} }
    if(!hit)return;
    var w=document.createElement("div");
    w.className="audWrap";
    if(hit.story) w.appendChild(blk("🎧 اسمع القصة قبل ما تقرا", hit.story, "#f6efe0", "#ded2b8"));
    if(hit.expl) w.appendChild(blk("🎧 شرح الدرس", hit.expl, "#eaf1f7", "#c3d4e3"));
    el.appendChild(w);
  }catch(e){}
}
setInterval(add,800);
window.addEventListener("load",function(){setTimeout(add,600)});
})();
