(function(){
var A=[{t:"الدرس العاشر", f:"hist10.m4a"},{t:"الدرس الحادي عشر", f:"hist11.m4a"}];
function add(){
  try{
    var el=document.getElementById("nbList"); if(!el)return;
    if(el.querySelector(".audBlk"))return;
    var t=(el.innerText||"").slice(0,400);
    if(t.indexOf("رجوع")<0)return;
    var hit=null;
    for(var i=0;i<A.length;i++){ if(t.indexOf(A[i].t)>=0){hit=A[i];break} }
    if(!hit)return;
    var d=document.createElement("div");
    d.className="audBlk";
    d.style.cssText="margin:16px 8px 24px;padding:14px;border-radius:18px;background:#f6efe0;border:1px solid #ded2b8;direction:rtl;text-align:right";
    d.innerHTML='<div style="font-weight:700;font-size:15px;color:#6b5b3e;margin-bottom:10px">🎧 اسمع الدرس قبل ما تقرا</div>';
    var a=document.createElement("audio");
    a.controls=true; a.preload="none"; a.style.width="100%"; a.src=encodeURI(hit.f);
    d.appendChild(a);
    el.appendChild(d);
  }catch(e){}
}
setInterval(add,800);
window.addEventListener("load",function(){setTimeout(add,600)});
})();
