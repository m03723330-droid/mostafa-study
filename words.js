/* ==== خانة «كلمات جمعتها» (نطق + معنى الجملة مخفي + معنى كل كلمة لوحدها) ==== */
(function(){
  var KEY='st_words';
  var SEED=[
    {en:"about to die", ar:"على وشك إنه يموت، أو البطارية على وشك تخلص",
     w:{about:"على وشك (about to = على وشك)", to:"حرف بيربط: على وشك + الفعل", die:"يموت"}},
    {en:"I'll charge my phone", ar:"هشحن الموبايل",
     w:{"i'll":"هـ… (اختصار I will = هعمل)", charge:"أشحن", my:"ـي / بتاعي (ملكية)", phone:"الموبايل"}},
    {en:"and then come back, check if the water is clean or not", ar:"وبعدين أرجع أشوف المية نضيفة ولا لأ",
     w:{and:"و (ربط)", then:"بعدين", come:"أجي / أرجع", back:"رجوع (come back = يرجع)", check:"أشوف / أتأكد", if:"لو / إذا", the:"الـ (أداة تعريف)", water:"المية", is:"يبقى / يكون", clean:"نضيف", or:"ولا / أو", not:"مش / لأ"}},
    {en:"what's behind you.", ar:"إيه اللي وراك (خلفك)",
     w:{"what's":"إيه اللي (اختصار what is)", behind:"وراك / خلفك", you:"انت / ـك"}},
    {en:"You can do something useful instead.", ar:"انت تقدر تعمل حاجة مفيدة بدل كده",
     w:{you:"انت", can:"تقدر / ينفع", do:"تعمل", something:"حاجة", useful:"مفيد", instead:"بدل كده / بدلها"}},
    {en:"Why? Are you free?", ar:"ليه؟ انت فاضي؟",
     w:{why:"ليه", are:"فعل الكينونة (are you = انت تكون) — هنا: انت", you:"انت", free:"فاضي / متاح"}},
    {en:"at all no", ar:"مش جملة كاملة: أصلها من «not at all» يعني «خالص / ولا يهمك»، و no = لأ",
     w:{at:"في (مع at all = خالص)", all:"كل (at all = خالص / إطلاقًا)", no:"لأ"}},
    {en:"I am not available", ar:"أنا مش متاح",
     w:{i:"أنا", am:"فعل الكينونة مع I (أكون)", not:"مش", available:"متاح"}},
    {en:"No, you are not a sinner.", ar:"لأ، انت مش خاطي",
     w:{no:"لأ", you:"انت", are:"فعل الكينونة (you are = انت تكون)", not:"مش", a:"أداة نكرة (واحد / ـًا)", sinner:"خاطي / عاصي (بالمعنى الديني)"}},
    {en:"right behind you", ar:"وراك بالظبط / خلفك على طول",
     w:{right:"بالظبط / على طول (right behind = وراك بالظبط)", behind:"وراك / خلفك", you:"انت / ـك"}},
    {en:"I don't know why I'm happy today", ar:"مش عارف ليه أنا مبسوط النهاردة",
     w:{i:"أنا", "don't":"مش (اختصار do not)", know:"أعرف", why:"ليه", "i'm":"أنا (اختصار I am)", happy:"مبسوط", today:"النهاردة"}},
    {en:"Let's get back to our topic: what are you doing?", ar:"خلّينا نرجع لموضوعنا: انت بتعمل إيه؟",
     w:{"let's":"خلّينا / يلا (Let's = دعنا)", get:"نـ… (get back = نرجع)", back:"رجوع (get back to = نرجع لـ)", to:"لـ (حرف جر)", our:"بتاعنا / ـنا (ملكية)", topic:"الموضوع", what:"إيه", are:"فعل الكينونة (are you doing = بتعمل)", you:"انت", doing:"بتعمل (فعل مستمر)"}},
    {en:"Okay, whatever you think is best.", ar:"تمام، اللي انت شايفه أحسن",
     w:{okay:"تمام / ماشي", whatever:"اللي / أي حاجة (whatever = اللي)", you:"انت", think:"تفتكر / تشوف", is:"يكون / يبقى", best:"أحسن"}},
    {en:"That was what I thought it meant.", ar:"ده اللي أنا افتكرت إنه كان معناه",
     w:{that:"ده / دا", was:"كان", what:"اللي", i:"أنا", thought:"افتكرت", it:"هو / ـه (بيرجع على الكلمة أو الجملة)", meant:"كان معناه"}},
    {en:"You say I am sorry", ar:"معناها الحرفي: «انت بتقول أنا آسف» — وغالبًا المقصود «قول آسف» أو «انت قلت آسف»",
     w:{you:"انت", say:"بتقول / قول", i:"أنا", am:"فعل الكينونة (أكون)", sorry:"آسف"}}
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

  var SEEDV=4;
  var words=readWords();
  if(!words){
    words=SEED.map(function(w,i){return {en:w.en,ar:w.ar,w:w.w,at:Date.now()+i}});
    saveWords(words);
    try{localStorage.setItem(KEY+'_seedv',String(SEEDV))}catch(e){}
  }else{
    var changed=false;
    SEED.forEach(function(s){
      words.forEach(function(x){
        if(x&&x.en===s.en&&!x.w){x.w=s.w;changed=true}
      });
    });
    var sv=0;
    try{sv=parseInt(localStorage.getItem(KEY+'_seedv')||'0',10)||0}catch(e){}
    if(sv<SEEDV){
      SEED.forEach(function(s){
        var has=false;
        for(var k=0;k<words.length;k++){if(words[k]&&words[k].en===s.en){has=true;break}}
        if(!has){words.push({en:s.en,ar:s.ar,w:s.w,at:Date.now()});changed=true}
      });
      try{localStorage.setItem(KEY+'_seedv',String(SEEDV))}catch(e){}
    }
    if(changed)saveWords(words);
  }

  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  function key(w){return String(w||'').toLowerCase().replace(/^[^a-z0-9']+|[^a-z0-9']+$/g,'')}
  function toks(en){return String(en||'').split(/\s+/).filter(function(x){return x})}

  function style(){
    if(document.getElementById('wordsCss'))return;
    var st=document.createElement('style');
    st.id='wordsCss';
    st.textContent=[
      '#t-words{padding-bottom:96px}',
      '#t-words .wrow{display:flex;align-items:flex-start;gap:10px}',
      '#t-words .wen{flex:1;direction:ltr;text-align:right;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:19px;font-weight:700;line-height:1.9;color:var(--tx);word-break:break-word}',
      '#t-words .wt{cursor:pointer;border-radius:8px;padding:1px 3px;display:inline-block;transition:background .15s;border-bottom:1px dotted rgba(110,124,70,.55)}',
      '#t-words .wt:active{background:rgba(110,124,70,.16)}',
      '#t-words .wt.sel{background:rgba(110,124,70,.24);box-shadow:inset 0 0 0 1px rgba(110,124,70,.35)}',
      '#t-words .wspk{flex:0 0 auto;width:46px;height:46px;border-radius:50%;font-size:20px;line-height:1;padding:0;display:flex;align-items:center;justify-content:center}',
      '#t-words .wdel{flex:0 0 auto;width:34px;height:34px;border-radius:50%;font-size:15px;padding:0;display:flex;align-items:center;justify-content:center;background:transparent;border:1px solid var(--bd);color:var(--mut);margin-top:6px}',
      '#t-words .warbtn{width:100%;margin-top:10px;font-size:14px;padding:7px 10px}',
      '#t-words .war{direction:rtl;font-size:16.5px;line-height:1.9;margin-top:10px;padding-top:10px;border-top:1px dashed var(--bd);color:var(--c2);font-weight:600}',
      '#t-words .wcard.hid .war{display:none}',
      '#t-words .whint{margin-top:8px;font-size:13.5px;color:var(--mut)}',
      '#t-words .wcard{position:relative}',
      '#t-words .wpop{display:none;position:absolute;z-index:8;background:#fffdf7;border:1px solid rgba(110,124,70,.5);border-radius:14px;padding:9px 13px;box-shadow:0 8px 22px rgba(96,80,58,.22);max-width:calc(100% - 16px);font-size:15px;direction:rtl;text-align:right;line-height:1.7}',
      '#t-words .wpop.on{display:block}',
      '#t-words .wpop b{direction:ltr;display:inline-block;margin-left:8px;font-size:16px}',
      '#t-words .wpop .pm{color:var(--c2);font-weight:700}',
      '#t-words .wpop .pm.no{color:var(--mut);font-weight:600}',
      '#t-words .wpop .wadd{margin-top:7px;font-size:13px;padding:5px 12px;border-radius:10px}',
      '#t-words .wcount{font-size:13.5px;color:var(--mut);margin-top:4px}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function cardHtml(w,i){
    var t=toks(w.en).map(function(tk,k){
      return '<span class="wt" data-k="'+k+'" onclick="wordsTap('+i+','+k+',this)">'+esc(tk)+'</span>';
    }).join(' ');
    return '<div class="card wcard hid" data-i="'+i+'">'
      + '<div class="wrow">'
      +   '<div class="wen" dir="ltr">'+t+'</div>'
      +   '<button class="wspk" onclick="event.stopPropagation();wordsSay('+i+')" title="اسمع النطق">🔊</button>'
      +   '<button class="wdel" onclick="event.stopPropagation();wordsDel('+i+')" title="حذف">🗑</button>'
      + '</div>'
      + '<button class="warbtn ghost" onclick="wordsToggleAr('+i+')">👁 معنى الجملة</button>'
      + '<div class="war">'+esc(w.ar)+'</div>'
      + '<div class="whint">دوس على أي كلمة تشوف معناها لوحدها</div>'
      + '<div class="wpop"></div>'
      + '</div>';
  }

  function render(){
    var box=document.getElementById('wordsBox');
    if(!box)return;
    style();
    var list=words.map(cardHtml).join('');
    box.innerHTML=
      '<div class="card">'
      + '<h2>🗣 كلمات جمعتها</h2>'
      + '<div class="mut">اكتب الكلمة أو الجملة زي ما سمعتها، واسمع نطقها. دوس على أي كلمة تشوف معناها لوحدها، وزرار «معنى الجملة» بيوري الترجمة كاملة.</div>'
      + '<input id="wEn" dir="ltr" placeholder="الكلمة أو الجملة بالإنجليزي" style="text-align:left;margin-top:10px">'
      + '<input id="wAr" placeholder="المعنى بالعربي" style="margin-top:8px">'
      + '<button style="width:100%;margin-top:8px" onclick="wordsAdd()">＋ أضف كلمة</button>'
      + '<div class="wcount">عندك '+words.length+' كلمات</div>'
      + '</div>'
      + (words.length?list:'<div class="card"><div class="mut">مفيش كلمات لسه. اكتب أول كلمة فوق.</div></div>');
  }

  function cardOf(i){
    var cards=document.querySelectorAll('#t-words .wcard');
    for(var k=0;k<cards.length;k++){if(String(cards[k].getAttribute('data-i'))===String(i))return cards[k]}
    return null;
  }

  function clearSel(card){
    var s=card.querySelectorAll('.wt.sel');
    for(var k=0;k<s.length;k++)s[k].classList.remove('sel');
  }

  function hidePop(card){
    var p=card.querySelector('.wpop');
    if(!p)return;
    p.classList.remove('on');
    p.innerHTML='';
    p.removeAttribute('data-k');
    clearSel(card);
  }

  function tap(i,k,el){
    var card=cardOf(i); if(!card)return;
    var w=words[i]; if(!w)return;
    var pop=card.querySelector('.wpop'); if(!pop)return;
    if(pop.classList.contains('on') && pop.getAttribute('data-k')===String(k)){hidePop(card);return}
    var list=toks(w.en);
    var raw=list[k]||'';
    var kk=key(raw);
    var m=(w.w&&w.w[kk])||'';
    clearSel(card);
    el.classList.add('sel');
    pop.innerHTML='<b>'+esc(raw.replace(/[,.!?;:]+$/,''))+'</b>'
      + (m?'<span class="pm">'+esc(m)+'</span>'
          :'<span class="pm no">معناها مش متسجل</span> <button class="wadd" onclick="wordsAddMeaning('+i+',\''+kk.replace(/'/g,"\\'")+'\')">＋ سجّلها</button>');
    pop.setAttribute('data-k',String(k));
    pop.classList.add('on');
    var cr=card.getBoundingClientRect(), tr=el.getBoundingClientRect();
    var pw=pop.offsetWidth, ph=pop.offsetHeight;
    var left=tr.left-cr.left+(tr.width/2)-(pw/2);
    left=Math.max(8,Math.min(left,card.clientWidth-pw-8));
    var top=tr.bottom-cr.top+6;
    if(top+ph>card.clientHeight-4)top=tr.top-cr.top-ph-6;
    if(top<4)top=tr.bottom-cr.top+6;
    pop.style.left=left+'px';
    pop.style.top=top+'px';
  }

  function toggleAr(i){
    var card=cardOf(i); if(!card)return;
    card.classList.toggle('hid');
    var b=card.querySelector('.warbtn');
    if(b)b.textContent=card.classList.contains('hid')?'👁 معنى الجملة':'✕ إخفاء المعنى';
    hidePop(card);
  }

  function addMeaning(i,kk){
    var w=words[i]; if(!w)return;
    var v=prompt('معنى الكلمة «'+kk+'» في الجملة دي إيه؟');
    if(v==null)return;
    v=String(v).trim();
    if(!v)return;
    if(!w.w)w.w={};
    w.w[kk]=v;
    saveWords(words);
    render();
    try{toast('اتسجل ✔')}catch(x){}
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
  window.wordsToggleAr=toggleAr;
  window.wordsTap=tap;
  window.wordsAddMeaning=addMeaning;
  window.wordsSay=say;

  try{if('speechSynthesis' in window){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=function(){speechSynthesis.getVoices()}}}catch(e){}

  var _go=window.goTab;
  if(typeof _go==='function'){
    window.goTab=function(t){_go(t);if(t==='words')render()};
  }
  render();
})();
