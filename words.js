/* ==== خانة «كلمات جمعتها» (نطق + ترجمة مخفية) ==== */
(function(){
  var KEY='st_words';
  var SEED=[
    {en:"about to die", ar:"على وشك إنه يموت، أو البطارية على وشك تخلص"},
    {en:"I'll charge my phone", ar:"هشحن الموبايل"},
    {en:"and then come back, check if the water is clean or not", ar:"وبعدين أرجع أشوف المية نضيفة ولا لأ"}
  ];

  function readWords(){
    try{
      var raw=localStorage.getItem(KEY);
      if(raw==null)return null;
      var a=JSON.parse(raw);
      return Array.isArray(a)?a:[];
    }catch(e){return null}
  }
  function saveWords(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
  var words=readWords();
  if(!words){
    words=SEED.map(function(w,i){return {en:w.en,ar:w.ar,at:Date.now()+i}});
    saveWords(words);
  }

  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}

  function style(){
    if(document.getElementById('wordsCss'))return;
    var st=document.createElement('style');
    st.id='wordsCss';
    st.textContent=[
      '#t-words{padding-bottom:96px}',
      '#t-words .wrow{display:flex;align-items:center;gap:10px}',
      '#t-words .wen{flex:1;direction:ltr;text-align:right;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:19px;font-weight:700;line-height:1.5;color:var(--tx);cursor:pointer;word-break:break-word}',
      '#t-words .wen:active{opacity:.6}',
      '#t-words .wspk{flex:0 0 auto;width:46px;height:46px;border-radius:50%;font-size:20px;line-height:1;padding:0;display:flex;align-items:center;justify-content:center}',
      '#t-words .war{direction:rtl;font-size:16.5px;line-height:1.9;margin-top:10px;padding-top:10px;border-top:1px dashed var(--bd);color:var(--c2);font-weight:600}',
      '#t-words .wcard.hid .war{display:none}',
      '#t-words .whint{margin-top:8px;font-size:13.5px;color:var(--mut)}',
      '#t-words .wcard.hid .whint{display:block}',
      '#t-words .wcard:not(.hid) .whint{display:none}',
      '#t-words .wdel{flex:0 0 auto;width:34px;height:34px;border-radius:50%;font-size:15px;padding:0;display:flex;align-items:center;justify-content:center;background:transparent;border:1px solid var(--bd);color:var(--mut)}',
      '#t-words .wcount{font-size:13.5px;color:var(--mut);margin-top:4px}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function render(){
    var box=document.getElementById('wordsBox');
    if(!box)return;
    style();
    var list=words.map(function(w,i){
      return '<div class="card wcard hid" data-i="'+i+'">'
        + '<div class="wrow">'
        +   '<div class="wen" onclick="wordsToggle('+i+')">'+esc(w.en)+'</div>'
        +   '<button class="wspk" onclick="event.stopPropagation();wordsSay('+i+')" title="اسمع النطق">🔊</button>'
        +   '<button class="wdel" onclick="event.stopPropagation();wordsDel('+i+')" title="حذف">🗑</button>'
        + '</div>'
        + '<div class="war">'+esc(w.ar)+'</div>'
        + '<div class="whint">دوس على الكلمة تشوف معناها</div>'
        + '</div>';
    }).join('');

    box.innerHTML=
      '<div class="card">'
      + '<h2>🗣 كلمات جمعتها</h2>'
      + '<div class="mut">اكتب الكلمة أو الجملة زي ما سمعتها، واسمع نطقها، والمعنى مستخبي لحد ما تدوس على الكلمة.</div>'
      + '<input id="wEn" dir="ltr" placeholder="الكلمة أو الجملة بالإنجليزي" style="text-align:left;margin-top:10px">'
      + '<input id="wAr" placeholder="المعنى بالعربي" style="margin-top:8px">'
      + '<button style="width:100%;margin-top:8px" onclick="wordsAdd()">＋ أضف كلمة</button>'
      + '<div class="wcount">عندك '+words.length+' كلمات</div>'
      + '</div>'
      + (words.length?list:'<div class="card"><div class="mut">مفيش كلمات لسه. اكتب أول كلمة فوق.</div></div>');
  }

  function add(){
    var en=document.getElementById('wEn'), ar=document.getElementById('wAr');
    if(!en||!ar)return;
    var e=String(en.value||'').trim(), a=String(ar.value||'').trim();
    if(!e){try{toast('اكتب الكلمة الأول')}catch(x){}en.focus();return}
    words.push({en:e,ar:a,at:Date.now()});
    saveWords(words);
    en.value='';ar.value='';
    render();
    try{toast('اتحفظت ✔')}catch(x){}
    en.focus();
  }

  function del(i){
    var w=words[i]; if(!w)return;
    try{if(!confirm('تحذف «'+w.en+'»؟'))return}catch(x){}
    words.splice(i,1);
    saveWords(words);
    render();
    try{toast('اتشالت')}catch(x){}
  }

  function toggle(i){
    var cards=document.querySelectorAll('#t-words .wcard');
    for(var k=0;k<cards.length;k++){
      if(String(cards[k].getAttribute('data-i'))===String(i))cards[k].classList.toggle('hid');
    }
  }

  function say(i){
    var w=words[i]; if(!w)return;
    sayEn(w.en);
  }

  function sayEn(text){
    try{
      if(!('speechSynthesis' in window)){try{toast('المتصفح ده مش بيدعم النطق')}catch(x){}return}
      speechSynthesis.cancel();
      var u=new SpeechSynthesisUtterance(String(text));
      u.lang='en-US';
      u.rate=0.9;
      var vs=speechSynthesis.getVoices()||[];
      var v=null;
      for(var k=0;k<vs.length;k++){if(/^en[-_]US/i.test(vs[k].lang)){v=vs[k];break}}
      if(!v){for(var j=0;j<vs.length;j++){if(/^en/i.test(vs[j].lang)){v=vs[j];break}}}
      if(v)u.voice=v;
      speechSynthesis.speak(u);
    }catch(e){}
  }

  window.wordsRender=render;
  window.wordsAdd=add;
  window.wordsDel=del;
  window.wordsToggle=toggle;
  window.wordsSay=say;

  try{if('speechSynthesis' in window){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=function(){speechSynthesis.getVoices()}}}catch(e){}

  var _go=window.goTab;
  if(typeof _go==='function'){
    window.goTab=function(t){_go(t);if(t==='words')render()};
  }
  render();
})();
