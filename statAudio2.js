(function(){
var A=[
  {t:"المكمل ودي مورجان والفرق", story:"st13story.mp3", storyLen:"٢:٤٣", expl:"st13expl.mp3", explLen:"٨:٢٢"},
  {t:"من الجدول التكراري ذو المجموعات", story:"st9story.mp3", storyLen:"٢:١٧", expl:"st9expl.mp3", explLen:"٨:٤٠"},
  {t:"نصف المدى الربيعي والتمثيل الصندوقي", story:"st8story.mp3", storyLen:"٢:٠٦", expl:"st8expl.mp3", explLen:"٩:٣١"},
  {t:"التمثيل المزدوج بالساق والأوراق", story:"st7story.mp3", storyLen:"٢:٣٤", expl:"st7expl.mp3", explLen:"٨:٣٩"},
  {t:"المدى ومقاييس النزعة المركزية", story:"st6story.mp3", storyLen:"٢:٠١", expl:"st6expl.mp3", explLen:"٩:١٩"},
  {t:"مقدار الخطأ", story:"st5story.mp3", storyLen:"٢:٠٠", expl:"st5expl.mp3", explLen:"٩:٠٧"}
];
var S1="margin:12px 8px;padding:12px;border-radius:18px;background:#fdf3e3;border:1px solid #e6d3ad;direction:rtl;text-align:right;color:#6b5a33";
var S2="margin:12px 8px;padding:12px;border-radius:18px;background:#eaf1f7;border:1px solid #c3d4e3;direction:rtl;text-align:right;color:#5a4d36";
function blk(title,src,style){
  var d=document.createElement("div");
  d.className="audBlk stat2";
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
    if(el.querySelector(".audBlk.stat")||el.querySelector(".audBlk.stat2"))return;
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
