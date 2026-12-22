/* quizStatLaws — واجب «مسلمات وقوانين الاحتمال» (إحصاء ٣ ثانوي) كأسئلة تفاعلية في تاب الأسئلة */
(function(){
var ID="stat-laws-hw1";
var SET={id:ID,subject:"إحصاء",lesson:"مسلمات وقوانين الاحتمال — واجب المحاضرة ١١",questions:[]};
window.SQ_QUESTIONS=window.SQ_QUESTIONS||[];
var PERM={}, S={}, mode=null;
function st(){try{return JSON.parse(localStorage.getItem("st_statlaws")||"{}")}catch(e){return {}}}
function sv(o){try{localStorage.setItem("st_statlaws",JSON.stringify(o))}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fm(s){return esc(s).replace(/([\u0660-\u0669]+)\s*\/\s*([\u0660-\u0669]+)/g,'<span dir="ltr" style="unicode-bidi:isolate">$1/$2</span>')}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function perm(q){
  if(PERM[q.n])return PERM[q.n];
  var idx=[]; for(var i=0;i<q.o.length;i++)idx.push(i);
  PERM[q.n]=shuf(idx); return PERM[q.n];
}
function page(){
  var p=document.getElementById("sqPage");
  if(!p){p=document.createElement("div");p.id="sqPage";
    p.style.cssText="position:fixed;inset:0;z-index:70;background:#f7f3ea;overflow:auto;direction:rtl;text-align:right;padding:14px 12px 90px;display:none";
    document.body.appendChild(p);}
  return p;
}
function head(t,sub){
  return '<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">'
   +'<button onclick="__sqClose()" style="border:1px solid #ded2b8;background:#fff;border-radius:12px;padding:8px 12px;font-size:14px">رجوع</button>'
   +'<div style="flex:1"><div style="font-weight:800;font-size:17px;color:#4b3f2a">'+esc(t)+'</div>'
   +(sub?'<div style="font-size:13px;color:#8a7b5e;margin-top:2px">'+esc(sub)+'</div>':'')+'</div></div>';
}
function render(){
  var p=page(); p.style.display="block"; S=st(); var a=S.a||{}, e=S.e||{};
  var qs=SET.questions, tot=qs.length;
  var mcq=qs.filter(function(q){return q.type!=="essay"});
  var done=mcq.filter(function(q){return a[q.n]!==undefined}).length;
  if(mode==="res"){
    var right=0, wrongs=[];
    mcq.forEach(function(q){ if(a[q.n]===q.ans){right++} else {wrongs.push(q)} });
    var h=head("نتيجتك","");
    h+='<div style="background:#fff;border:1px solid #ded2b8;border-radius:18px;padding:18px;text-align:center;margin-bottom:12px">'
      +'<div style="font-size:34px;font-weight:800;color:'+(right*2>=mcq.length?'#5d7a3f':'#a05a4a')+'">'+right+' من '+mcq.length+'</div>'
      +'<div style="font-size:13px;color:#8a7b5e;margin-top:6px">راجع الغلط تحت</div></div>';
    if(wrongs.length){
      h+='<div style="font-weight:700;font-size:15px;color:#4b3f2a;margin:14px 4px 8px">راجع الغلط ('+wrongs.length+')</div>';
      wrongs.forEach(function(q){
        var v=a[q.n];
        h+='<div style="background:#fff;border:1px solid #ded2b8;border-radius:16px;padding:14px;margin-bottom:10px">'
          +'<div style="font-weight:700;font-size:14px;color:#4b3f2a;margin-bottom:8px">'+q.n+'. '+fm(q.q)+'</div>'
          +'<div style="font-size:13px;color:#8a4a3a;background:#fdf0ee;border-radius:10px;padding:8px 10px;margin-bottom:8px">❌ اخترت: '+esc(v===undefined?"مفيش":q.o[v].t)+'<br><span style="color:#8a5a4a">'+esc(v===undefined?"":q.o[v].e)+'</span></div>'
          +'<div style="font-size:13px;color:#4f6b3a;background:#f2f7ec;border-radius:10px;padding:8px 10px">✅ الصح: '+esc(q.o[q.ans].t)+'<br><span style="color:#5d7a3f">'+esc(q.o[q.ans].e)+'</span></div></div>';
      });
    } else { h+='<div style="background:#f2f7ec;border:1px solid #cfe0bd;border-radius:16px;padding:14px;color:#4f6b3a;font-size:14px">كله صح — مفيش غلط.</div>' }
    h+='<button onclick="__sqBack()" style="width:100%;margin-top:10px;padding:13px;border-radius:14px;border:1px solid #ded2b8;background:#fff;font-size:15px">رجوع للأسئلة</button>';
    h+='<button onclick="__sqReset()" style="width:100%;margin-top:10px;padding:12px;border-radius:14px;border:1px solid #e0d3b8;background:#fff;color:#a05a4a;font-size:14px">امسح إجاباتي وابدأ من الأول</button>';
    p.innerHTML=h; return;
  }
  var body='';
  qs.forEach(function(q){
    var sel=a[q.n], answered=(sel!==undefined);
    body+='<div style="background:#fff;border:1px solid #ded2b8;border-radius:16px;padding:14px;margin-bottom:10px">'
      +(q.tag?'<div style="display:inline-block;font-size:11px;color:#8a7b5e;background:#f3ecda;border-radius:8px;padding:3px 8px;margin-bottom:8px">'+esc(q.tag)+'</div>':'')
      +'<div style="font-weight:700;font-size:15px;color:#4b3f2a;margin-bottom:10px">'+q.n+'. '+fm(q.q)+'</div>';
    if(q.type==="essay"){
      var es=e[q.n];
      if(es){
        body+='<div style="font-size:13px;color:#4b6b8a;background:#eef3f8;border-radius:10px;padding:8px 10px;margin-bottom:8px">✍️ إجابتك: '+esc(es.t)+'</div>';
        if(q.model) body+='<div style="font-size:13px;color:#4f6b3a;background:#f2f7ec;border-radius:10px;padding:8px 10px;margin-bottom:8px">✅ الإجابة النموذجية:<br>'+esc(q.model).split("\n").join("<br>")+'</div>';
        body+='<button onclick="__sqEssayEdit('+q.n+')" style="width:100%;margin-top:8px;padding:10px;border-radius:12px;border:1px solid #ded2b8;background:#fff;font-size:14px">اكتب إجابة تانية</button>';
      } else {
        body+='<textarea id="sqe_'+q.n+'" rows="4" style="width:100%;box-sizing:border-box;border:1.5px solid #e3dcc9;border-radius:12px;padding:10px;font-size:14px;font-family:inherit;color:#3f3626;background:#fdfbf5"></textarea>'
          +'<button onclick="__sqEssay('+q.n+')" style="width:100%;margin-top:8px;padding:11px;border-radius:12px;border:none;background:#7a8f5a;color:#fff;font-size:15px;font-weight:700">خلصت — شوف الإجابة النموذجية</button>';
      }
      body+='</div>'; return;
    }
    var pm=perm(q);
    pm.forEach(function(ix){
      var o=q.o[ix], isSel=(sel===ix), isRight=(q.ans===ix);
      var bg='#fdfbf5', bd='#e3dcc9', mark='';
      if(answered){ if(isRight){bg='#eaf3e2';bd='#7a8f5a';mark='✓'} else if(isSel){bg='#fbeaea';bd='#c07a6a';mark='✕'} }
      body+='<div '+(answered?'':'onclick="__sqPick('+q.n+','+ix+')"')+' style="'+(answered?'':'cursor:pointer;')+'border:1.5px solid '+bd+';background:'+bg+';border-radius:12px;padding:10px 12px;margin-bottom:8px;font-size:14px;color:#3f3626">'
        +'<div style="display:flex;gap:8px;align-items:flex-start"><span style="flex:0 0 22px;height:22px;border-radius:6px;border:1.5px solid '+bd+';background:#fff;color:'+(mark==='✕'?'#c07a6a':'#7a8f5a')+';font-size:13px;line-height:19px;text-align:center">'+mark+'</span>'
        +'<span style="flex:1">'+fm(o.t)+'</span></div>';
      if(answered && (isSel || (isRight && sel!==q.ans))){
        body+='<div style="margin-top:8px;font-size:13px;line-height:1.7;color:'+(isRight?'#4f6b3a':'#8a4a3a')+';background:'+(isRight?'#f2f7ec':'#fdf0ee')+';border-radius:10px;padding:8px 10px">'+(isRight?'✅ ':'❌ ')+esc(o.e)+'</div>';
      }
      body+='</div>';
    });
    if(q.roots){
      var show=(answered && sel!==q.ans);
      body+='<div style="margin-top:6px"><button onclick="(function(b,d){d.style.display=(d.style.display===\'none\'?\'block\':\'none\')})(this,document.getElementById(\'sqr_'+q.n+'\'))" style="border:1px solid #d8cdb2;background:#f7f2e6;border-radius:10px;padding:7px 10px;font-size:13px;color:#6b5b3e">من الجذور 🌱</button>'
        +'<div id="sqr_'+q.n+'" style="display:'+(show?'block':'none')+';margin-top:8px;font-size:13px;line-height:1.9;color:#5a4d36;background:#faf6ec;border:1px dashed #ddd0b3;border-radius:12px;padding:10px 12px">'+fm(q.roots).split("\n").join("<br>")+'</div></div>';
    }
    body+='</div>';
  });
  if(done===mcq.length && mcq.length){ body+='<button onclick="__sqRes()" style="width:100%;margin:6px 0 10px;padding:14px;border-radius:16px;border:none;background:#7a8f5a;color:#fff;font-size:16px;font-weight:700">خلصت — شوف النتيجة</button>' }
  body+='<button onclick="__sqReset()" style="width:100%;margin-top:6px;padding:12px;border-radius:14px;border:1px solid #e0d3b8;background:#fff;color:#a05a4a;font-size:14px">امسح إجاباتي وابدأ من الأول</button>';
  p.innerHTML=head(SET.lesson, done+' من '+tot)+body;
}
window.__sqOpen=function(){ PERM={}; mode=null; render() };
window.__sqClose=function(){ page().style.display="none"; mode=null };
window.__sqBack=function(){ mode=null; render() };
window.__sqRes=function(){ mode="res"; render() };
window.__sqPick=function(n,ix){
  S=st(); S.a=S.a||{}; if(S.a[n]!==undefined)return; S.a[n]=ix; sv(S); render();
};
window.__sqReset=function(){
  if(!confirm("تمسح إجاباتك في الواجب ده وتبدأ من الأول؟"))return;
  S=st(); delete S.a; delete S.e; sv(S); PERM={}; mode=null; render();
};
window.__sqEssay=function(n){
  var box=document.getElementById("sqe_"+n); if(!box)return;
  var t=(box.value||"").trim(); if(!t){alert("اكتب إجابتك الأول");return}
  S=st(); S.e=S.e||{}; S.e[n]={t:t}; sv(S); render();
};
window.__sqEssayEdit=function(n){ S=st(); if(S.e){delete S.e[n]; sv(S)} render() };
function ensure(){
  var qs=window.SQ_QUESTIONS||[];
  if(!qs.length)return;
  SET.questions=qs.slice().sort(function(a,b){return a.n-b.n});
  var q=window.SEED_QUIZ;
  if(!Array.isArray(q))return;
  var found=false; for(var i=0;i<q.length;i++){if(q[i]&&q[i].id===ID)found=true}
  if(!found)q.push(SET);
  if(window.__quizOpen && !window.__quizOpen.__sq){
    var orig=window.__quizOpen;
    var w=function(id){ if(id===ID){window.__sqOpen();return} return orig.apply(this,arguments) };
    w.__sq=true; window.__quizOpen=w;
  }
}
setInterval(ensure,700);
window.addEventListener("load",function(){setTimeout(ensure,900)});
})();
