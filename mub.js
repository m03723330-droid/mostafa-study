/* المبتدأ — درس واحد بسيط: جملتين، مثال، سؤال واحد بإجابة مشروحة في سطر. */
(function(){
var SEED='ar-L1-nahw';
var CSS=['.mb{margin:6px 0 10px;padding:2px 2px 6px}',
'.mb .mbt{font-size:22px;font-weight:800;color:var(--c2,#5c6b45);margin:4px 0 14px}',
'.mb .mbp{font-size:17px;line-height:2;color:var(--tx,#3b352c);background:#fffdf8;border:1.5px solid #e6dcc8;border-radius:16px;padding:15px 16px;margin-bottom:12px}',
'.mb .mbe{font-size:17px;line-height:2;background:#f2f6ec;border:1.5px solid #cfdcbe;border-radius:16px;padding:15px 16px;margin-bottom:16px}',
'.mb .mbe b{color:#4f6136}',
'.mb .mbq{font-size:17px;line-height:1.95;margin:18px 0 10px;font-weight:700}',
'.mb .mbo{display:block;width:100%;text-align:right;background:#fbf7ef;border:1.5px solid #e6dcc8;border-radius:14px;padding:13px 15px;margin-bottom:9px;font-size:16.5px;font-family:inherit;color:var(--tx,#3b352c);cursor:pointer}',
'.mb .mbo.ok{background:#e8f0dd;border-color:#8aa86a}',
'.mb .mbo.no{background:#f8e3e0;border-color:#c98a80}',
'.mb .mba{display:none;font-size:16px;line-height:1.95;background:#f2f6ec;border-radius:12px;padding:12px 14px;margin-top:6px;color:#4f6136}',
'.mb .mba.on{display:block}'].join('\n');
function css(){if(document.getElementById('mbcss'))return;var s=document.createElement('style');s.id='mbcss';s.textContent=CSS;document.head.appendChild(s)}
function cur(){try{if(typeof nbOpen==='undefined'||!nbOpen)return null;return nb.filter(function(x){return x.id===nbOpen})[0]||null}catch(e){return null}}
function build(){
  var e=cur();if(!e||e.seed!==SEED)return;
  var el=document.getElementById('nbList');if(!el||document.getElementById('mbb'))return;
  el.innerHTML='';
  var d=document.createElement('div');d.className='mb';d.id='mbb';
  d.innerHTML='<div class="mbt">المبتدأ</div>'
   +'<div class="mbp">المبتدأ هو الكلمة اللي إحنا بنتكلم عنها، وبييجي في أول الجملة. وبيبقى مرفوع دايمًا.</div>'
   +'<div class="mbe">مثال: <b>العلمُ</b> نورٌ — إحنا بنتكلم عن العلم، يبقى «العلمُ» هو المبتدأ.</div>'
   +'<div class="mbq">سؤال: في «الطالبُ مجتهدٌ» — إيه المبتدأ؟</div>'
   +'<button class="mbo" data-o="1">الطالبُ</button>'
   +'<button class="mbo" data-o="2">مجتهدٌ</button>'
   +'<button class="mbo" data-o="3">مفيش مبتدأ</button>'
   +'<div class="mba">صح: الطالبُ. لأنه هو اللي بنتكلم عنه، ومجتهدٌ خبر بيقول عنه إيه.</div>';
  el.appendChild(d);
  d.addEventListener('click',function(ev){
    var b=ev.target.closest?ev.target.closest('.mbo'):null;if(!b)return;
    var ok=b.getAttribute('data-o')==='1';
    Array.prototype.forEach.call(d.querySelectorAll('.mbo'),function(x){x.classList.remove('ok','no')});
    b.classList.add(ok?'ok':'no');
    if(!ok)d.querySelector('.mbo[data-o="1"]').classList.add('ok');
    d.querySelector('.mba').classList.add('on');
  });
}
var orig=window.renderNb;
window.renderNb=function(){
  var r=orig.apply(this,arguments);
  try{css();setTimeout(build,120)}catch(e){}
  return r;
};
window.addEventListener('load',function(){try{css();setTimeout(build,500)}catch(e){}});
})();
