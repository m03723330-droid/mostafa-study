(function(){
var A=[
  {t:"الأحداث المتنافية والجزئي ودي مورجان", story:"st12story.mp3", storyLen:"٢:٠٩", expl:"st12expl.mp3", explLen:"٩:٣٣"},
  {t:"المصطلحات والمفاهيم الأساسية", story:"st10story.mp3", storyLen:"٢:٣١", expl:"st10expl.mp3", explLen:"٩:١٧"},
  {t:"مسلمات وقوانين الاحتمال", story:"st11story.mp3", storyLen:"٢:١٨", expl:"st11expl.mp3", explLen:"٩:١٢"}
];
var S1="margin:12px 8px;padding:12px;border-radius:18px;background:#fdf3e3;border:1px solid #e6d3ad;direction:rtl;text-align:right;color:#6b5a33";
var S2="margin:12px 8px;padding:12px;border-radius:18px;background:#eaf1f7;border:1px solid #c3d4e3;direction:rtl;text-align:right;color:#5a4d36";
function blk(title,src,style){
  var d=document.createElement("div");
  d.className="audBlk stat3";
  d.style.cssText=style;
  var h=document.createElement("div");
  h.style.cssText="font-weight:700;font-size:15px;margin-bottom:8px";
  h.textContent=title;
  d.appendChild(h);
  var a=document.createElement("audio");
  a.controls=true; a.preload="metadata"; a.style.width="100%"; a.src=encodeURI(src);
  d.appendChild(a);
  return d;
}
function add(){
  try{
    var el=document.getElementById("nbList"); if(!el)return;
    var t=(el.innerText||"").split(String.fromCharCode(10)).slice(0,5).join(" ");
    if(t.indexOf("رجوع")<0)return;
    if(el.querySelector(".audBlk.stat")||el.querySelector(".audBlk.stat2")||el.querySelector(".audBlk.stat3"))return;
    var hit=null;
    for(var i=0;i<A.length;i++){ if(t.indexOf(A[i].t)>=0){hit=A[i];break} }
    if(!hit)return;
    var w=el.querySelector(".audWrap");
    if(!w){ w=document.createElement("div"); w.className="audWrap"; el.appendChild(w); }
    w.insertBefore(blk("🎧 اسمع القصة قبل ما تقرا · "+hit.storyLen,hit.story,S1), w.firstChild);
    w.appendChild(blk("🎧 شرح الدرس · "+hit.explLen,hit.expl,S2));
  }catch(e){}
}
setInterval(add,900);
window.addEventListener("load",function(){setTimeout(add,700)});
})();
