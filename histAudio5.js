(function(){
var A=[
  {t:"الدرس العاشر", story:"hist10.m4a", expl:"hist10expl.mp3"},
  {t:"الدرس الحادي عشر", story:"hist11.m4a", expl:"hist11expl2.m4a"}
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
    var t=(el.innerText||"").slice(0,400);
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
