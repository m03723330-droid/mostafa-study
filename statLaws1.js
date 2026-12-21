/* statLaws1 — درس «مسلمات وقوانين الاحتمال»: قانون واحد = مربع واحد + سؤال وجواب نص عادي.
   كل القوانين من ورق المستر (الدرس السابع). مفيش قانون زيادة. */
(function(){
var T="مسلمات وقوانين الاحتمال";

var LAWS=[
 {n:"الحدث المؤكد",f:"ل(ف) = ١",s:"لام ف يساوي واحد",
  m:"الحدث اللي لازم يحصل احتماله واحد صحيح.",
  k:"«لازم» «أكيد» «مؤكد»، أو لما الحالات المطلوبة تبقى فضاء العينة كله."},

 {n:"الحدث المستحيل",f:"ل(Ø) = ٠",s:"لام فاي يساوي صفر (فاي = رمز الحدث المستحيل)",
  m:"الحدث اللي مفيش فيه ولا ناتج احتماله صفر.",
  k:"«مستحيل» «مينفعش يحصل»، أو لما عدد الحالات المطلوبة يطلع صفر."},

 {n:"قانون الاتحاد",f:"ل(أ ∪ ب) = ل(أ) + ل(ب) − ل(أ ∩ ب)",s:"لام أ اتحاد ب = لام أ زائد لام ب ناقص لام أ تقاطع ب",
  m:"احتمال أ أو ب: تجمع الاتنين وتشيل الجزء المشترك اللي اتحسب مرتين.",
  k:"«أو» «أحدهما على الأقل» «أي من الحدثين»."},

 {n:"قانون التقاطع",f:"ل(أ ∩ ب) = ل(أ) + ل(ب) − ل(أ ∪ ب)",s:"لام أ تقاطع ب = لام أ زائد لام ب ناقص لام أ اتحاد ب",
  m:"نفس قانون الاتحاد بالعكس: بتجيب المشترك لما يكون الاتحاد معاك.",
  k:"«معًا» «في نفس الوقت» «كلاهما»."},

 {n:"قانون المكمل",f:"ل(أ') = ١ − ل(أ)",s:"لام أ شرطة = واحد ناقص لام أ (ونفس القانون للحدث ب)",
  m:"احتمال إن الحدث مايحصلش = واحد ناقص احتمال إنه يحصل.",
  k:"«عدم وقوع أ» «لا يحدث» «ليس»."},

 {n:"قانون الفرق",f:"ل(أ − ب) = ل(أ) − ل(أ ∩ ب)",s:"لام أ ناقص ب = لام أ ناقص لام أ تقاطع ب",
  m:"اللي في أ ومش في ب: تاخد أ كله وتشيل منه الجزء المشترك.",
  k:"«فقط» «أ وليس ب» «أ من غير ب»."},

 {n:"نفي الاتحاد — دي مورجان",f:"ل((أ ∪ ب)') = ١ − ل(أ ∪ ب)",s:"لام أ شرطة تقاطع ب شرطة = واحد ناقص لام أ اتحاد ب",
  m:"نفي الاتحاد = تقاطع المكملين، واحتماله واحد ناقص احتمال الاتحاد.",
  k:"«ولا أ ولا ب» «الاتنين مش هيحصلوا»."},

 {n:"نفي التقاطع — دي مورجان",f:"ل((أ ∩ ب)') = ١ − ل(أ ∩ ب)",s:"لام أ شرطة اتحاد ب شرطة = واحد ناقص لام أ تقاطع ب",
  m:"نفي التقاطع = اتحاد المكملين، واحتماله واحد ناقص احتمال التقاطع.",
  k:"«مش هيحصلوا مع بعض» «على الأقل واحد منهم مايحصلش»."},

 {n:"ب من غير أ",f:"ل(أ' ∩ ب) = ل(ب) − ل(أ ∩ ب)",s:"لام أ شرطة تقاطع ب = لام ب ناقص لام أ تقاطع ب",
  m:"الجزء اللي في ب ولوحده = ب ناقص الجزء المشترك مع أ.",
  k:"«ب بس» «ب ومايحصلش أ»."}
];

var QA=[
 {q:"إذا كان ل(أ) = ٠٫٦، فما هو ل(أ')؟",
  a:"ل(أ') = ١ − ٠٫٦ = ٠٫٤، يعني ٤٠٪."},
 {q:"إذا كان ل(أ') = ٠٫٤، فما هو ل(أ)؟",
  a:"ل(أ) = ١ − ٠٫٤ = ٠٫٦."},
 {q:"إذا كان ل(أ) = ٠٫٣، ل(ب) = ٠٫٨، ل(أ ∩ ب) = ٠٫٢، احسب ل(أ ∪ ب).",
  a:"ل(أ ∪ ب) = ٠٫٣ + ٠٫٨ − ٠٫٢ = ٠٫٩."},
 {q:"إذا كان ل(أ) = ٠٫٥٢، ل(ب) = ٠٫٥٦، ل(أ ∪ ب) = ٠٫٨٦، احسب ل(أ ∩ ب).",
  a:"ل(أ ∩ ب) = ٠٫٥٢ + ٠٫٥٦ − ٠٫٨٦ = ٠٫٢٢."},
 {q:"ل(أ) = ٠٫٣، ل(ب) = ٠٫٨، ل(أ ∩ ب) = ٠٫٢. احسب ل(أ − ب) ول(ب − أ).",
  a:"ل(أ − ب) = ٠٫٣ − ٠٫٢ = ٠٫١، ول(ب − أ) = ٠٫٨ − ٠٫٢ = ٠٫٦."},
 {q:"بنفس المعطيات: احسب ل(أ' ∩ ب).",
  a:"ل(أ' ∩ ب) = ل(ب) − ل(أ ∩ ب) = ٠٫٨ − ٠٫٢ = ٠٫٦."},
 {q:"ل(أ) = ٠٫٣، ل(ب) = ٠٫٥، ل(أ ∩ ب) = ٠٫١. احسب احتمال «ولا أ ولا ب».",
  a:"ل(أ ∪ ب) = ٠٫٣ + ٠٫٥ − ٠٫١ = ٠٫٧، و«ولا أ ولا ب» = ل(أ' ∩ ب') = ١ − ٠٫٧ = ٠٫٣."},
 {q:"بنفس المعطيات: احسب ل(أ' ∪ ب').",
  a:"ل(أ' ∪ ب') = ١ − ل(أ ∩ ب) = ١ − ٠٫١ = ٠٫٩."},
 {q:"ل(أ) = ٠٫٧، ل(أ ∩ ب) = ٠٫٢. احسب ل(أ ∩ ب').",
  a:"ل(أ ∩ ب') = ل(أ) − ل(أ ∩ ب) = ٠٫٧ − ٠٫٢ = ٠٫٥، وده نفس ل(أ − ب)."},
 {q:"أُلقيت قطعة نقود منتظمة مرة واحدة، ما احتمال ظهور صورة أو كتابة؟",
  a:"الحدث ده فضاء العينة كله، يعني حدث مؤكد، ل(ف) = ١."}
];

var CSS="#sl1{direction:rtl;text-align:right;font-size:20px;line-height:1.95;color:#3b3226;margin:8px 0 6px}"+
"#sl1 .lawaud{margin:4px 0 18px;padding:12px;border-radius:16px;background:#eef4fb;border:1px solid #c9dbee}"+
"#sl1 .lawaudh{font-size:20px;font-weight:800;color:#2c4a6b;margin-bottom:8px}"+
"#sl1 .slt{font-size:24px;font-weight:800;color:#1f1a12;margin:6px 0 14px;line-height:1.7}"+
"#sl1 .slh{font-size:24px;font-weight:800;color:#1f3b57;margin:26px 0 8px;padding-bottom:6px;border-bottom:2px solid #e6d3ad}"+
"#sl1 .slh:first-child{margin-top:10px}"+
"#sl1 .lw{background:#fffdf7;border:1px solid #e8dcc0;border-right:6px solid #c8963e;border-radius:14px;padding:14px 16px;margin:16px 0}"+
"#sl1 .lwn{font-size:22px;font-weight:800;color:#8a5a12;margin-bottom:4px}"+
"#sl1 .lwf{font-size:22px;font-weight:800;text-align:center;direction:rtl;unicode-bidi:isolate;background:#fdf3e3;border:1px solid #eadcbb;border-radius:10px;padding:10px 8px;margin:8px 0;color:#141110;line-height:1.8;letter-spacing:.2px}"+
"#sl1 .lws{font-size:20px;color:#6b5a33;margin:2px 0 8px}"+
"#sl1 .lwm,#sl1 .lwk{font-size:20px}"+
"#sl1 .lwk{color:#5a4d36}"+
"#sl1 .qa{margin:0 0 20px}"+
"#sl1 .qs{font-size:20px;font-weight:700;color:#1f3b57;line-height:1.9}"+
"#sl1 .as{font-size:20px;color:#2f2a22;line-height:1.9;margin-top:2px}";

function build(){
  var h='<div id="sl1"><div class="slt">'+T+'</div>'+
   '<div class="lawaud"><div class="lawaudh">🎧 اسمع القوانين · ٦:٢٣</div>'+
   '<audio controls preload="metadata" style="width:100%" src="laws-11-8817fa8b.mp3"></audio></div>'+
   '<div class="slh">القوانين</div>';
  for(var i=0;i<LAWS.length;i++){var L=LAWS[i];
    h+='<div class="lw"><div class="lwn">'+L.n+'</div><div class="lwf">'+L.f+'</div>'+
       '<div class="lws">تقراها: '+L.s+'</div>'+
       '<div class="lwm">معناه: '+L.m+'</div><div class="lwk">تعرفه من: '+L.k+'</div></div>';}
  h+='<div class="slh">أسئلة وأجوبة</div>';
  for(var j=0;j<QA.length;j++){var Q=QA[j];
    h+='<div class="qa"><div class="qs">س: '+Q.q+'</div><div class="as">ج: '+Q.a+'</div></div>';}
  return h+'</div>';
}

function apply(){
  try{
    var el=document.getElementById('nbList'); if(!el) return;
    if(el.querySelector('#sl1')) return;
    var mm=el.querySelector('.mm3')||el.querySelector('.mmwrap'); if(!mm) return;
    var head=String((mm.innerText||'').split('\n')[0]||'').replace(/\s+/g,' ').trim();
    if(head!==T) return;
    var st=document.createElement('style'); st.textContent=CSS;
    var box=document.createElement('div'); box.innerHTML=build();
    var wrap=box.firstChild;
    mm.parentNode.insertBefore(st,mm);
    mm.parentNode.replaceChild(wrap,mm);
    var hide=['.rule','.imp'];
    for(var i=0;i<hide.length;i++){var e=el.querySelector(hide[i]); if(e) e.style.display='none';}
  }catch(e){}
}
setInterval(apply,800);
window.addEventListener('load',function(){setTimeout(apply,600)});
})();
