window.SEED_QUIZ=(window.SEED_QUIZ||[]).concat([{"id":"hist10","subject":"تاريخ","lesson":"الدرس العاشر: الحركة الوطنية (الجزء الأول)","questions":[{"n":1,"q":"إيه أول سبب خلّى البلد تبقى رايحة في داهية؟","options":["الجيش كان صغير","الزراعة وقفت","الحكم المطلق المستبد","مفيش مدارس"]},{"n":2,"q":"المراقبة الثنائية كانت بتعمل إيه؟","options":["بتدير الجيش","بتعين الخديوي","بتحصّل الضرايب لوحدها","بتحضر جلسات مجلس الوزراء والحكومة تنفذ اللي بتقوله"]},{"n":3,"q":"قانون التصفية خلّى أكتر من نص إيرادات الخزانة تروح فين؟","options":["للجيش","للديون","للسكة الحديد","للخديوي"]},{"n":4,"q":"قانون التصفية فضل نظام مصر المالي لحد سنة كام؟","options":["١٨٧٩","١٨٨١","١٩٠٤","١٨٨٢"]},{"n":5,"q":"مين أول ناس حملوا لواء المعارضة؟","options":["العسكريين","المدنيين: الأعيان والمثقفين","الأجانب","رجال الدين"]},{"n":6,"q":"قانون المقابلة كان بيدي ميزة إيه؟","options":["إعفاء من التجنيد","تخفيض الجمارك","مجانية المواصلات","دفع نص الضريبة والأرض تبقى ملكية تامة"]},{"n":7,"q":"المثقفين كانوا عايزين إيه؟","options":["سلطة أقوى للخديوي","إلغاء الجيش","حياة نيابية والسلطة والسيادة في إيد الشعب","خروج الأجانب بس"]},{"n":8,"q":"شعار الحركة الوطنية كان إيه؟","options":["مصر للمصريين","مصر أولاً","الدستور فوق الجميع","الحرية أو الموت"]},{"n":9,"q":"مين رئيس الوزراء اللي وصفوه بأنه كارف للشعب وبيعارض النيابية؟","options":["شريف باشا","رياض باشا","البارودي","عرابي"]},{"n":10,"q":"رياض كان بيعمل إيه مع الصحف؟","options":["ساب حرية الكتابة","منع الصحف الأجنبية بس","كان بيقفل أي صحيفة تنتقد الحكومة","كان بيدعمها بالفلوس"]},{"n":11,"q":"المثقفين طلبوا تنفيذ سياسة مين؟","options":["شريف باشا","رياض باشا","توفيق","إسماعيل"]},{"n":12,"q":"جمعية حلوان اسمها التاني إيه؟","options":["حزب الأمة","مصر الفتاة","الوفد","الحزب الوطني"]},{"n":13,"q":"جمعية حلوان كانت سرية ولا علنية؟","options":["علنية","سرية","الاتنين","مفيش الكلام ده"]},{"n":14,"q":"أول بيان سياسي لجمعية حلوان كان سنة كام؟","options":["١٨٨١","١٨٨٢","١٨٧٩","١٩٠٤"]},{"n":15,"q":"أخطر بيان لجمعية حلوان كان امتى؟","options":["منتصف ١٨٨١","أول ١٨٧٩","١٨٨٢","١٩٠٤"]},{"n":16,"q":"المراقبة الوطنية اللي طلبتها جمعية حلوان كان فيها كام أجنبي؟","options":["واحد","خمسة","صفر","تلاتة"]},{"n":17,"q":"توحيد الديون كان بفايدة كام؟","options":["٧٪","٤٪","٥٪","٦٪"]},{"n":18,"q":"لو جالك سؤال: إيه المطلب اللي ممكن تضيفه لمطالب جمعية حلوان؟","options":["زيادة الجيش","إلغاء السكة الحديد","تخفيض الدين","مد امتيازات الأجانب"]},{"n":19,"q":"جمعية مصر الفتاة كانت فين، وكانت سرية ولا علنية؟","options":["القاهرة وسرية","الإسكندرية وعلنية","طنطا وعلنية","بورسعيد وسرية"]},{"n":20,"q":"ليه الثورة اللي قادها عسكريين طابعها شعبي ومدني؟","options":["لأن الشعب هو اللي قادها","لأن الخديوي طلب كده","لأن العسكريين جزء لا يتجزأ من الشعب وبيطالبوا بمطالب الشعب","لأن الأجانب سابوها"]}]}]);
window.QUIZ_TOPIC="mostafa-quiz-c947d51b5f5aa141";
(function(){
var LET=["أ","ب","ج","د"];
function st(){try{return JSON.parse(localStorage.getItem("st_quiz")||"{}")}catch(e){return {}}}
function sv(o){try{localStorage.setItem("st_quiz",JSON.stringify(o))}catch(e){}}
var S=st();
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var open=null;
function page(){
  var p=document.getElementById("quizPage");
  if(!p){p=document.createElement("div");p.id="quizPage";
    p.style.cssText="position:fixed;inset:0;z-index:60;background:#f7f3ea;overflow:auto;direction:rtl;text-align:right;padding:14px 12px 90px;display:none";
    document.body.appendChild(p);}
  return p;
}
function head(t,sub){
  return '<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">'
   +'<button onclick="__quizClose()" style="border:1px solid #ded2b8;background:#fff;border-radius:12px;padding:8px 12px;font-size:14px">رجوع</button>'
   +'<div style="flex:1"><div style="font-weight:800;font-size:17px;color:#4b3f2a">'+esc(t)+'</div>'
   +(sub?'<div style="font-size:13px;color:#8a7b5e;margin-top:2px">'+esc(sub)+'</div>':'')+'</div></div>';
}
function render(){
  var p=page(); p.style.display="block";
  var sets=window.SEED_QUIZ||[];
  if(open){return renderSet(p,sets)}
  var h=head("الأسئلة","اختار مجموعة وابدأ");
  var body='';
  if(!sets.length) body='<div style="color:#8a7b5e">مفيش أسئلة لسه.</div>';
  sets.forEach(function(s){
    var a=(S[s.id]&&S[s.id].a)||{}; var done=Object.keys(a).length; var tot=s.questions.length;
    var sent=S[s.id]&&S[s.id].sent;
    body+='<div onclick="__quizOpen(\''+s.id+'\')" style="background:#fff;border:1px solid #ded2b8;border-radius:16px;padding:14px;margin-bottom:10px">'
      +'<div style="font-weight:700;font-size:15px;color:#4b3f2a">'+esc(s.lesson)+'</div>'
      +'<div style="font-size:13px;color:#8a7b5e;margin-top:6px">'+esc(s.subject)+' · '+done+' من '+tot+(sent?' · اتبعتت ✓':'')+'</div></div>';
  });
  p.innerHTML=h+body;
}
function renderSet(p,sets){
  var s=null; for(var i=0;i<sets.length;i++){if(sets[i].id===open)s=sets[i]}
  if(!s){open=null;return render()}
  var a=(S[s.id]&&S[s.id].a)||{};
  var tot=s.questions.length, done=Object.keys(a).length;
  var h=head(s.lesson, done+' من '+tot);
  var body='';
  s.questions.forEach(function(q){
    var sel=a[q.n];
    body+='<div style="background:#fff;border:1px solid #ded2b8;border-radius:16px;padding:14px;margin-bottom:10px">'
      +'<div style="font-weight:700;font-size:15px;color:#4b3f2a;margin-bottom:10px">'+q.n+'. '+esc(q.q)+'</div>';
    q.options.forEach(function(o,ix){
      var on=(sel===ix);
      body+='<div onclick="__quizPick(\''+s.id+'\','+q.n+','+ix+')" style="cursor:pointer;border:1.5px solid '+(on?'#7a8f5a':'#e3dcc9')+';background:'+(on?'#eef3e4':'#fdfbf5')+';border-radius:12px;padding:10px 12px;margin-bottom:8px;font-size:14px;color:#3f3626;display:flex;gap:8px;align-items:flex-start">'
        +'<span style="flex:0 0 22px;height:22px;border-radius:6px;border:1.5px solid '+(on?'#7a8f5a':'#cfc6ae')+';background:'+(on?'#7a8f5a':'#fff')+';color:#fff;font-size:13px;line-height:19px;text-align:center">'+(on?'✓':'')+'</span>'
        +'<span style="flex:1">'+esc(o)+'</span></div>';
    });
    body+='</div>';
  });
  var sent=S[s.id]&&S[s.id].sent;
  body+='<button onclick="__quizSend(\''+s.id+'\')" style="width:100%;margin-top:6px;padding:14px;border-radius:16px;border:none;background:'+(sent?'#9caf7e':'#7a8f5a')+';color:#fff;font-size:16px;font-weight:700">'+(sent?'اتبعتت ✓ — ابعث تاني':'خلصت — ابعث الإجابات')+'</button>';
  body+='<button onclick="__quizDel(\''+s.id+'\')" style="width:100%;margin-top:10px;padding:12px;border-radius:14px;border:1px solid #e0d3b8;background:#fff;color:#a05a4a;font-size:14px">امسح المجموعة دي</button>';
  p.innerHTML=h+body;
}
window.__quizOpen=function(id){open=id;render()};
window.__quizClose=function(){var p=page(); if(open){open=null;return render()} p.style.display="none"};
window.__quizPick=function(id,n,ix){
  S=st(); if(!S[id])S[id]={a:{}}; if(!S[id].a)S[id].a={};
  S[id].a[n]=ix; S[id].sent=0; sv(S); render();
};
window.__quizSend=function(id){
  S=st(); var sets=window.SEED_QUIZ||[]; var s=null;
  for(var i=0;i<sets.length;i++){if(sets[i].id===id)s=sets[i]}
  if(!s)return;
  var a=(S[id]&&S[id].a)||{};
  var payload={set:id,subject:s.subject,lesson:s.lesson,ts:new Date().toISOString(),answers:[]};
  s.questions.forEach(function(q){ var v=a[q.n]; payload.answers.push({n:q.n,letter:(v===undefined?'-':LET[v])}) });
  fetch("https://ntfy.sh/",{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({topic:window.QUIZ_TOPIC,title:"إجابات "+s.lesson,priority:4,message:JSON.stringify(payload)})})
  .then(function(r){ S=st(); S[id]=S[id]||{}; S[id].sent=r.ok?1:0; sv(S); render(); if(!r.ok)alert("مش عارف أبعت، جرب تاني") })
  .catch(function(){ S=st(); S[id]=S[id]||{}; S[id].sent=0; sv(S); render(); alert("مش عارف أبعت، جرب تاني") });
};
window.__quizDel=function(id){
  if(!confirm("تمسح مجموعة الأسئلة دي؟"))return;
  S=st(); delete S[id]; sv(S);
  window.SEED_QUIZ=(window.SEED_QUIZ||[]).filter(function(x){return x.id!==id});
  open=null; render();
};
function mount(){
  var nav=document.getElementById("nav"); if(!nav)return;
  if(document.getElementById("quizTab"))return;
  var b=document.createElement("div");
  b.id="quizTab"; b.className=(nav.firstElementChild?nav.firstElementChild.className:"");
  b.innerHTML='<div style="font-size:20px">📝</div><div>الأسئلة</div>';
  b.style.cursor="pointer";
  b.onclick=function(){open=null;render()};
  nav.appendChild(b);
}
setInterval(mount,1200);
window.addEventListener("load",function(){setTimeout(mount,800)});
})();
