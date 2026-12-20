(function(){
var A=[
  {t:"الدرس الأول: الظروف التي سبقت الحملة الفرنسية", expl:"hist1expl.mp3"},
  {t:"الدرس الثاني: الحملة الفرنسية على مصر", expl:"hist2expl.mp3"},
  {t:"الدرس الثالث: أثر الحملة الفرنسية على مصر", expl:"hist3expl.mp3"},
  {t:"الدرس الرابع: أحوال مصر بعد خروج الحملة الفرنسية", expl:"hist4expl.mp3"}
];
function blk(title,src){
  var d=document.createElement("div");
  d.className="audBlk expl";
  d.style.cssText="margin:12px 8px;padding:12px;border-radius:18px;background:#eaf1f7;border:1px solid #c3d4e3;direction:rtl;text-align:right";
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
    var t=(el.innerText||"").slice(0,600);
    if(t.indexOf("رجوع")<0)return;
    if(el.querySelector(".audBlk.expl"))return;
    var hit=null;
    for(var i=0;i<A.length;i++){ if(t.indexOf(A[i].t)>=0){hit=A[i];break} }
    if(!hit)return;
    var w=el.querySelector(".audWrap");
    if(!w){ w=document.createElement("div"); w.className="audWrap"; el.appendChild(w); }
    w.appendChild(blk("🎧 شرح الدرس", hit.expl));
  }catch(e){}
}
setInterval(add,900);
window.addEventListener("load",function(){setTimeout(add,700)});
})();
