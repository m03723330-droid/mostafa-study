(function(){
var X=function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
var ICON='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
var INL=/[A-Za-z][A-Za-z0-9'\/+()\-]*(?:[ ,]+[A-Za-z0-9'\/+()\-]+)*/g;
function spk(t,c){return '<button class="pl-spk'+(c?' '+c:'')+'" data-s="'+X(t)+'" aria-label="listen">'+ICON+'</button>'}
function inl(t){return X(t).replace(INL,function(x){var b='<bdi dir="ltr">'+x+'</bdi>';if(x.split(/\s+/).length>=3&&/^[A-Z]/.test(x)&&x.indexOf('..')<0)b+=spk(x.replace(/&amp;/g,'&').replace(/&quot;/g,'"'),'pl-s3');return b})}
function words(ns){var h='',open=0,first=1;
ns.forEach(function(n,i){var k=n.k,t=String(n.txt||'').trim();if(i===0||!t)return;
if(k==='b'){if(open)h+='</div>';h+='<div class="pl-sec">'+X(t)+'</div><div class="pl-do">اللي عليك: احفظ معنى كل كلمة.</div><div class="pl-wl">';open=1}
else if(k==='d'&&t.indexOf('=')>0){var p=t.split('='),en=p[0].trim(),ar=p.slice(1).join('=').trim();h+='<div class="pl-r"><span class="pl-en">'+X(en)+'</span><span class="pl-ar">'+X(ar)+'</span>'+spk(en)+'</div>'}
else if(k==='d'&&!open&&first){h+='<div class="pl-why">'+X(t)+'</div>';first=0}});
if(open)h+='</div>';return h}
function grammar(ns){var h='',steps=0,first=1;
ns.forEach(function(n,i){var k=n.k,t=String(n.txt||'').trim();if(i===0||!t)return;
if(k==='b'){if(steps)h+='</div>';if(/^خطوات/.test(t)){h+='<div class="pl-steps"><div class="pl-st">'+X(t)+'</div>';steps=1}else h+='<div class="pl-sec">'+X(t)+'</div>'}
else if(k==='x'){var q=t.indexOf('..')>=0;var m=/^([\u0600-\u06FF][\u0600-\u06FF ]*:)\s*(.*)$/.exec(t),lab=m?m[1]:'',en=m?m[2]:t;h+='<div class="pl-x" dir="ltr">'+(lab?'<span class="pl-lab" dir="rtl">'+X(lab)+'</span>':'')+'<span class="pl-et">'+X(en)+'</span>'+(q?'':spk(en))+'</div>'}
else if(first&&!steps&&k==='d'){h+='<div class="pl-why">'+X(t)+'</div>';first=0}
else if(/^الإجابة:\s*[A-Za-z]/.test(t)){var en2=t.replace(/^الإجابة:\s*/,'');h+='<div class="pl-x" dir="ltr"><span class="pl-lab" dir="rtl">الإجابة:</span><span class="pl-et">'+X(en2)+'</span>'+spk(en2)+'</div>'}
else{t.split(/\s•\s/).forEach(function(s){s=s.trim();if(!s)return;
 if(/^تحل إزاي:?$/.test(s)||/^مثال[^:]*:?$/.test(s))h+='<div class="pl-ln pl-lb">'+X(s)+'</div>';else h+='<div class="pl-ln'+(steps?' pl-sp':'')+'">'+inl(s)+'</div>'})}});
if(steps)h+='</div>';return h}
window.nbPlainPage=function(e,i){var ns=(e.map&&e.map.nodes)||[];var isW=/-words-/.test(e.seed||'');
return '<div class="card pl"><div class="row" style="flex-wrap:nowrap;margin:0"><button class="ghost" style="flex:0 0 auto" onclick="nbOpen=null;renderNb()">→ رجوع</button><span class="mut" style="flex:1;text-align:center">الدرس '+i+'</span><span style="flex:0 0 64px"></span></div><h2 class="pl-h">'+X(e.lesson)+'</h2>'+(isW?words(ns):grammar(ns))+'</div>'};
var S=window.speechSynthesis,B=null;
function en(){var v=[];try{v=S.getVoices()||[]}catch(x){}return v.filter(function(x){return /^en/i.test(x.lang||'')})}
function pick(){var e=en();if(!e.length)return null;var pr=['Google US English','Samantha','Microsoft Aria','Microsoft Jenny','Alex','Ava'],i,j;
for(i=0;i<pr.length;i++)for(j=0;j<e.length;j++)if((e[j].name||'').indexOf(pr[i])>-1&&e[j].localService)return e[j];
for(j=0;j<e.length;j++)if(/en[-_]US/i.test(e[j].lang)&&e[j].localService)return e[j];
for(i=0;i<pr.length;i++)for(j=0;j<e.length;j++)if((e[j].name||'').indexOf(pr[i])>-1)return e[j];
for(j=0;j<e.length;j++)if(/en[-_]US/i.test(e[j].lang))return e[j];return e[0]}
function show(){var r=document.documentElement;if(!S||!window.SpeechSynthesisUtterance){r.classList.remove('spk-ok');return}
var n=0;try{n=(S.getVoices()||[]).length}catch(x){}
if(n&&!en().length)r.classList.remove('spk-ok');else r.classList.add('spk-ok')}
if(S){show();try{S.onvoiceschanged=show}catch(x){}setTimeout(show,1500)}
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('.pl-spk');if(!b||!S)return;
try{S.cancel();var u=new SpeechSynthesisUtterance(b.getAttribute('data-s'));u.lang='en-US';u.rate=1;var v=pick();if(v)u.voice=v;
if(B)B.classList.remove('on');B=b;b.classList.add('on');u.onend=u.onerror=function(){b.classList.remove('on')};S.speak(u)}catch(x){}});
})();
