(function(){
var A=[
  {t:"معادلة خط الانحدار والتنبؤ", story:"st4story_v2.mp3", storyLen:"٢:١٨", expl:"st4expl_v2.mp3", explLen:"٩:٢١"},
  {t:"معامل الانحدار والثابت", story:"st3story_v2.mp3", storyLen:"٢:٠٦", expl:"st3expl_v2.mp3", explLen:"٩:٢٨"},
  {t:"الانحدار الخطي البسيط", story:"st2story2.mp3", storyLen:"٢:٥٥", expl:"st2expl_v2.mp3", explLen:"٩:١٣"},
  {t:"الارتباط", story:"st1story2.mp3", storyLen:"٢:٠٨", expl:"st1expl_v2.mp3", explLen:"٩:٣٨"}
];
function blk(cls,title,src,style){
  var d=document.createElement("div");
  d.className="audBlk "+cls;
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
var S1="margin:12px 8px;padding:12px;border-radius:18px;background:#fdf3e3;border:1px solid #e6d3ad;direction:rtl;text-align:right;color:#6b5a33";
var S2="margin:12px 8px;padding:12px;border-radius:18px;background:#eaf1f7;border:1px solid #c3d4e3;direction:rtl;text-align:right;color:#5a4d36";
function add(){
  try{
    var el=document.getElementById("nbList"); if(!el)return;
    var t=(el.innerText||"").split(String.fromCharCode(10)).slice(0,5).join(" ");
    if(t.indexOf("رجوع")<0)return;
    if(el.querySelector(".audBlk.stat"))return;
    var hit=null;
    for(var i=0;i<A.length;i++){ if(t.indexOf(A[i].t)>=0){hit=A[i];break} }
    if(!hit)return;
    var w=el.querySelector(".audWrap");
    if(!w){ w=document.createElement("div"); w.className="audWrap"; el.appendChild(w); }
    w.insertBefore(blk("stat","🎧 اسمع القصة قبل ما تقرا · "+hit.storyLen,hit.story,S1), w.firstChild);
    w.appendChild(blk("stat","🎧 شرح الدرس · "+hit.explLen,hit.expl,S2));
  }catch(e){}
}
setInterval(add,900);
window.addEventListener("load",function(){setTimeout(add,700)});
})();
