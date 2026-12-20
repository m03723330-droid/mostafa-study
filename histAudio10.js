(function(){
var A=[
  {t:"الظروف التي سبقت الحملة الفرنسية", story:"hist1story.mp3"},
  {t:"الحملة الفرنسية على مصر", story:"hist2story.mp3"},
  {t:"أثر الحملة الفرنسية", story:"hist3story.mp3"},
  {t:"أحوال مصر بعد خروج الحملة الفرنسية", story:"hist4story.mp3"},
  {t:"توطيد سلطة محمد علي", story:"hist5story.mp3"},
  {t:"مظاهر بناء دولة حديثة", story:"hist6story.mp3"},
  {t:"سياسة مصر الخارجية في عهد محمد علي", story:"hist7story.mp3"},
  {t:"إسماعيل ومشروع استقلال مصر", story:"hist8story.mp3"},
  {t:"الأوضاع المالية والسياسية", story:"hist9story.mp3"},
  {t:"الاحتلال البريطاني", story:"hist12story.mp3"}
];
function blk(title,src){
  var d=document.createElement("div");
  d.className="audBlk story";
  d.style.cssText="margin:12px 8px;padding:12px;border-radius:18px;background:#fdf3e3;border:1px solid #e6d3ad;direction:rtl;text-align:right";
  var h=document.createElement("div");
  h.style.cssText="font-weight:700;font-size:15px;color:#6b5a33;margin-bottom:8px";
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
    var t=(el.innerText||"").slice(0,600);
    if(t.indexOf("رجوع")<0)return;
    if(el.querySelector(".audBlk.story"))return;
    var hit=null;
    for(var i=0;i<A.length;i++){ if(t.indexOf(A[i].t)>=0){hit=A[i];break} }
    if(!hit)return;
    var w=el.querySelector(".audWrap");
    if(!w){ w=document.createElement("div"); w.className="audWrap"; el.appendChild(w); }
    w.insertBefore(blk("🎧 اسمع القصة قبل ما تقرا", hit.story), w.firstChild);
  }catch(e){}
}
setInterval(add,900);
window.addEventListener("load",function(){setTimeout(add,700)});
})();
