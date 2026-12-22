/* statLaws1 — دروس الإحصاء بشكل ملف «مسلمات وقوانين الاحتمال» (كروت + أمثلة محلولة + جرّب بنفسك) */
(function(){
var SL={"9100041":{"t":"مسلمات وقوانين الاحتمال","cards":[{"h":"«أ و ب» (التقاطع)","say":"«و» أو «معًا»","name":"التقاطع","sym":"أ ∩ ب","mean":"هات المشترك بس","ex":"أ = {٢، ٤، ٦} و ب = {٢، ٣، ٥}","sol":"{٢}","law":"ل(أ ∩ ب) = ل(أ) + ل(ب) − ل(أ ∪ ب)"},{"h":"«أ أو ب» (الاتحاد)","say":"«أو» أو «على الأقل» أو «أو كليهما» أو «أي من الحدثين»","name":"الاتحاد","sym":"أ ∪ ب","mean":"هات الكل، والمتكرر مرة واحدة","ex":"أ = {٢، ٤، ٦} و ب = {٢، ٣، ٥}","sol":"{٢، ٣، ٤، ٥، ٦}","law":"ل(أ ∪ ب) = ل(أ) + ل(ب) − ل(أ ∩ ب)"},{"h":"«أ فقط» (الفرق)","say":"«أ فقط» أو «أ وعدم وقوع ب»","name":"الفرق","sym":"أ − ب","mean":"اللي في أ ومش في ب","ex":"أ = {٢، ٤، ٦} و ب = {٢، ٣، ٥}","sol":"{٤، ٦}","law":"ل(أ − ب) = ل(أ) − ل(أ ∩ ب) = ل(أ ∩ ب′)","extra":"لو قال «ب فقط»: ل(ب − أ) = ل(ب) − ل(أ ∩ ب) = ل(ب ∩ أ′)"},{"h":"«عدم أ» (المكمل)","say":"«عدم وقوع أ»","name":"المكمل","sym":"أ′","mean":"كل حاجة ما عدا أ (أ′ = ف − أ)","ex":"ف = {١، ٢، ٣، ٤، ٥، ٦} و ب = {٢، ٣، ٥}، هات ب′","sol":"{١، ٤، ٦}","law":"ل(أ′) = ١ − ل(أ)"},{"h":"«مش الاتنين مع بعض»","say":"«عدم وقوعهما معًا» أو «على الأكثر» أو «عدم أ أو عدم ب»","name":"","sym":"أ′ ∪ ب′ (= (أ ∩ ب)′)","mean":"كل حاجة ما عدا المشترك","law":"ل(أ′ ∪ ب′) = ١ − ل(أ ∩ ب)"},{"h":"«ولا واحد فيهم»","say":"«عدم وقوع أي منهما» أو «عدم أ وعدم ب» أو «عدم وقوع (أ أو ب)»","name":"","sym":"أ′ ∩ ب′ (= (أ ∪ ب)′)","mean":"اللي برّه الاتنين","law":"ل(أ′ ∩ ب′) = ١ − ل(أ ∪ ب)","extra":"ونفسها: ل(أ − ب)"},{"h":"«ب أو عدم أ»","say":"«وقوع ب أو عدم وقوع أ» أو «عدم وقوع أ فقط»","name":"في المذكرة: عدم وقوع حدث واحد فقط","sym":"أ′ ∪ ب","mean":"","law":"ل(أ′ ∪ ب) = ١ − ل(أ − ب)"},{"h":"«واحد بس منهم»","say":"«أحد الحدثين فقط» أو «دون الآخر»","name":"","sym":"(أ − ب) ∪ (ب − أ)","mean":"","law":"الاتحاد ناقص التقاطع = ل(أ ∪ ب) − ل(أ ∩ ب)"},{"h":"المؤكد والمستحيل","say":"","name":"","sym":"","mean":"","lines":["الحدث المؤكد: ل(ف) = ١","الحدث المستحيل: ل(∅) = صفر","ل(أ): احتمال وقوع الحدث أ"]},{"h":"«أ جوه ب» (أ ⊂ ب)","say":"","name":"","sym":"","mean":"","lines":["ل(أ ∩ ب) = ل(أ)","ل(أ ∪ ب) = ل(ب)","ل(أ − ب) = صفر","ل(ب − أ) = ل(ب) − ل(أ)"]},{"h":"«ب جوه أ» (ب ⊂ أ)","say":"","name":"","sym":"","mean":"","lines":["ل(أ ∩ ب) = ل(ب)","ل(أ ∪ ب) = ل(أ)","ل(أ − ب) = ل(أ) − ل(ب)","ل(ب − أ) = صفر"]},{"h":"«متنافيان» (مفيش مشترك)","say":"تعرفها منين: السؤال يقول «متنافيان» أو أ ∩ ب = ∅","name":"","sym":"","mean":"","lines":["ل(أ ∩ ب) = صفر","ل(أ ∪ ب) = ل(أ) + ل(ب)","ل(أ − ب) = ل(أ)","ل(ب − أ) = ل(ب)"]},{"h":"ملحوظتين صغيرين","say":"","name":"","sym":"","mean":"","lines":["لو ل(أ) = ل(أ′) يبقى كل واحد = ١/٢","ل(أ − ب)′ = ل(أ ∩ ب)"]}],"examples":[{"no":"مثال ٦","q":"احتمال الحدث المؤكد + احتمال الحدث المستحيل = ........","word":"","sol":"١ + صفر = ١"},{"no":"مثال ٧","q":"إذا كان احتمال وقوع الحدث أ هو ٣/٥، فإن احتمال عدم وقوعه ........","word":"عدم وقوع (المكمل)","sol":"١ − ٣/٥ = ٢/٥ = ٠٫٤"},{"no":"مثال ٨","q":"ل(أ) = ١/٤، ل(ب) = ٢/٣، ل(أ ∩ ب) = ١/٣، هات ل(أ ∪ ب)","word":"اتحاد (مربع ٢)","sol":"١/٤ + ٢/٣ − ١/٣ = ٧/١٢","warn":"أرقام السؤال فيها مشكلة: التقاطع ١/٣ أكبر من ل(أ) = ١/٤، وده ما ينفعش."},{"no":"مثال ٩","q":"ل(أ) = ٠٫٥٢، ل(ب) = ٠٫٥٦، ل(أ ∪ ب) = ٠٫٨٦، هات ل(أ ∩ ب)","word":"تقاطع","sol":"٠٫٥٢ + ٠٫٥٦ − ٠٫٨٦ = ٠٫٢٢"},{"no":"مثال ١٠","q":"ل(أ) = ٠٫٤، ل(أ ∩ ب) = ٠٫١، هات ل(أ − ب)","word":"فرق (أ فقط)","sol":"٠٫٤ − ٠٫١ = ٠٫٣"},{"no":"مثال ١١","q":"ل(أ ∩ ب) = ٠٫٦، ل(ب − أ) = ٠٫١، هات ل(ب)","word":"","sol":"ل(ب) = ٠٫٦ + ٠٫١ = ٠٫٧"},{"no":"مثال ١٢","q":"ل(أ) = ٠٫٦، ل(ب − أ) = ٠٫٣، هات ل(أ ∪ ب)","word":"","sol":"ل(أ) + ل(ب − أ) = ٠٫٦ + ٠٫٣ = ٠٫٩"},{"no":"مثال ١٩","q":"حجر نرد مرتين، ٥ في رمية و ٦ في الأخرى","word":"","sol":"كل النواتج ٦ × ٦ = ٣٦، والمطلوب (٥، ٦) و (٦، ٥)، يبقى ٢/٣٦ = ١/١٨"},{"no":"مثال ٢٠","q":"حرف من ١٠ حروف، احتمال إنه من كلمة «مبروك»","word":"","sol":"٥ حروف من ١٠ = ٥/١٠ = ١/٢"},{"no":"مثال ٢١","q":"٤٢ طالب نجح منهم ٣٥، احتمال الراسب","word":"","sol":"الراسبين ٤٢ − ٣٥ = ٧، يبقى ٧/٤٢ = ١/٦"},{"no":"مثال ٢٢","q":"قطعة نقود مرة، احتمال صورة أو كتابة","word":"","sol":"٢/٢ = ١"},{"no":"مثال ٢٣","q":"قطعة نقود مرتين، صورة واحدة على الأكثر","word":"","sol":"ف = {(ص،ص)، (ص،ك)، (ك،ص)، (ك،ك)}، نشيل (ص،ص) يبقى ٣/٤"},{"no":"مثال ٢٤","q":"ل(أ) = ٠٫٣، ل(ب) = ٠٫٥، ل(أ ∩ ب) = ٠٫١، هات ل(أ′ ∩ ب′)","word":"ولا واحد فيهم","sol":"أول خطوة: ل(أ ∪ ب) = ٠٫٣ + ٠٫٥ − ٠٫١ = ٠٫٧. تاني خطوة: ١ − ٠٫٧ = ٠٫٣"}],"tryit":[{"no":"مثال ١٣","q":"أ ∩ ب = ∅، ل(أ′) = ٠٫٧، ل(ب′) = ٠٫٤، هات ل(أ ∪ ب)","opts":["٠٫٨","٠٫٣","١","٠٫٩"],"ok":3},{"no":"مثال ١٤","q":"أ، ب متنافيان، ل(ب′) = ١/٤، ل((أ ∪ ب)′) = ٠٫٠٥، هات ل(أ)","opts":["٠٫٧٥","٠٫٧","٠٫٩٥","٠٫٢"],"ok":3},{"no":"مثال ١٥","q":"ف = {أ، ب، جـ} أحداث متنافية، ل(أ ∪ ب) = ٠٫٦، هات ل(جـ)","opts":["٠٫٢","٠٫٣","٠٫٤","٠٫٦"],"ok":2},{"no":"مثال ١٦","q":"أ ⊂ ب، ل(ب) = ١/٢، هات ل(أ ∪ ب)","opts":["١/٤","١/٢","٣/٤","صفر"],"ok":1},{"no":"مثال ١٧","q":"أ ⊂ ب، هات ل(أ − ب)","opts":["١","١/٢","١/٤","صفر"],"ok":3},{"no":"مثال ١٨","q":"ب ⊂ أ، ل(أ ∩ ب) = ٢/٥، ل(أ ∪ ب) = ٤/٥، هات ل(ب)","opts":["١/٥","٢/٥","٣/٥","٤/٥"],"ok":1}],"homework":["ص ١٤٦: ٢، ٣، ٤، ٥، ٦، ٧","ص ١٤٧: ١٦، ١٩، ٢٠","ص ١٤٨: ٢٢، ٢٤، ٢٥","ص ١٤٩: ٣٤","ص ١٥١: ٥٥","ص ١٥٤: السؤال الأول","ص ١٥٧: سؤال ١٠"]}};
var BYT={}; for(var k in SL){BYT[SL[k].t]=k;}
var AUD={"9100041":{src:"laws-11-read.mp3",len:"\u0661:\u0662\u0669"}};
var CSS="#sl1{direction:rtl;text-align:right;font-size:20px;line-height:1.9;color:#332b1f;margin:6px 0}#sl1 .slt{font-size:24px;font-weight:800;color:#1f1a12;margin:4px 0 14px}#sl1 .h2{font-size:24px;font-weight:800;color:#1f3b57;margin:30px 0 10px;padding-bottom:6px;border-bottom:2px solid #e6d3ad}#sl1 .cd{background:#fffdf7;border:1px solid #e8dcc0;border-radius:16px;padding:14px 16px;margin:0 0 16px}#sl1 .cdh{font-size:22px;font-weight:800;color:#8a5a12;margin-bottom:8px}#sl1 .cdsay{font-size:20px;color:#2f4a63;background:#eef4fb;border-radius:10px;padding:8px 10px;margin-bottom:8px}#sl1 .rw{font-size:20px;margin:3px 0}#sl1 .rw b{color:#5a4d36}#sl1 .law{font-size:20px;font-weight:800;color:#141110;background:#fdf3e3;border:1px solid #eadcbb;border-radius:10px;padding:9px 10px;margin-top:9px;text-align:center;unicode-bidi:isolate}#sl1 .ex{background:#fffdf7;border:1px solid #e8dcc0;border-radius:16px;padding:14px 16px;margin:0 0 16px}#sl1 .exn{font-size:22px;font-weight:800;color:#1f3b57;margin-bottom:6px}#sl1 .exq{font-size:20px;margin-bottom:6px}#sl1 .kw{font-size:20px;color:#8a5a12;font-weight:700;margin:4px 0}#sl1 .sol{font-size:20px;color:#2f2a22;background:#f2f7ee;border-radius:10px;padding:8px 10px;margin-top:6px}#sl1 .warn{font-size:20px;color:#b3261e;background:#fdeceb;border-radius:10px;padding:8px 10px;margin-top:8px}#sl1 .opt{font-size:20px;margin:2px 0}#sl1 .ok{color:#2e7d32;font-weight:800}";
function esc(s){return String(s==null?'':s);}
function build(id){
  var d=SL[id], h='<div id="sl1"><div class="slt">'+esc(d.t)+'</div>';
  var au=AUD[id];
  if(au){h+='<div class="lawaud" style="margin:4px 0 18px;padding:12px;border-radius:16px;background:#eef4fb;border:1px solid #c9dbee"><div style="font-size:20px;font-weight:800;color:#2c4a6b;margin-bottom:8px">\uD83C\uDFA7 \u0627\u0633\u0645\u0639 \u0627\u0644\u0642\u0648\u0627\u0646\u064A\u0646 \u00B7 '+au.len+'</div><audio controls preload="metadata" style="width:100%" src="'+au.src+'"></audio></div>';}
  for(var i=0;i<d.cards.length;i++){var c=d.cards[i];
    h+='<div class="cd"><div class="cdh">\uD83D\uDCE6 '+esc(c.h)+'</div>';
    if(c.say) h+='<div class="cdsay">'+esc(c.say)+'</div>';
    if(c.name) h+='<div class="rw"><b>\u0627\u0633\u0645\u0647\u0627: </b>'+esc(c.name)+'</div>';
    if(c.sym) h+='<div class="rw"><b>\u0631\u0645\u0632\u0647\u0627: </b>'+esc(c.sym)+'</div>';
    if(c.mean) h+='<div class="rw"><b>\u0645\u0639\u0646\u0627\u0647\u0627: </b>'+esc(c.mean)+'</div>';
    if(c.ex) h+='<div class="rw"><b>\u0645\u062B\u0627\u0644: </b>'+esc(c.ex)+'</div>';
    if(c.sol) h+='<div class="rw"><b>\u0627\u0644\u062D\u0644: </b>'+esc(c.sol)+'</div>';
    if(c.lines) for(var z=0;z<c.lines.length;z++){h+='<div class="rw">'+esc(c.lines[z])+'</div>';}
    if(c.law) h+='<div class="law">\u0642\u0627\u0646\u0648\u0646 \u0627\u0644\u0627\u062D\u062A\u0645\u0627\u0644: '+esc(c.law)+'</div>';
    if(c.extra) h+='<div class="rw" style="margin-top:8px">'+esc(c.extra)+'</div>';
    h+='</div>';}
  if(d.examples&&d.examples.length){
    h+='<div class="h2">\u0623\u0645\u062B\u0644\u0629 \u0645\u062D\u0644\u0648\u0644\u0629</div>';
    for(var j=0;j<d.examples.length;j++){var e=d.examples[j];
      h+='<div class="ex"><div class="exn">'+esc(e.no)+'</div><div class="exq">'+esc(e.q)+'</div>';
      if(e.word) h+='<div class="kw">\u0627\u0644\u0643\u0644\u0645\u0629: '+esc(e.word)+'</div>';
      h+='<div class="sol">\u0627\u0644\u062D\u0644: '+esc(e.sol)+'</div>';
      if(e.warn) h+='<div class="warn">\u062A\u0646\u0628\u064A\u0647: '+esc(e.warn)+'</div>';
      h+='</div>';}}
  if(d.tryit&&d.tryit.length){
    h+='<div class="h2">\u062C\u0631\u0651\u0628 \u0628\u0646\u0641\u0633\u0643</div>';
    for(var t=0;t<d.tryit.length;t++){var y=d.tryit[t];
      h+='<div class="ex"><div class="exn">'+esc(y.no)+'</div><div class="exq">'+esc(y.q)+'</div>';
      for(var o=0;o<y.opts.length;o++){
        var mark=(o===y.ok)?' <span class="ok">\u2713</span>':'';
        h+='<div class="opt">('+ '\u0623\u0628\u062C\u062F'[o] +') '+esc(y.opts[o])+mark+'</div>';}
      h+='</div>';}}
  if(d.homework&&d.homework.length){
    h+='<div class="h2">\u0627\u0644\u0648\u0627\u062C\u0628 \u0645\u0646 \u0627\u0644\u0643\u062A\u0627\u0628</div>';
    for(var w=0;w<d.homework.length;w++){h+='<div class="rw">'+esc(d.homework[w])+'</div>';}}
  return h+'</div>';
}
function apply(){
  try{
    var el=document.getElementById('nbList'); if(!el) return;
    var aw=el.querySelector('.audWrap'); if(aw) aw.style.display='none';
    if(el.querySelector('#sl1')) return;
    var mm=el.querySelector('.mm3')||el.querySelector('.mmwrap'); if(!mm) return;
    var head=String((mm.innerText||'').split('\n')[0]||'').replace(/\s+/g,' ').trim();
    var id=BYT[head]; if(!id) return;
    var st=document.createElement('style'); st.textContent=CSS;
    var box=document.createElement('div'); box.innerHTML=build(id);
    mm.parentNode.insertBefore(st,mm);
    mm.parentNode.replaceChild(box.firstChild,mm);
    var hide=['.rule','.imp'];
    for(var i=0;i<hide.length;i++){var e=el.querySelector(hide[i]); if(e) e.style.display='none';}
  }catch(e){}
}
setInterval(apply,800);
window.addEventListener('load',function(){setTimeout(apply,600)});
})();
