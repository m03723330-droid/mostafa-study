
const $=id=>document.getElementById(id);
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem('st_'+k))??d}catch(e){return d}};const store=(k,v)=>localStorage.setItem('st_'+k,JSON.stringify(v));
const NAMES={Fajr:'الفجر',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'};
const fmt12=hm=>{const[h,m]=hm.split(':').map(Number);return ((h%12)||12)+':'+pad(m)+' '+(h<12?'ص':'م')};
const QUOTES=['اللي بيتعب النهارده بيفرح يوم النتيجة 💪','نص ساعة مركزة أحسن من 3 ساعات موبايل','ابدأ بأصعب مادة وانت صاحي','ركّز يا مصطفى، حلمك قريب ','ربنا يوفقك، خطوة كمان وخلصنا'];
let days=ld('prayerDays',{}); // 'YYYY-MM-DD' -> {Fajr:'05:02',...}
let tasks=ld('tasks',null);
if(!tasks){tasks=[{id:1,title:'اقرأ سورة قبل ما تذاكر',time:'16:30',rep:'daily',done:{},daily:true}];store('tasks',tasks)}
let nb=ld('nb',[]),nbEdit=null;
let errs=ld('errs',[]),sums=ld('sums',[]),pOn=ld('pOn',{Fajr:1,Dhuhr:1,Asr:1,Maghrib:1,Isha:1}),pTask=ld('pTask','اقرأ سورة قصيرة وبعدين ذاكر');
let sMode='ملخص نقاط',eF='الكل',fired=ld('fired',{});
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const todayK=()=>dkey(new Date());
function toast(m){const t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',3500)}
// tabs
function goTab(t){const g=t==='sum'?'chat':t;document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x.dataset.t===g));document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.id==='t-'+t));window.scrollTo(0,0);if(t==='prog')renderProg();if(t==='today')renderToday();if(t==='bl')renderBl()}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>goTab(b.dataset.t));
// greeting
(function(){const h=new Date().getHours();$('hello').textContent=(h<12?'صباح الخير':h<18?'نهارك سعيد':'مساء الخير')+' يا مصطفى';$('quote').textContent=QUOTES[new Date().getDate()%QUOTES.length]})();
// ---------- speech
function speak(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ar-EG';const vs=speechSynthesis.getVoices(),v=vs.find(v=>v.lang&&/^ar[-_]EG/i.test(v.lang))||vs.find(v=>v.lang&&v.lang.toLowerCase().startsWith('ar'));if(v)u.voice=v;u.rate=.95;speechSynthesis.speak(u)}catch(e){}}
function stopSpeak(){try{speechSynthesis.cancel()}catch(e){}}
// ---------- notifications
function notifState(){const s=!('Notification' in window)?'المتصفح ده مش بيدعم التنبيهات':Notification.permission==='granted'?'✔ التنبيهات شغالة':Notification.permission==='denied'?'× التنبيهات مقفولة من إعدادات المتصفح':'التنبيهات لسه مش مفعّلة';$('notifState').textContent=s}
async function enableNotif(){if('Notification' in window){await Notification.requestPermission()}notifState();toast('تمام')}
async function alertNow(title,body,say){
  toast(title+' - '+body);
  try{if('Notification' in window&&Notification.permission==='granted'){const r=await navigator.serviceWorker.getRegistration();if(r)r.showNotification(title,{body,icon:'icon-192.png',vibrate:[300,150,300,150,500],tag:title+body,requireInteraction:true});else new Notification(title,{body})}}catch(e){}
  if(navigator.vibrate)navigator.vibrate([300,150,300]);
  speak(say||(title+'. '+body));
}
function testAlert(){alertNow('يا مصطفى','ده تنبيه تجريبي، لو سمعتني يبقى الصوت شغال','يا مصطفى، ده تنبيه تجريبي. لو سامعني يبقى كله تمام')}
// ---------- prayer
async function loadPrayer(){
  const d=new Date();const y=d.getFullYear(),m=d.getMonth()+1;
  const need=[[y,m],m==12?[y+1,1]:[y,m+1]];
  for(const [yy,mm] of need){
    try{const r=await fetch(`https://api.aladhan.com/v1/calendarByCity/${yy}/${mm}?city=Cairo&country=Egypt&method=5`);const j=await r.json();
      j.data.forEach(x=>{const g=x.date.gregorian.date.split('-');const k=`${g[2]}-${g[1]}-${g[0]}`;const o={};['Fajr','Dhuhr','Asr','Maghrib','Isha'].forEach(n=>o[n]=x.timings[n].slice(0,5));o.hijri=x.date.hijri.day+' '+x.date.hijri.month.ar+' '+x.date.hijri.year;days[k]=o});
      store('prayerDays',days)}catch(e){}
  }
  renderPrayer();
}
function todayTimes(){return days[todayK()]}
function nextPrayer(){
  const now=new Date();
  for(let add=0;add<2;add++){const dd=new Date(now.getFullYear(),now.getMonth(),now.getDate()+add);const t=days[dkey(dd)];if(!t)continue;
    for(const n of Object.keys(NAMES)){const [h,m]=t[n].split(':');const at=new Date(dd.getFullYear(),dd.getMonth(),dd.getDate(),+h,+m);if(at>now)return{n,at,t:t[n]}}}
  return null}
function renderPrayer(){
  renderToday();const t=todayTimes();
  if(!t){$('pTimes').innerHTML='<div class="mut">محتاج نت مرة واحدة عشان يحمّل المواقيت...</div>';return}
  $('hijri').textContent=t.hijri;
  const nx=nextPrayer();
  $('pTimes').innerHTML=Object.keys(NAMES).map(n=>`<div class="prayer ${nx&&nx.n===n&&dkey(nx.at)===todayK()?'next':''}"><span>${NAMES[n]}</span><span class="tm">${fmt12(t[n])}</span></div>`).join('');
  $('pToggle').innerHTML=Object.keys(NAMES).map(n=>`<div class="chip ${pOn[n]?'on':''}" onclick="pOn['${n}']=pOn['${n}']?0:1;store('pOn',pOn);renderPrayer()">${NAMES[n]}</div>`).join('');
  $('pTask').value=$('pTask').value||pTask;
}
$('pTask').addEventListener('input',e=>{pTask=e.target.value;store('pTask',pTask)});
function tick(){
  const nx=nextPrayer();
  if(nx){const s=Math.max(0,Math.floor((nx.at-new Date())/1000));$('nextName').textContent=NAMES[nx.n];$('nextCount').textContent=pad(Math.floor(s/3600))+':'+pad(Math.floor(s%3600/60))+':'+pad(s%60);$('nextAt').textContent='الساعة '+fmt12(nx.t)}
  else{$('nextName').textContent='جاري التحميل';}
  const now=new Date(),hm=pad(now.getHours())+':'+pad(now.getMinutes()),tk=todayK();
  const t=todayTimes();
  if(t)for(const n of Object.keys(NAMES)){if(pOn[n]&&t[n]===hm&&!fired[tk+n]){fired[tk+n]=1;store('fired',fired);
    const msg=n==='Fajr'?`يا مصطفى قوم قوم صلي الفجر. بعدها ${pTask}`:`يا مصطفى، حان وقت صلاة ${NAMES[n]}. قوم صلي. ${pTask}`;alertNow(' صلاة '+NAMES[n],pTask,msg)}}
  tasks.forEach(x=>{if(x.nt&&!x.tch&&dueOn(x,tk)&&!x.done[tk]&&nudgeTime(x,tk)===hm&&!fired[tk+'n'+x.id]){fired[tk+'n'+x.id]=1;store('fired',fired);alertNow('📚 '+x.title,'وراك مذاكرة','يا مصطفى، وراك '+clean(x.title)+'، قوم ذاكر')}});
  tasks.forEach(x=>{if(x.time===hm&&!x.done[tk]&&!fired[tk+'t'+x.id]&&dueOn(x,tk)&&!x.nt){fired[tk+'t'+x.id]=1;store('fired',fired);alertNow('⏰ '+x.title,'الساعة '+fmt12(x.time),`يا مصطفى، عليك دلوقتي ${x.title}. ما تنساش`)}});
}
// ---------- tasks
const DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],SH=['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'],ORD=[6,0,1,2,3,4,5];let wkSel=0;
const dowOf=k=>new Date(k+'T12:00:00').getDay();const dueOn=(x,k)=>x.rep==='daily'||x.date===k||(x.rep==='weekly'&&x.dow===dowOf(k));
const nextDate=w=>{const d=new Date();while(d.getDay()!==w)d.setDate(d.getDate()+1);return dkey(d)};
const onDow=(x,d)=>x.rep==='daily'||(x.rep==='weekly'&&x.dow===d);
const wkWin=()=>[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()+i);return{k:dkey(d),dow:d.getDay(),num:d.getDate(),mon:d.getMonth()+1}});
const onDayK=(x,k,dow)=>x.rep==='daily'||x.date===k||(x.rep==='weekly'&&x.dow===dow);
function renderWeek(){const W=wkWin(),tk=todayK();
  $('wkTabs').innerHTML='';
  $('wkList').innerHTML=W.map(d=>{
    const AL=tasks.filter(x=>onDayK(x,d.k,d.dow)).sort((a,b)=>a.time.localeCompare(b.time)),isT=d.k===tk;
    return `<div class="dayc${isT?' td':''}"><div class="dhd"><b>${DN[d.dow]}</b><span>${d.num}/${d.mon}${isT?' · النهارده':''}</span></div>`
      +(AL.length?AL.map(x=>{const dn=!!(x.done&&x.done[d.k]);return `<div class="lrow${dn?' done':''}" onclick="doneY(${x.id},'${d.k}')"><span class="ltick">${dn?'✓':''}</span><span class="lt">${x.nt?'مرن':fmt12(x.time)}</span><span class="lx">${esc(x.title)}</span></div>`}).join('')
        :'<div class="lempty">مفيش دروس</div>')
      +`</div>`}).join('')}
function dueToday(x){return dueOn(x,todayK())}
function renderTasks(){
  const tk=todayK();const list=tasks.filter(dueToday).sort((a,b)=>a.time.localeCompare(b.time));
  const row=x=>`<div class="item ${x.done[tk]?'done':''}"><div class="t">${x.nt?'•':fmt12(x.time)}</div><div class="x">${esc(x.title)}${x.dur?' <span class="mut">· '+x.dur+'</span>':''}${x.rep==='daily'?' <span class="mut">· كل يوم</span>':x.rep==='weekly'?' <span class="mut">· كل '+DN[x.dow]+'</span>':''}</div><button onclick="doneT(${x.id})">${x.done[tk]?'↩':'✔'}</button><button onclick="delT(${x.id})">🗑</button></div>`;
  $('schList').innerHTML=list.length?list.map(row).join(''):'<div class="mut">مفيش مهام لسه</div>';
  const d=list.filter(x=>!x.daily);
  $('todayList').innerHTML=d.length?d.map(row).join(''):'<div class="mut">مفيش مهام النهارده، ضيفها من تبويب الجدول</div>';
  renderToday();renderWeek();$('dailyHome').innerHTML=list.filter(x=>x.daily).map(row).join('')||'<div class="mut">—</div>';
}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function saveT(){store('tasks',tasks);renderTasks();renderStats();syncPush()}
function addTask(){const t=$('nTitle').value.trim();if(!t)return toast('اكتب المهمة');tasks.push({id:Date.now()+Math.random(),title:t,time:$('nTime').value||'17:00',rep:$('nRep').value,date:todayK(),done:{}});$('nTitle').value='';saveT();toast('اتضافت ✔')}
function doneT(id){const x=tasks.find(a=>a.id==id);const k=todayK();x.done[k]=!x.done[k];saveT()}
function delT(id){tasks=tasks.filter(a=>a.id!=id);saveT()}
// ---------- AI
async function ai(system,user){
  let err;for(let i=0;i<4;i++){
    try{const r=await fetch('https://text.pollinations.ai/openai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'openai',messages:[{role:'system',content:system},{role:'user',content:user}]})});
      if(r.ok){const j=await r.json();const c=j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content;if(c)return c}err=new Error('http '+r.status)}catch(e){err=e}
    await new Promise(r=>setTimeout(r,3500*(i+1)))}
  throw err}
const MODES=['ملخص نقاط','شرح مبسط','أسئلة مراجعة','أهم القوانين/التواريخ'];
$('sMode').innerHTML=MODES.map((m,i)=>`<div class="chip ${i?'':'on'}" onclick="sMode='${m}';[...$('sMode').children].forEach(c=>c.classList.toggle('on',c.textContent==='${m}'))">${m}</div>`).join('');
async function makeSummary(){
  const sub=$('sSub').value.trim(),les=$('sLes').value.trim();if(!sub||!les)return toast('اكتب المادة واسم الدرس');if(!subjects.includes(sub)){subjects.push(sub);store('subjects',subjects);fillSubs()}
  $('sOut').style.display='block';$('sTitle').textContent=sub+' - '+les;$('sBody').innerHTML='<span class="spin"></span> بجهز الملخص...';
  try{const out=await ai('أنت مدرس مصري خبير لطلاب الثانوية العامة (الصف الثالث الثانوي) في مصر وفق المنهج المصري الحالي. اكتب بالعربية الفصحى المبسطة بأسلوب منظم ومختصر. لا تخترع معلومات. لو لست متأكدا من نقطة قل ذلك صراحة بدل التخمين.',`المادة: ${sub}\nالدرس: ${les}\nالمطلوب: ${sMode}. نظم الإجابة بعناوين ونقاط قصيرة وأمثلة عند الحاجة.`);
    const clean=out.replace(/[*#]+/g,'');$('sBody').textContent=clean;sums.unshift({sub,les,mode:sMode,txt:clean,at:Date.now()});sums=sums.slice(0,30);store('sums',sums);renderSums()}
  catch(e){$('sBody').textContent='معرفتش أوصل للذكاء الاصطناعي دلوقتي. اتأكد من النت وجرب تاني.'}
}
function renderSums(){$('sList').innerHTML=sums.length?sums.map((s,i)=>`<div class="item" onclick="openS(${i})"><div class="x"><b>${esc(s.sub)}</b> · ${esc(s.les)}<div class="mut">${esc(s.mode)}</div></div></div>`).join(''):'<div class="mut">لسه مفيش</div>'}
function openS(i){const s=sums[i];$('sOut').style.display='block';$('sTitle').textContent=s.sub+' - '+s.les;$('sBody').textContent=s.txt;window.scrollTo(0,0)}
function copyS(){navigator.clipboard&&navigator.clipboard.writeText($('sBody').textContent);toast('اتنسخ')}
async function aiSchedule(){
  const v=$('aiPlan').value.trim();if(!v)return toast('اكتب اللي عليك');toast('بظبط جدولك...');
  try{const out=await ai('حوّل كلام المستخدم إلى مهام يومية. أخرج JSON فقط بدون أي شرح على شكل مصفوفة: [{"title":"...","time":"HH:MM"}] بتوقيت 24 ساعة. العنوان بالعربية قصير. إذا لم يذكر وقتا اقترح وقتا مناسبا بين 15:00 و22:00 دون تعارض.',v);
    const m=out.match(/\[[\s\S]*\]/);const arr=JSON.parse(m[0]);let n=0;
    arr.forEach(a=>{if(a.title&&/^\d{1,2}:\d{2}$/.test(a.time)){const [h,mm]=a.time.split(':');tasks.push({id:Date.now()+Math.random(),title:a.title,time:pad(+h)+':'+mm,rep:'once',date:todayK(),done:{}});n++}});
    $('aiPlan').value='';saveT();toast('ضفت '+n+' مهام ✔')}
  catch(e){toast('معرفتش أرتبها، جرب تكتبها أوضح أو ضيفها يدوي')}
}
// ---------- errors
// ---------- ICS export
function dl(name,txt){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/calendar'}));a.download=name;document.body.appendChild(a);a.click();a.remove()}
const stamp=(k,hm)=>k.replace(/-/g,'')+'T'+hm.replace(':','')+'00';
function ev(uid,title,k,hm,rrule,mins){
  const [h,m]=hm.split(':').map(Number),e=pad(Math.floor((h*60+m+mins)/60)%24)+':'+pad((h*60+m+mins)%60);
  return ['BEGIN:VEVENT','UID:'+uid+'@mostafa-study','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART:'+stamp(k,hm),'DTEND:'+stamp(k,e),rrule?'RRULE:'+rrule:'','SUMMARY:'+title,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+title,'TRIGGER:PT0S','END:VALARM','END:VEVENT'].filter(Boolean).join('\r\n')}
const cal=b=>'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//mostafa-study//AR//\r\n'+b.join('\r\n')+'\r\nEND:VCALENDAR';
function exportTasks(){const k=todayK();const b=tasks.filter(x=>!x.nt).map(x=>ev('t'+Math.floor(x.id),x.title,x.rep==='daily'?k:x.date,x.time,x.rep==='daily'?'FREQ=DAILY':x.rep==='weekly'?'FREQ=WEEKLY':'',20));if(!b.length)return toast('مفيش مهام');dl('study-tasks.ics',cal(b));showHow()}
function exportPrayers(){const b=[];Object.keys(days).sort().filter(k=>k>=todayK()).slice(0,30).forEach(k=>{Object.keys(NAMES).forEach(n=>{if(pOn[n])b.push(ev('p'+k+n,' صلاة '+NAMES[n]+' - يا مصطفى قوم صلي',k,days[k][n],'',15))})});if(!b.length)return toast('استنى المواقيت تتحمل');dl('prayers.ics',cal(b));showHow()}

// ---------- chat
let chat=ld('chat',[]);let lastBatch=[];
function renderChat(){const b=$('chatBox');if(!b)return;if(!chat.length)chat=[{r:'bot',t:'أهلا يا مصطفى 👋 قولي عليك إيه النهارده (مذاكرة، حصص، أي حاجة) وأنا أرتبلك يومك وأفكرك في وقتها. مثال: "عندي فيزياء ساعتين وتاريخ ساعة وعايز ألعب كورة 6"'}];
  b.innerHTML=chat.map(m=>`<div class="bub ${m.r==='me'?'me':'bot'}">${esc(m.t)}${m.ids?`<br><button class="cy" onclick="exportIds(${JSON.stringify(m.ids)})"> ثبّت التنبيهات في تقويم الموبايل</button>`:''}</div>`).join('');b.scrollTop=b.scrollHeight}
function exportIds(ids){const k=todayK();const b=tasks.filter(x=>ids.includes(x.id)).map(x=>ev('t'+Math.floor(x.id),'يا مصطفى عليك دلوقتي: '+x.title,x.rep==='daily'?k:x.date,x.time,x.rep==='daily'?'FREQ=DAILY':x.rep==='weekly'?'FREQ=WEEKLY':'',20));if(!b.length)return;dl('study-reminders.ics',cal(b));showHow()}
async function sendChat(){
  const v=$('chatIn').value.trim();if(!v)return;$('chatIn').value='';chat.push({r:'me',t:v});renderChat();
  const now=new Date();const cur=tasks.filter(dueToday).map(x=>(x.nt?'':fmt12(x.time)+' ')+x.title).join('; ')||'لا يوجد';
  chat.push({r:'bot',t:'...'});renderChat();
  try{const out=await ai(`أنت مساعد مذاكرة لطالب مصري اسمه مصطفى في الثانوية العامة. تكلم بالعامية المصرية بدفء واختصار. الوقت الآن ${pad(now.getHours())}:${pad(now.getMinutes())} وتاريخ اليوم ${todayK()}. مهام اليوم الحالية: ${cur}. لو ذكر مصطفى أشياء عليه فعلها، رتبها في جدول معقول بدون تعارض مع المهام الحالية، مع فواصل راحة وصلاة. اكتب ردا قصيرا يشرح الجدول، اكتب الأوقات في ردك بنظام 12 ساعة مع ص أو م (مثل 4:30 م) وليس 24 ساعة. ثم في آخر الرد اكتب سطرا واحدا بالشكل: TASKS=[{"title":"...","time":"HH:MM"}] بتوقيت 24 ساعة. إذا لم يكن هناك مهام جديدة لا تكتب السطر. لا تخترع معلومات دراسية.`,v);
    const m=out.match(/TASKS=(\[[\s\S]*?\])\s*$/m);let ids=[];let txt=out.replace(/TASKS=[\s\S]*$/,'').replace(/[*#]+/g,'').trim();
    if(m){try{JSON.parse(m[1]).forEach(a=>{if(a.title&&/^\d{1,2}:\d{2}$/.test(a.time)){const[h,mm]=a.time.split(':');const id=Date.now()+Math.random();tasks.push({id,title:a.title,time:pad(+h)+':'+mm,rep:'once',date:todayK(),done:{}});ids.push(id)}});saveT()}catch(e){}}
    chat.pop();chat.push({r:'bot',t:(txt||'تمام')+(ids.length?`\n\n✔ ضفت ${ids.length} مهام في جدولك.`:''),ids:ids.length?ids:undefined})}
  catch(e){chat.pop();chat.push({r:'bot',t:'معرفتش أوصل للنت دلوقتي، جرب تاني كمان شوية.'})}
  chat=chat.slice(-40);store('chat',chat);renderChat()}
{const ci=$('chatIn');if(ci)ci.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendChat()}});}
renderChat();

// ---------- how-to for calendar file
function showHow(){let d=document.getElementById('howBox');if(!d){d=document.createElement('div');d.id='howBox';d.style.cssText='position:fixed;inset:0;z-index:20;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;padding:18px';document.body.appendChild(d)}
d.innerHTML='<div class="card" style="max-width:420px"><h2>تمام، الملف نزل 👇</h2><div style="line-height:2">1) افتح الملف: دوس على إشعار التحميل اللي فوق، أو افتح تطبيق <b>الملفات</b> ثم <b>التنزيلات</b>.<br>2) هيفتحلك التقويم: دوس <b>حفظ / إضافة</b>.<br>وخلاص، التليفون هيرن في كل ميعاد.</div><div class="mut" style="margin-top:8px">لو مفتحش، اختار "تقويم جوجل" من القائمة.</div><button style="width:100%;margin-top:10px" onclick="document.getElementById(\'howBox\').remove()">فهمت</button></div>'}
// ---------- ntfy push (free, works with app closed)
let topic='mostafa-207cd04fb0869850';store('topic',topic);
let pushed=ld('pushed',{});
async function push(o){try{const r=await fetch('https://ntfy.sh/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({topic,priority:4,click:location.href.split('#')[0],tags:['bell']},o))});return r.ok}catch(e){return false}}
let ntfyPend=0;
function openNtfy(){location.href='ntfy://ntfy.sh/'+topic+'?display=Mostafa'}
function startNtfy(){ntfyPend=Date.now();$('ntfyAsk').style.display='none';openNtfy();setTimeout(()=>{if(!document.hidden){ntfyPend=0;toast('تطبيق ntfy مش متسطب. نزّله من اللينك تحت وارجع دوس تاني')}},2500)}
document.addEventListener('visibilitychange',async()=>{if(!document.hidden&&ntfyPend&&Date.now()-ntfyPend<900000){ntfyPend=0;toast('بجرب أبعتلك إشعار...');await new Promise(r=>setTimeout(r,2500));await testPush();$('ntfyAsk').style.display='block'}});
function ntfyAns(y){$('ntfyAsk').style.display='none';store('ntfyOk',y?1:0);ntfyUi()}
function ntfyUi(){const ok=ld('ntfyOk',null);$('ntfyHelp').innerHTML=ok===1?'✔ التنبيهات شغالة. افتح التطبيق كل يومين تقريبًا عشان يجدد جدول الإشعارات.':ok===0?'× جرّب كده: افتح تطبيق ntfy وتأكد إن في قناة اسمها <b>Mostafa</b>، ومن إعدادات الموبايل سيب إشعارات ntfy شغالة وخلّي البطارية "بدون قيود" للتطبيق. بعدين دوس زرار التفعيل تاني.':''}
async function testPush(){const ok=await push({title:'يا مصطفى 👋',message:'ده إشعار تجريبي. لو وصلك على الموبايل يبقى كله تمام ✔',priority:5});toast(ok?'بعتّلك إشعار، شوفه على الموبايل':'معرفتش أبعت، اتأكد من النت')}
function whenAt(k,hm){const[y,m,d]=k.split('-').map(Number),[h,mi]=hm.split(':').map(Number);return new Date(y,m-1,d,h,mi,0)}
let syncing=false,syncAgain=0;
async function syncPush(){
  if(syncing){syncAgain=1;return}syncing=true;try{await syncPush2()}finally{syncing=false;if(syncAgain){syncAgain=0;syncPush()}}}
async function syncPush2(){
  if(ld('pushedTopic','')!==topic){pushed={};store('pushedTopic',topic)}
  const now=new Date(),lim=now.getTime()+70*3600e3;let sent=0;
  const jobs=[];
  for(let i=0;i<3;i++){const dd=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i),k=dkey(dd),pt=days[k];
    tasks.forEach(x=>{if(dueOn(x,k)&&!x.nt)jobs.push({key:`t|${Math.floor(x.id)}|${k}|${x.time}|${x.title}`,at:whenAt(k,x.time),title:'يا مصطفى ⏰',message:'عليك دلوقتي: '+x.title+' ('+fmt12(x.time)+')',tags:['alarm_clock']})});
    tasks.forEach(x=>{if(dueOn(x,k)&&x.nt&&!x.tch){const tm=nudgeTime(x,k);jobs.push({key:`n|${Math.floor(x.id)}|${k}|${tm}`,at:whenAt(k,tm),title:'يا مصطفى 📚',message:'وراك '+x.title.replace(':',' ')+'، قوم ذاكر',tags:['books'],priority:5})}});
    if(pt)Object.keys(NAMES).forEach(n=>{if(pOn[n])jobs.push({key:`p|${k}|${n}`,at:whenAt(k,pt[n]),title:' صلاة '+NAMES[n],message:n==='Fajr'?'يا مصطفى قوم قوم صلي الفجر. '+pTask:'يا مصطفى، وقت صلاة '+NAMES[n]+'. قوم صلي. '+pTask,tags:['mosque'],priority:5})});
    const bt=whenAt(k,'07:30');const names=tasks.filter(x=>dueOn(x,k)).sort((a,b)=>a.time.localeCompare(b.time)).map(x=>(x.nt?'':fmt12(x.time)+' ')+x.title).slice(0,6);
    jobs.push({key:`b|${k}`,at:bt,title:'☀️ صباح الخير يا مصطفى',message:names.length?'النهارده عليك:\n'+names.join('\n'):'افتح التطبيق وشوف عليك إيه النهارده. ركّز وربنا يوفقك 💪',tags:['sunrise']})}
  await Promise.all(jobs.map(async j=>{const ms=j.at-now;if(ms<15000||j.at.getTime()>lim||pushed[j.key])return;pushed[j.key]=1;const ok=await push({title:j.title,message:j.message,tags:j.tags,priority:j.priority||4,delay:Math.round(ms/1000)+'s'});if(ok)sent++;else delete pushed[j.key]}));
  const keep={};Object.keys(pushed).forEach(k=>{const m=k.match(/\d{4}-\d\d-\d\d/);if(!m||m[0]>=dkey(new Date(Date.now()-864e5)))keep[k]=1});pushed=keep;store('pushed',pushed);
  const ps=$('pushState');if(ps)ps.textContent='جدولت '+Object.keys(pushed).length+' تنبيه للـ3 أيام الجاية'+(sent?' (جديد: '+sent+')':'')+'. افتح التطبيق كل يوم يجدد نفسه.';
}
// ---------- focus timer + stats
let log=ld('log',{}),exam=ld('exam',''),fMin=25,fLeft=25*60,fRun=null,fEnd=0,fIsBreak=false;
function minsToday(){return log[todayK()]||0}
function streak(){let n=0;for(let i=0;i<365;i++){const d=new Date(Date.now()-i*864e5),k=dkey(d);const act=(log[k]||0)>=10||tasks.some(x=>x.done&&x.done[k]);if(act)n++;else if(i>0)break;else if(i===0)continue}return n}
function renderStats(){
  const list=tasks.filter(dueToday),tk=todayK();const dn=list.filter(x=>x.done[tk]).length;
  $('stStreak').textContent=streak();$('stMin').textContent=minsToday();$('stDone').textContent=(list.length?Math.round(dn*100/list.length):0)+'%';
  const bars=$('bars');if(bars){let tot=0,mx=1,arr=[];for(let i=6;i>=0;i--){const d=new Date(Date.now()-i*864e5),m=log[dkey(d)]||0;tot+=m;mx=Math.max(mx,m);arr.push([['ح','ن','ث','ر','خ','ج','س'][d.getDay()],m])}
    bars.innerHTML=arr.map(a=>`<div><span style="color:var(--c2)">${a[1]||''}</span><i style="height:${Math.max(3,a[1]*90/mx)}px"></i>${a[0]}</div>`).join('');$('weekTot').textContent='المجموع: '+Math.floor(tot/60)+' ساعة و'+tot%60+' دقيقة'}
  const el=$('examLeft');if(el&&exam){const dl=Math.ceil((new Date(exam+'T00:00:00')-new Date())/864e5);el.textContent=dl>0?'باقي '+dl+' يوم':'بالتوفيق 🤍'}if($('examDate')&&exam)$('examDate').value=exam}
function setExam(){exam=$('examDate').value;store('exam',exam);renderStats();toast('اتحفظ')}
const C=2*Math.PI*104;
let pm=ld('pm',null),pmCfg=ld('pmcfg',{f:25,b:5}),pmTick=null,pmMus=ld('pmmus',0),actx=null,mnodes=null;
function pmDur(ph,rd){return(ph==='f'?pmCfg.f:(rd%4===0?(pmCfg.f>=45?20:15):pmCfg.b))*60000}
function pmSave(){store('pm',pm)}
function actxGet(){try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended'){const q=actx.resume();if(q&&q.catch)q.catch(()=>{})}}catch(e){}return actx}
function chime(){try{const a=actxGet();[0,.35,.7].forEach((d,i)=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=[880,1175,1568][i];g.gain.setValueAtTime(0,a.currentTime+d);g.gain.linearRampToValueAtTime(.35,a.currentTime+d+.03);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+d+.6);o.connect(g);g.connect(a.destination);o.start(a.currentTime+d);o.stop(a.currentTime+d+.7)})}catch(e){}if(navigator.vibrate)navigator.vibrate([400,150,400])}
let f25=null,f25Tick=null;const F25W=25*60000,F25B=5*60000,F25C=653.5;
function f25Left(){return f25?(f25.paused?f25.left:f25.end-Date.now()):F25W}
function f25Tot(){return f25&&f25.ph==='b'?F25B:F25W}
function draw25(){const tEl=$('fTime');if(!tEl)return;const left=Math.max(0,f25Left()),s2=Math.ceil(left/1000);
  tEl.textContent=pad(Math.floor(s2/60))+':'+pad(s2%60);
  const mEl=$('fMode');if(mEl)mEl.textContent=f25?(f25.paused?'واقف':(f25.ph==='b'?'راحة':'شغال')):'تركيز';
  const bEl=$('fBtn');if(bEl)bEl.textContent=f25?(f25.paused?'▶ كمّل':'⏸ إيقاف مؤقت'):'▶ ابدأ 25 دقيقة';
  const r=$('ring');if(r)r.setAttribute('stroke-dashoffset',String(F25C*(1-Math.min(1,left/f25Tot()))))}
function f25Tap(){if(f25&&!f25.paused){f25.left=f25Left();f25.paused=1;clearInterval(f25Tick);draw25();return}
  actxGet();
  if(f25&&f25.paused){f25.paused=0;f25.end=Date.now()+f25.left}else{f25={ph:'w',end:Date.now()+F25W,left:F25W,paused:0}}
  clearInterval(f25Tick);f25Tick=setInterval(f25Step,250);f25Step()}
function f25Step(){if(!f25||f25.paused)return;
  if(f25Left()<=0){f25.ph=f25.ph==='w'?'b':'w';const d=f25.ph==='w'?F25W:F25B;f25.end=Date.now()+d;f25.left=d;f25Ring();draw25();return}
  draw25()}
function f25Ring(){const a=actxGet();try{if(a&&a.state==='suspended'){const q=a.resume();if(q&&q.catch)q.catch(()=>{})}}catch(e){}chime()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&f25&&!f25.paused){actxGet();f25Step()}});
function pmPlanList(){const L=[];let t=pm.end,ph=pm.ph,rd=pm.rd;
  for(let g=0;g<9;g++){
    if(ph==='f')L.push([t,'✔ خلصت جلسة التركيز '+rd,'خد راحة '+Math.round(pmDur('b',rd)/60000)+' دقيقة 😌']);
    else if(rd<4)L.push([t,'☕ خلصت الراحة','يلا نرجع نذاكر، الجلسة '+(rd+1)+' من 4']);
    else{L.push([t,'🎉 خلصت الـ4 جلسات','برافو يا مصطفى!']);break}
    if(ph==='f'){ph='b'}else{ph='f';rd++}
    t+=pmDur(ph,rd)}
  return L}
async function pmSched(){if(!pm||pm.paused)return;const me=pm;const L=pmPlanList();
  const r=await Promise.all(L.map(async x=>{try{const res=await fetch('https://ntfy.sh/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({topic,title:x[1],message:x[2],priority:5,tags:['alarm_clock'],delay:String(Math.floor(x[0]/1000))+'s',click:location.href.split('#')[0]})});const j=await res.json();return j.id||null}catch(e){return null}}));
  const ids=r.filter(Boolean);
  if(pm!==me||pm.paused){await Promise.all(ids.map(id=>fetch('https://ntfy.sh/'+topic+'/'+id,{method:'DELETE'}).catch(()=>0)));return}
  pm.ids=ids;pm.sched=ids.length;pmSave();pmUi()}
function pmCancelIds(ids){return Promise.all((ids||[]).map(id=>fetch('https://ntfy.sh/'+topic+'/'+id,{method:'DELETE'}).catch(()=>0)))}
function pmStart(){actxGet();pm={ph:'f',rd:1,end:Date.now()+pmDur('f',1),paused:0,ids:[],sched:0};pmSave();pmSched();pmRun()}
function toggleFocus(){if(!pm){pmStart();return}
  if(pm.paused){actxGet();pm.paused=0;pm.end=Date.now()+pm.left;pm.sched=0;pmSave();pmSched();pmRun()}
  else{pm.left=pm.end-Date.now();pm.paused=1;const ids=pm.ids;pm.ids=[];pm.sched=0;pmSave();pmCancelIds(ids);drawFocus();pmMusicSync()}}
function resetFocus(){const o=pm;pm=null;store('pm',null);clearInterval(pmTick);if(o)pmCancelIds(o.ids);drawFocus();pmMusicSync()}
function pmPreset(el){if(pm)return toast('اضغط إعادة الأول');pmCfg={f:+el.dataset.f,b:+el.dataset.b};store('pmcfg',pmCfg);document.querySelectorAll('#pmPre .chip').forEach(c=>c.classList.toggle('on',c===el));drawFocus()}
function pmAlert(t,m){chime();toast(t+' - '+m);if(document.hidden)alertNow(t,m,'')}
function pmStep(){if(!pm||pm.paused)return;const now=Date.now();
  while(pm&&now>=pm.end){const e=pm.end,ph=pm.ph,rd=pm.rd;
    if(ph==='f'){log[todayK()]=(log[todayK()]||0)+pmCfg.f;store('log',log);renderStats()}
    if(ph==='b'&&rd>=4){pm=null;store('pm',null);clearInterval(pmTick);if(now-e<8000)pmAlert('🎉 خلصت الـ4 جلسات','برافو يا مصطفى!');break}
    if(ph==='f'){pm.ph='b'}else{pm.ph='f';pm.rd=rd+1}
    pm.end=e+pmDur(pm.ph,pm.rd);pmSave();
    if(now-e<8000)pmAlert(ph==='f'?'✔ خلصت جلسة التركيز':'☕ خلصت الراحة',ph==='f'?'خد راحة 😌':'يلا نرجع نذاكر')}
  drawFocus();pmMusicSync()}
function pmRun(){clearInterval(pmTick);pmTick=setInterval(pmStep,250);pmStep();drawFocus();pmMusicSync()}
function pmInit(){document.querySelectorAll('#pmPre .chip').forEach(c=>c.classList.toggle('on',+c.dataset.f===pmCfg.f));if(pm&&!pm.paused)pmRun();else drawFocus();document.addEventListener('visibilitychange',()=>{if(!document.hidden)pmStep()})}
function pmUi(){const e=$('pmInfo');if(!e)return;e.innerHTML=!pm?'دورة كاملة: 4 جلسات تركيز بينهم راحة، والراحة الأخيرة أطول. أول ما تدوس ابدأ بيتسجّل منبّه لكل مرحلة على ntfy عشان يرن حتى لو قفلت الشاشة.':pm.paused?'واقف. المنبّهات اتلغت وهتتسجل تاني لما تكمّل.':(pm.sched?' '+pm.sched+' منبّه متسجلين على ntfy، هيرنوا حتى لو الشاشة مقفولة (محتاج نت وتطبيق ntfy شغال).':'⏳ بسجّل المنبّهات... لو فضلت كده يبقى النت مش شغال، والصوت هيشتغل والتطبيق مفتوح بس.')}
function drawFocus(){let t,tot,mode,btn='▶ ابدأ';
  if(!pm){tot=pmCfg.f*60;t=tot;mode='جلسة مذاكرة'}
  else{const left=pm.paused?pm.left:pm.end-Date.now();t=Math.max(0,Math.ceil(left/1000));tot=pmDur(pm.ph,pm.rd)/1000;mode=(pm.ph==='f'?' تركيز '+pm.rd+' من 4':'☕ راحة')+(pm.paused?' (واقف)':'');btn=pm.paused?'▶ كمّل':'⏸ إيقاف مؤقت'}
  $('fTime').textContent=pad(Math.floor(t/60))+':'+pad(t%60);$('fMode').textContent=mode;$('fBtn').textContent=btn;$('ring').setAttribute('stroke-dashoffset',String(C*(1-Math.min(1,t/tot))));pmUi()}
function pmMusicTog(){pmMus=pmMus?0:1;store('pmmus',pmMus);actxGet();pmMusicSync()}
function pmMusicSync(){const on=pmMus&&!(pm&&(pm.paused||pm.ph==='b'));const b=$('mBtn');if(b)b.textContent='🎵 موسيقى هادية: '+(pmMus?'شغالة (وقت التركيز بس)':'مقفولة');
  if(on&&!mnodes){try{const a=actxGet(),m=a.createGain();m.gain.value=0;m.gain.linearRampToValueAtTime(.05,a.currentTime+2);const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=700;f.connect(m);m.connect(a.destination);const os=[];[110,164.8,220,277.2].forEach((fr,i)=>{const o=a.createOscillator(),g=a.createGain(),l=a.createOscillator(),lg=a.createGain();o.type='sine';o.frequency.value=fr;g.gain.value=.5;l.frequency.value=.05+i*.04;lg.gain.value=.4;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(f);o.start();l.start();os.push(o,l)});mnodes={m,os}}catch(e){}}
  else if(!on&&mnodes){const n=mnodes;mnodes=null;try{n.m.gain.linearRampToValueAtTime(0,actx.currentTime+.8)}catch(e){}setTimeout(()=>n.os.forEach(o=>{try{o.stop()}catch(e){}}),1000)}}


// ---------- OCR (Tesseract.js, free, in the browser)
let tessP=null;
function loadTess(){return tessP||(tessP=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';sc.onload=res;sc.onerror=()=>{tessP=null;rej(new Error('load'))};document.head.appendChild(sc)}))}
function prepImg(file){return new Promise((res,rej)=>{const img=new Image();img.onload=()=>{const sc=Math.min(1,1800/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);const x=c.getContext('2d');x.drawImage(img,0,0,c.width,c.height);const d=x.getImageData(0,0,c.width,c.height),p=d.data;let mn=255,mx=0;for(let i=0;i<p.length;i+=4){const g=.3*p[i]+.59*p[i+1]+.11*p[i+2];p[i]=p[i+1]=p[i+2]=g;if(g<mn)mn=g;if(g>mx)mx=g}const k=255/Math.max(40,mx-mn);for(let i=0;i<p.length;i+=4){const v=Math.max(0,Math.min(255,(p[i]-mn)*k));p[i]=p[i+1]=p[i+2]=v}x.putImageData(d,0,0);c.toBlob(res,'image/png')};img.onerror=rej;img.src=URL.createObjectURL(file)})}
async function ocrFile(f){if(!f)return;const st=$('ocrSt');st.innerHTML='<span class="spin"></span> بحمّل أداة القراءة (أول مرة بتاخد شوية)...';
  try{await loadTess();const blob=await prepImg(f);const w=await Tesseract.createWorker(['ara','eng'],1,{logger:m=>{if(m.status)st.innerHTML='<span class="spin"></span> '+({'loading tesseract core':'تحميل','loading language traineddata':'تحميل اللغة','initializing api':'تجهيز','recognizing text':'قراءة النص '+Math.round((m.progress||0)*100)+'%'}[m.status]||m.status)}});
    const r=await w.recognize(blob);await w.terminate();const t=(r.data.text||'').replace(/[ \t]+\n/g,'\n').trim();
    if(!t){st.textContent='معرفتش أقرأ حاجة من الصورة. جرب صورة أوضح وقريبة.';return}
    $('eQ').value=t;$('aiFix').style.display='block';st.textContent='✔ اتقرأ. راجع النص وصحّح أي غلطة قبل ما تحفظ. (ثقة القراءة '+Math.round(r.data.confidence)+'%)'}
  catch(e){st.textContent='حصلت مشكلة في القراءة. اتأكد من النت وجرب تاني، أو اكتب السؤال.'}}
async function aiFixOcr(){const t=$('eQ').value.trim();if(!t)return;toast('بصحح...');try{const o=await ai('صحح أخطاء القراءة الآلية (OCR) في النص التالي فقط دون إضافة أو حذف أو حل. حافظ على الأرقام والرموز كما هي ما لم تكن خطأ واضحا. أخرج النص المصحح فقط.',t);$('eQ').value=o.replace(/^```\w*|```$/g,'').trim();toast('اتصحح، راجعه')}catch(e){toast('معرفتش أصحح دلوقتي')}}
document.addEventListener('paste',e=>{const it=[...(e.clipboardData||{}).items||[]].find(i=>i.type.startsWith('image/'));if(it&&document.getElementById('t-err').classList.contains('on')){ocrFile(it.getAsFile())}});


// ---------- subject folders
const CANON={'فرنسي':'فرنساوي'},ALIAS={'فرنساوي':['فرنسي']};const canon=s=>CANON[s]||s;
let subjects=[...new Set((ld('subjects',null)||['إحصاء','جغرافيا','تاريخ','عربي','إنجليزي','فرنسي']).map(canon))];let curSub=null;
errs.forEach(e=>{if(e.sub){e.sub=canon(e.sub);if(!subjects.includes(e.sub))subjects.push(e.sub)}});store('subjects',subjects);store('errs',errs);
const SUG=['أحياء','كيمياء','فيزياء','فلسفة','علم نفس','جيولوجيا','إحصاء'];
const ICON={'إحصاء':'📊','تاريخ':'🏛️','جغرافيا':'🌍','أحياء':'🧬','كيمياء':'⚗️','فيزياء':'⚛️','عربي':'📚','إنجليزي':'','فرنسي':'🇫🇷','فلسفة':'💭','علم نفس':'🧠','جيولوجيا':'🪨'};
function renderErr(){
  $('eHome').style.display=curSub?'none':'block';$('eFolder').style.display=curSub?'block':'none';
  if(!curSub){
    $('folders').innerHTML=subjects.length?subjects.map(n=>`<div class="fold" onclick="openSubj(this.dataset.n)" data-n="${esc(n)}"><div class="ic">${ICON[n]||''}</div><b>${esc(n)}</b><span>${nb.filter(x=>x.sub===n).length} درس</span></div>`).join(''):'<div class="mut" style="grid-column:1/3;text-align:center">لسه مفيش مواد. ضيف أول مادة من فوق.</div>';
    const rest=SUG.filter(x=>!subjects.includes(x));$('subjSug').innerHTML=rest.map(x=>`<div class="chip" onclick="$('nSubj').value='${x}';addSubj()">+ ${x}</div>`).join('');
  }else{
    $('fTitle').innerHTML=(ICON[curSub]||'')+' '+esc(curSub);
  }
  fillSubs();renderNb();}
function fillSubs(){const d=document.getElementById('subs');if(!d)return;const all=[...new Set([...(subjects||[]),...SUG])];d.innerHTML=all.map(s=>'<option value="'+esc(s)+'">').join('')}
function mmImport(mp,lesson){const ids={},nodes=[],used={};
  (mp.nodes||[]).forEach((n,i)=>{const tx0=String((n&&n.txt)||'');const base='s'+hid(tx0);let id=base,dup=0;while(used[id]){dup++;id=base+'_'+dup}used[id]=1;
    const key=(n&&n.id!=null)?String(n.id):String(i);ids[key]=id;if(/^\d+$/.test(key))ids[key]=id;
    const k=(n&&n.k)||(i===0?'t':'d');
    nodes.push({id:id,txt:String((n&&n.txt)||''),root:k==='t'?1:0,x:null,y:null,auto:1,k:k})});
  if(!nodes.some(n=>n.root)){nodes.unshift({id:'iroot',txt:lesson||'',root:1,x:null,y:null,auto:1,k:'t'})}
  const links=[];(mp.links||[]).forEach(l=>{const a=ids[String(l&&l[0])],b=ids[String(l&&l[1])];
    if(a&&b&&a!==b&&!links.some(x=>(x.a===a&&x.b===b)||(x.a===b&&x.b===a)))links.push({a:a,b:b})});
  return {nodes:nodes,links:links,src:''}}
let nbOpen=null,mmSel=null,mmLinkMode=0;
const mmId=()=>'n'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
function mmCur(){const e=nb.find(x=>x.id===nbOpen);return e||null}
function mmSplit(t){const out=[];String(t||'').split(/\n+/).forEach(l=>{l=l.trim();if(!l)return;if(l.length>55){l.split(/(?<=[.!؟،])\s+/).forEach(x=>{x=x.trim();if(x)out.push(x)})}else out.push(l)});return out.slice(0,9)}
function mmGet(e){if(!e.map||!e.map.nodes||!e.map.nodes.length){e.map={nodes:[{id:'r',txt:e.lesson,root:1,x:50,y:12}],links:[],src:''}}
  const m=e.map;if((e.sum||'')!==(m.src||'')){const rid=(m.nodes.find(n=>n.root)||{}).id;m.links=m.links||[];
    mmSplit(e.sum).forEach(t=>{if(!m.nodes.some(n=>n.txt===t)){const nid=mmId();m.nodes.push({id:nid,txt:t,x:null,y:null});if(rid&&!m.links.some(l=>(l.a===rid&&l.b===nid)||(l.a===nid&&l.b===rid)))m.links.push({a:rid,b:nid})}});m.src=e.sum||''}
  mmLayout(m);return m}
function mmLayout(m){const root=m.nodes.find(n=>n.root);if(root&&root.x==null){root.x=null;root.y=null}}
function mmOutline(m,cv,elOf,W){
  window.MM_OUT=1;
  const byId={};m.nodes.forEach(n=>byId[n.id]=n);
  const par={},kids={},pc={};
  (m.links||[]).forEach(l=>{const a=l.a,b=l.b;if(!byId[a]||!byId[b]||a===b)return;
    pc[b]=(pc[b]||0)+1;
    if(par[b]==null){par[b]=a;(kids[a]=kids[a]||[]).push(b)}});
  let multi=0;Object.keys(pc).forEach(k=>{if(pc[k]>1)multi++});window.MM_MULTI=multi;
  const root=m.nodes.find(n=>n.root&&par[n.id]==null)||m.nodes.find(n=>par[n.id]==null)||m.nodes[0];
  const seen={},order=[];
  const walk=(id,d)=>{if(seen[id]||!byId[id])return;seen[id]=1;order.push([byId[id],d]);(kids[id]||[]).slice().forEach(c=>walk(c,d+1))};
  if(root)walk(root.id,0);
  m.nodes.forEach(n=>{if(!seen[n.id]){if(root){par[n.id]=root.id;(kids[root.id]=kids[root.id]||[]).push(n.id)}walk(n.id,1)}});
  let y=10;
  order.forEach(function(it){const n=it[0],d=it[1],ne=elOf(n.id);
    const ind=Math.min(d,3)*18;
    const w=Math.min(900,Math.max(150,W-16-ind));
    const left=Math.round(W-8-ind-w);
    if(ne){ne.style.left=left+'px';ne.style.width=w+'px';ne.classList.remove('d1','d2');
      if(d===1)ne.classList.add('d1');else if(d>=2)ne.classList.add('d2')}
    const h=ne?ne.offsetHeight:46;
    n.d=d;n.x=left;n.w=w;n.y=Math.round(y);if(ne)ne.style.top=n.y+'px';
    y+=h+(d<=1?26:16)});
  window.MM_PARENT=par;
}
function mmBind(){const cv=$('mm');if(!cv)return;const e0=mmCur();if(!e0)return;const m=mmGet(e0);
  const W=cv.clientWidth,elOf=id=>cv.querySelector('.mmn[data-id="'+id+'"]');
  m.nodes.forEach(n=>{if(n.x!=null&&n.x<=100&&n.y!=null&&n.y<=100){n.x=n.x/100*W;n.y=n.y/100*(cv.clientHeight||420)}});
  const root=m.nodes.find(n=>n.root);
  if(root&&(root.x==null||root.y==null)){root.x=W/2;root.y=8}
  if(root)root.auto=1;
  const rootEl=root?elOf(root.id):null,rootH=rootEl?rootEl.offsetHeight:60;
  mmOutline(m,cv,elOf,W);

  mmFit();mmDraw();
  cv.querySelectorAll('.mmn').forEach(el=>{el.addEventListener('pointerdown',ev=>{
    if(el.isContentEditable)return;ev.preventDefault();
    try{el.setPointerCapture(ev.pointerId)}catch(e){}
    const e2=mmCur();if(!e2)return;const m=mmGet(e2),n=m.nodes.find(x=>x.id===el.dataset.id);if(!n)return;
    const r=cv.getBoundingClientRect(),sx=ev.clientX,sy=ev.clientY,ox=n.x,oy=n.y,hw=el.offsetWidth/2;let moved=0;
    const mv=ev2=>{if(window.MM_OUT)return;const dx=ev2.clientX-sx,dy=ev2.clientY-sy;
      if(Math.abs(dx)+Math.abs(dy)>2)moved=1;
      n.x=Math.min(r.width-hw-2,Math.max(hw+2,ox+dx));n.y=Math.max(2,oy+dy);
      el.style.left=n.x+'px';el.style.top=n.y+'px';mmDraw();mmFit()};
    const up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);
      if(moved){n.auto=0;edNow();store('nb',nb)}else{mmTap(n.id)}};
    el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)})})}
function mmFit(){const cv=$('mm');if(!cv)return;let mx=0;
  cv.querySelectorAll('.mmn').forEach(n=>{const b=n.offsetTop+n.offsetHeight;if(b>mx)mx=b});
  cv.style.height=Math.max(360,mx+26)+'px'}
function mmDraw(){const cv=$('mm'),sv=$('mmlinks');if(!cv||!sv)return;const e=mmCur();if(!e)return;const m=e.map;
  const W=cv.clientWidth,H=cv.clientHeight;sv.setAttribute('viewBox','0 0 '+W+' '+H);
  const par=window.MM_PARENT||{};
  const geo=id=>{const n=m.nodes.find(x=>x.id===id);const ne=cv.querySelector('.mmn[data-id="'+id+'"]');
    if(!n||!ne)return null;return {r:n.x+(n.w||ne.offsetWidth),y:n.y,h:ne.offsetHeight}};
  sv.innerHTML=Object.keys(par).map(function(cid){const c=geo(cid),p=geo(par[cid]);if(!c||!p)return '';
    const gx=Math.min(W-2,Math.round(c.r+9)),my=Math.round(c.y+c.h/2);
    return '<path d="M'+gx+' '+Math.round(p.y+p.h-1)+' V'+my+' H'+Math.round(c.r-2)+'" fill="none" stroke="#c3b7a2" stroke-width="1.4"/>'}).join('')}
function mmTap(id){const e=mmCur();if(!e)return;const m=mmGet(e);
  if(mmLinkMode&&mmSel&&mmSel!==id){const dup=(m.links||[]).some(l=>(l.a===mmSel&&l.b===id)||(l.a===id&&l.b===mmSel));
    if(!dup)m.links=(m.links||[]).concat([{a:mmSel,b:id}]);mmLinkMode=0;edNow();store('nb',nb)}
  mmSel=id;renderNb()}
function mmAdd(){const e=mmCur();if(!e)return;const m=mmGet(e);
  if(m.nodes.length>=200)return toast('خلاص كفاية عقد');
  const n={id:mmId(),txt:'نقطة جديدة',x:null,y:null};m.nodes.push(n);mmLayout(m);
  const from=mmSel&&m.nodes.some(x=>x.id===mmSel)?mmSel:((m.nodes.find(x=>x.root)||{}).id);
  if(from){m.links=m.links||[];if(!m.links.some(l=>(l.a===from&&l.b===n.id)||(l.a===n.id&&l.b===from)))m.links.push({a:from,b:n.id})}
  mmSel=n.id;edNow();store('nb',nb);renderNb();setTimeout(()=>mmEdit(),80)}
function mmDel(){const e=mmCur();if(!e)return;const m=mmGet(e);
  if(!mmSel)return toast('دوس على عقدة تختارها الأول');
  const n=m.nodes.find(x=>x.id===mmSel);if(!n)return;
  if(n.root)return toast('عقدة الدرس مش بتتمسح');
  m.nodes=m.nodes.filter(x=>x.id!==mmSel);m.links=(m.links||[]).filter(l=>l.a!==mmSel&&l.b!==mmSel);
  mmSel=null;edNow();store('nb',nb);renderNb()}
function impEdit(){const e=nb.find(x=>x.id===nbOpen);const el=$('impTxt');if(!e||!el)return;
  if(!e.imp)el.textContent='';el.contentEditable='true';el.focus();
  try{const r=document.createRange();r.selectNodeContents(el);const sl=getSelection();sl.removeAllRanges();sl.addRange(r)}catch(x){}
  const fin=()=>{el.contentEditable='false';e.imp=(el.textContent||'').trim();e.ed=1;store('nb',nb);renderNb()};
  el.addEventListener('blur',fin,{once:true})}
function mmLinkStart(){if(!mmSel)return toast('دوس على عقدة تختارها الأول');
  mmLinkMode=mmLinkMode?0:1;const b=$('mmLinkBtn');if(b)b.classList.toggle('on',!!mmLinkMode);
  const h=$('mmhint');if(h)h.textContent=mmLinkMode?'دوس على العقدة التانية عشان توصّلهم':'دوس على أي عقدة تختارها، وبعدين استخدم الزرار: تضيف تحتها، تربطها، أو تمسحها.'}
function mmEdit(){const cv=$('mm');if(!cv)return;const e=mmCur();if(!e)return;const m=mmGet(e);
  const id=mmSel||((m.nodes.find(n=>n.root)||{}).id);if(!id)return;
  const el=cv.querySelector('.mmn[data-id="'+id+'"]');if(!el)return;
  el.contentEditable='true';el.focus();
  try{const r=document.createRange();r.selectNodeContents(el);const sl=getSelection();sl.removeAllRanges();sl.addRange(r)}catch(x){}
  const fin=()=>{el.contentEditable='false';const t=(el.textContent||'').trim(),n=m.nodes.find(x=>x.id===id);
    if(n){if(t)n.txt=t;else if(!n.root)m.nodes=m.nodes.filter(x=>x.id!==id)}
    e.ed=1;store('nb',nb);renderNb()};
  el.addEventListener('blur',fin,{once:true})}
const CHDEF=(window.SEED_CHAPTERS||[]);
const CHORD={'الأول':1,'الاول':1,'الثاني':2,'الثانى':2,'الثالث':3,'الرابع':4,'الخامس':5,'السادس':6,'السابع':7,'الثامن':8,'التاسع':9,'العاشر':10,'الحادي عشر':11,'الحادى عشر':11,'الثاني عشر':12,'الثانى عشر':12,'الثالث عشر':13,'الرابع عشر':14,'الخامس عشر':15,'السادس عشر':16,'السابع عشر':17,'الثامن عشر':18,'التاسع عشر':19,'العشرون':20};
function lesNum(t){const m=String(t||'').match(/(?:الدرس|المحاضرة)\s+(\d+|[^\s:،]+(?:\s+[^\s:،]+)?)/);if(!m)return 0;const dg=parseInt(m[1],10);if(dg)return dg;const a=m[1].trim();if(CHORD[a])return CHORD[a];return CHORD[a.split(/\s+/)[0]]||0}
function lessonNum(e){const s=String((e&&e.lesson)||'');if(/^\s*الدرس التمهيدي/.test(s))return 0;if(/\(الوحدة الثانية\)/.test(s)){const n2=lesNum(s);if(n2>0)return 100+n2}const m=s.match(/^\s*م\s*(\d+)/);if(m)return parseInt(m[1],10);const n=lesNum(s);return n>0?n:9999}
function chapterOf(e){if(!e)return '';if(e.ch)return e.ch;const n=lesNum(e.lesson);if(!n)return '';const sb=e.sub||curSub;
  for(let i=0;i<CHDEF.length;i++){const d=CHDEF[i];const ds=(typeof canon==='function')?canon(d.sub):d.sub;if(ds!==sb)continue;const to=(d.to&&d.to>0)?d.to:9999;if(n>=d.from&&n<=to)return d.ch}
  return ''}
function toggleCh(k){if(!k)return;const m=ld('chClosed',[]);const i=m.indexOf(k);if(i>=0)m.splice(i,1);else m.push(k);store('chClosed',m);renderNb()}
function lcardHTML(e,inside,num){return `<div class="lcard${inside?' inside':''}" onclick="nbOpen=${e.id};renderNb()"><span class="lnum">${num||e.__i+1}</span><span class="lname">${esc(e.lesson)}</span>${e.sum||e.imp?'':'<em class="lch">افتح وابدأ</em>'}<span class="lar">‹</span></div>`}
function partNo(e){const m=String((e&&e.lesson)||'').match(/[—–-]\s*(?:الجزء|جزء)\s*([\d٠-٩]+)/);if(!m)return 0;return parseInt(m[1].replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)),10)||0}
function grpOf(e){const s=String((e&&e.lesson)||'');if(!partNo(e))return '';let b=s.replace(/\s*[—–-]\s*(?:الجزء|جزء)\s*[\d٠-٩]+.*$/,'').trim();b=b.replace(/^(.*:\s*الدولة)\s+وتعريفها وخصائصها$/,'$1');return b}
function grpName(k){const m=k.match(/^[^:]*(?:\([^)]*\))?:\s*(.+)$/);return m?m[1]:k}
function toggleGrp(k){if(!k)return;const m=ld('grpOpen',[]);const i=m.indexOf(k);if(i>=0)m.splice(i,1);else m.push(k);store('grpOpen',m);renderNb()}
function lcardsHTML(arr,inside){const g={};arr.forEach(e=>{const k=grpOf(e);if(k){(g[k]=g[k]||[]).push(e)}});const open=ld('grpOpen',[]);const done={};let out='';
  arr.forEach(e=>{const k=grpOf(e);if(!k||g[k].length<2){out+=lcardHTML(e,inside);return}
    if(done[k])return;done[k]=1;const ps=g[k].slice().sort((a,b)=>partNo(a)-partNo(b));const key=curSub+'|'+k;const isOpen=open.indexOf(key)>-1;const n=ps.length;
    out+=`<div class="chrow" data-k="${esc(key)}" onclick="toggleGrp(this.dataset.k)"><span class="cico"></span><span class="cname">${esc(grpName(k))}</span><span class="ccnt">${n===2?'جزئين':n+' أجزاء'}</span><span class="car">${isOpen?'⌄':'‹'}</span></div>`;
    if(isOpen)out+=ps.map(p=>lcardHTML(p,true,partNo(p))).join('')});
  return out}
function nbNodeTxt(t){
  var s0=String(t==null?'':t);
  if(s0.indexOf('\n')>=0){var ls=s0.split('\n');return '<b class="wl1">'+esc(ls[0])+'</b>'+ls.slice(1).map(function(x){return '<div class="wl2">'+esc(x)+'</div>'}).join('')}
  if(curSub!=='إنجليزي')return esc(t);
  const parts=String(t||'').split('•').map(function(x){return x.trim()}).filter(function(x){return x.length});
  if(parts.length<2)return esc(t);
  return parts.map(function(p){
    const m=p.match(/^مثال\s*:?\s*([\s\S]*)$/);
    if(m)return '<div class="nbl ex"><span class="exl">مثال</span><span class="exs" dir="ltr">'+esc(m[1])+'</span></div>';
    return '<div class="nbl">'+esc(p)+'</div>';
  }).join('');
}
function nbJumpBar(e){
  if(curSub!=='إنجليزي')return '';
  let m;try{m=mmGet(e)}catch(err){return ''}
  const ns=(m&&m.nodes)||[];
  const secs=ns.filter(function(n){return n&&n.k==='b'});
  if(secs.length<2)return '';
  return '<div class="jbar">'+secs.map(function(n){
    const t=String(n.txt||'').replace(/\s+/g,' ');
    const lbl=t.length>26?t.slice(0,26)+'…':t;
    return '<button class="jch" onclick="mmJump(\''+n.id+'\')">'+esc(lbl)+'</button>';
  }).join('')+'</div>';
}
function mmJump(id){
  const el=document.querySelector('.mmn[data-id="'+id+'"]');
  if(!el)return;
  const y=el.getBoundingClientRect().top+window.scrollY-130;
  window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
}
function renderNb(){const el=$('nbList');if(!el)return;
  const ENR={words:1,grammar:2,method:3,essay:4,drill:5},enk=x=>{const m=/^en-u(\d)-([a-z]+)/.exec(x.seed||'');return m?[+m[1],ENR[m[2]]||9]:null};
  const l=nb.filter(x=>x.sub===curSub).sort((a,b)=>{const ka=enk(a),kb=enk(b);if(ka&&kb)return (ka[0]-kb[0])||(ka[1]-kb[1]);const na=lessonNum(a),nbb=lessonNum(b);if(na!==nbb)return na-nbb;return (a.at||0)-(b.at||0)});
  if(nbOpen){const e=nb.find(x=>x.id===nbOpen);
    if(!e){nbOpen=null}
    else{const i=l.findIndex(x=>x.id===nbOpen)+1;if(window.nbPlainPage&&/^en-u\d-(words|grammar)-simple$/.test(e.seed||'')){el.innerHTML=nbPlainPage(e,i);return}
      el.innerHTML=`<div class="card"><div class="row" style="flex-wrap:nowrap;margin:0"><button class="ghost" style="flex:0 0 auto" onclick="nbOpen=null;renderNb()">→ رجوع</button><span class="mut" style="flex:1;text-align:center">الدرس ${i}</span><button class="ghost" style="flex:0 0 auto" onclick="nbLoad(${e.id})">✏️</button></div> <h2 style="margin:14px 0 2px;line-height:1.6">${esc(e.lesson)}</h2> <div class="blbl">خريطة الدرس ${curSub==='إنجليزي'?'':`<span style="float:left"><button class="mmb" onclick="rmToggle()">${rmViewMode()==='radial'?'الخريطة القديمة':'خريطة دائرية'}</button></span>`}</div>${nbJumpBar(e)}
        ${rmViewMode()==='radial'?rmSVG(e):`<div class="mmwrap"><div class="mmbar"><button class="mmb" onclick="mmAdd()">＋ عقدة</button><button class="mmb" id="mmLinkBtn" onclick="mmLinkStart()">وصّل</button><button class="mmb" onclick="mmDel()">🗑 امسح</button><button class="mmb" onclick="mmEdit()">✏️ اكتب</button></div> <div class="mm" id="mm"><svg class="mmlinks" id="mmlinks"></svg>${mmGet(e).nodes.map(n=>`<div class="mmn${n.root?' root':''}${mmSel===n.id?' sel':''} k-${n.k||'t'}" data-id="${n.id}" style="left:${n.x==null?'50%':n.x+'px'};top:${n.y==null?'50%':n.y+'px'}">${nbNodeTxt(n.txt)}</div>`).join('')}</div> <div class="mmhint" id="mmhint">دوس على أي عقدة تختارها، وبعدين استخدم الزرار: تضيف تحتها، تربطها، أو تمسحها.</div></div>`}
        <div class="rule"></div> <div class="imp"><div class="ilbl">⭐ المستر قال مهم <span style="cursor:pointer;float:left" onclick="impEdit()">✏️</span></div><div class="itxt" id="impTxt">${e.imp?esc(e.imp):'<span class="mut">دوس ✏️ واكتب اللي المستر قال عليه</span>'}</div></div> <div class="row" style="margin-top:14px"><button class="ghost" style="width:100%" onclick="nbDel(${e.id})">🗑 امسح الدرس</button></div></div>`;
      mmBind();rmApply();return}}
  const plan=[];tasks.filter(t=>t.rep==='weekly'&&!t.tch).forEach(t=>{const ti=String(t.title),s0=canon(ti.split('·')[0].trim()),les=ti.split('·').slice(1).join('·').trim()||ti;
    if(s0===curSub&&!l.some(x=>x.lesson===les)&&!plan.includes(les))plan.push(les)});
  l.forEach((e,i)=>{e.__i=i});
  const chapters=[],byCh={};
  l.forEach(e=>{const c=chapterOf(e);if(!c)return;if(chapters.indexOf(c)<0){chapters.push(c);byCh[c]=[]}byCh[c].push(e)});
  const closed=ld('chClosed',[]);
  let listHTML='';
  listHTML+=lcardsHTML(l.filter(e=>!chapterOf(e)),false);
  if(chapters.length){
    chapters.forEach(c=>{const k=curSub+'|'+c;const shut=closed.indexOf(k)>-1;
      listHTML+=`<div class="chrow" data-k="${esc(k)}" onclick="toggleCh(this.dataset.k)"><span class="cico"></span><span class="cname">${esc(c)}</span><span class="ccnt">${byCh[c].length===1?'درس واحد':byCh[c].length===2?'درسين':byCh[c].length+' دروس'}</span><span class="car">${shut?'‹':'⌄'}</span></div>`;
      if(!shut)listHTML+=lcardsHTML(byCh[c],true)});
  } else listHTML=lcardsHTML(l,false);
  el.innerHTML=(l.length||plan.length)?listHTML
    +plan.map(p=>`<div class="lcard plan" data-les="${esc(p)}" onclick="nbOpenPlanned(this.dataset.les)"><span class="lnum">•</span><span class="lname">${esc(p)}</span><em class="lch">من الخطة</em><span class="lar">‹</span></div>`).join('')
    :'<div class="card"><div class="mut">لسه مفيش دروس في المادة دي. ضيف أول درس من تحت.</div></div>'}
function nbOpenPlanned(les){let e=nb.find(x=>x.sub===curSub&&x.lesson===les);
  if(!e){e={id:Date.now(),sub:curSub,lesson:les,sum:'',imp:'',at:Date.now()};nb.push(e);store('nb',nb)}
  nbOpen=e.id;mmSel=null;renderNb();window.scrollTo(0,0)}
function nbNew(){nbEdit=null;nbClear();const c=$('nbFormCard');if(c){c.style.display='block';c.scrollIntoView({block:'center'})}$('nbLes').focus()}
function nbClear(){['nbLes'].forEach(id=>{const e=$(id);if(e)e.value=''});nbEdit=null;const t=$('nbFormTitle');if(t)t.textContent='＋ درس جديد'}
function nbLoad(id){const e=nb.find(x=>x.id===id);if(!e)return;nbEdit=id;const c=$('nbFormCard');if(c)c.style.display='block';$('nbLes').value=e.lesson||'';$('nbFormTitle').textContent='✏️ تعديل الدرس';if(c)c.scrollIntoView({block:'center'})}
function nbCancel(){const c=$('nbFormCard');if(c)c.style.display='none';nbClear();toast('اتلغى')}
function nbSave(){const les=$('nbLes').value.trim();if(!les)return toast('اكتب اسم الدرس');
  let id=nbEdit;
  if(nbEdit){const i=nb.findIndex(x=>x.id===nbEdit);if(i>=0)nb[i]=Object.assign({},nb[i],{lesson:les,ed:1})}
  else{id=Date.now();nb.push({id:id,sub:curSub,at:Date.now(),lesson:les,sum:'',imp:''})}
  store('nb',nb);nbOpen=id;nbClear();const c=$('nbFormCard');if(c)c.style.display='none';renderNb();renderErr();toast('افتح الخريطة وابدأ')}
function nbDel(id){if(!confirm('تمسح الدرس ده؟'))return;nb=nb.filter(x=>x.id!==id);store('nb',nb);nbOpen=null;renderNb();renderErr();toast('اتمسح')}
function addSubj(){const n=$('nSubj').value.trim();if(!n)return toast('اكتب اسم المادة');if(!subjects.includes(n)){subjects.push(n);store('subjects',subjects)}$('nSubj').value='';renderErr();toast('اتعمل فولدر '+n)}
function openSubj(n){curSub=n||null;nbOpen=null;mmSel=null;mmLinkMode=0;const c=$('nbFormCard');if(c)c.style.display='none';renderErr();window.scrollTo(0,0)}
function delSubj(){if(!confirm('تمسح مادة '+curSub+' وكل دروسها؟'))return;errs=errs.filter(e=>e.sub!==curSub);subjects=subjects.filter(x=>x!==curSub);store('errs',errs);store('subjects',subjects);openSubj(null)}
function addErr(){const q=$('eQ').value.trim();if(!curSub||!q)return toast('اكتب السؤال');errs.push({sub:curSub,q,a:$('eA').value.trim(),at:Date.now()});store('errs',errs);$('eQ').value='';$('eA').value='';$('ocrSt').textContent='';$('aiFix').style.display='none';renderErr();toast('اتحفظت ✔')}
function delE(at){errs=errs.filter(e=>e.at!==at);store('errs',errs);renderErr()}
function randErr(){const l=errs.filter(e=>e.sub===curSub);if(!l.length){$('randBox').innerHTML='<div class="mut">مفيش أخطاء لسه</div>';return}const e=l[Math.floor(Math.random()*l.length)];$('randBox').innerHTML=`<div class="item" style="display:block"><div style="margin:6px 0;white-space:pre-wrap">${esc(e.q)}</div><button class="ghost" onclick="this.nextElementSibling.style.display='block';this.style.display='none'">اكشف الإجابة</button><div style="display:none;color:var(--c2);white-space:pre-wrap">${esc(e.a||'مفيش إجابة مسجلة')}</div></div>`}

// ---------- remote control (control.json in the repo)
const SEED=(window.SEED_HIST||null);
const APP_BUILD='4:05';
const BUILD='build '+APP_BUILD;
try{const _bs=document.getElementById('buildLine');if(_bs&&!_bs.textContent)_bs.textContent=BUILD}catch(e){}
let ctlDone=ld('ctlDone',[]);
const hid=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%1000000007;return h};
function edNow(){const e=nb.find(function(x){return x&&x.id===nbOpen});if(e)e.ed=1}

function mmNorm(t){return String(t||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[إأآا]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0600-\u06FF0-9A-Za-z]+/g,' ').trim().toLowerCase()}
function mmScore(a,b){a=mmNorm(a);b=mmNorm(b);if(!a||!b)return 0;if(a===b)return 1;
  const A=a.split(' ').filter(Boolean),B=b.split(' ').filter(Boolean);if(!A.length||!B.length)return 0;
  const bs={};B.forEach(function(w){bs[w]=1});let hit=0;A.forEach(function(w){if(bs[w])hit++});
  return hit/Math.max(A.length,B.length)}
function migrateNotes(lid,oldNodes,newNodes){
  try{
    const oldTxt={};(oldNodes||[]).forEach(function(n){if(n&&n.id!=null)oldTxt[String(n.id)]=String(n.txt||'')});
    const byId={};(newNodes||[]).forEach(function(n){byId[String(n.id)]=n});
    const rootN=(newNodes||[]).filter(function(n){return n&&n.root})[0]||(newNodes||[])[0];
    const keys=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&(k.indexOf('mmtxt:'+lid+':')===0||k.indexOf('mmbox:'+lid+':')===0))keys.push(k)}
    let moved=0,orph=0;
    keys.forEach(function(k){
      const isBox=k.indexOf('mmbox:')===0;
      const head=(isBox?'mmbox:':'mmtxt:')+lid+':';
      const rest=k.slice(head.length);const nid=rest.split('#')[0];
      if(byId[nid])return;
      const val=localStorage.getItem(k);if(val==null){localStorage.removeItem(k);return}
      const otxt=oldTxt[nid]||'';
      let best=null,bs=0;
      (newNodes||[]).forEach(function(n){const sc=mmScore(otxt,n.txt);if(sc>bs){bs=sc;best=n}});
      if(best&&bs>=0.55){
        const suffix=(!isBox&&rest.indexOf('#')>-1)?('#'+rest.split('#')[1]):'';
        const nk=head+best.id+suffix;
        if(localStorage.getItem(nk)==null){localStorage.setItem(nk,val);moved++}
        else if(isBox){try{const a=JSON.parse(localStorage.getItem(nk)||'[]');const b=JSON.parse(val||'[]');localStorage.setItem(nk,JSON.stringify(a.concat(b)));moved++}catch(e){}}
        localStorage.removeItem(k);
      }else{
        if(!rootN){return}
        const rk=head+rootN.id+((!isBox)?'#0':'');
        if(isBox){
          let arr=[];try{arr=JSON.parse(localStorage.getItem(rk)||'[]')}catch(e){arr=[]}
          try{const add=JSON.parse(val||'[]');(Array.isArray(add)?add:[]).forEach(function(o){arr.push({t:'[من النسخة القديمة] '+String((o&&o.t)||o||'')})})}catch(e){arr.push({t:'[من النسخة القديمة] '+String(val)})}
          localStorage.setItem(rk,JSON.stringify(arr));
        }else{
          const prev=localStorage.getItem(rk);
          localStorage.setItem(rk,(prev?prev+'\n':'')+'[من النسخة القديمة] '+String(val));
        }
        localStorage.removeItem(k);orph++;
      }
    });
    return {moved:moved,orph:orph};
  }catch(e){return {err:String(e)}}
}

function seedLesson(){
  try{
    const raw=window.SEED_HIST;
    const list=(raw?(Array.isArray(raw)?raw:[raw]):[]);
    const rIds=window.SEED_RETIRED_IDS||[];
    const rLes=window.SEED_RETIRED||[];
    let changed=false;
    const before=nb.length;
    nb=nb.filter(function(x){if(!x)return false;
      if(rIds.indexOf(x.id)>-1)return false;
      if((window.SEED_SUPERSEDED||[]).indexOf(x.id)>-1&&!x.ed)return false;
      if(rLes.indexOf(x.lesson)>-1)return false;
      return true});
    if(nb.length!==before)changed=true;
    list.forEach(function(S){
      if(!S||(!S.map&&!S.mm))return;
      const ex=nb.find(function(x){return x&&x.id===S.id});
      if(ex){
        if(S.sv&&ex.sv!==S.sv&&!ex.ed){
          const sb2=(typeof canon==='function')?canon(S.sub):S.sub;
          ex.sub=sb2;ex.lesson=S.lesson;ex.sum=S.sum||'';ex.imp=S.imp||'';ex.ch=S.ch||'';
          const _oldN=(ex.map&&ex.map.nodes)||[];
          if(S.map)ex.map=mmImport(S.map,S.lesson);if(S.mm)ex.mm=S.mm;ex.sv=S.sv;
          try{migrateNotes(ex.id,_oldN,ex.map&&ex.map.nodes)}catch(e4){}
          if(subjects.indexOf(sb2)<0){subjects.push(sb2);store('subjects',subjects)}
          changed=true;
        }
        return;
      }
      const sb=(typeof canon==='function')?canon(S.sub):S.sub;
      if(subjects.indexOf(sb)<0){subjects.push(sb);store('subjects',subjects);changed=true}
      nb.push({id:S.id,at:Date.now(),seed:S.key,sv:S.sv,sub:sb,lesson:S.lesson,sum:S.sum||'',imp:S.imp||'',ch:S.ch||'',map:(S.map?mmImport(S.map,S.lesson):{nodes:[{id:'r',txt:S.lesson||'',root:1,x:null,y:null,auto:1,k:'t'}],links:[],src:''}),mm:S.mm||null});
      changed=true;
    });
    const shipId={};(list||[]).forEach(function(S){if(S&&S.key)shipId[S.key]=S.id});
    (function(){const seen={};let nd=0;nb=nb.filter(function(x){if(!x||!x.seed)return true;const want=shipId[x.seed];if(want&&x.id!==want){nd++;return false}if(seen[x.seed]){nd++;return false}seen[x.seed]=1;return true});if(nd)changed=true})();
    if(changed)store('nb',nb);
    try{renderNb();fillSubs();renderErr()}catch(e2){console.error('seed render',e2)}
  }catch(e){console.error('seed failed',e)}
}
async function applyControl(manual){
  try{
    const r=await fetch('control.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;
    const c=await r.json();const ops=(c.ops||[]).filter(o=>o.id&&!ctlDone.includes(o.id));
    if(!ops.length){if(manual)toast('مفيش تحديثات جديدة');return}
    let nT=0,dT=0,nE=0,dE=0;
    ops.forEach(o=>{try{
      const m=x=>o.match==='*'||(o.match&&String(x).includes(o.match));
      if(o.op==='addTask'&&o.title){tasks.push({id:hid(o.id)+0.5,title:o.title,time:/^\d{1,2}:\d{2}$/.test(o.time||'')?o.time.padStart(5,'0'):'17:00',rep:o.dow!=null?'weekly':o.rep==='daily'?'daily':'once',dow:o.dow,date:o.dow!=null?nextDate(o.dow):(o.date||todayK()),done:{},nt:o.notime?1:0,dur:o.dur,ctl:o.id});nT++}
      else if(o.op==='deleteTask'){const b=tasks.length;tasks=tasks.filter(x=>x.daily||(x.tch&&!o.tch)||!m(x.title));dT+=b-tasks.length}
      else if(o.op==='doneTask'){const dk=o.date||todayK();let c=0;tasks.forEach(x=>{if(!x.daily&&m(x.title)){x.done[dk]=1;c++}});nT+=c}
      else if(o.op==='addMistake'&&o.sub&&o.q){if(!subjects.includes(o.sub))subjects.push(o.sub);errs.push({sub:o.sub,q:o.q,a:o.a||'',at:Date.now()+nE});nE++}
      else if(o.op==='deleteMistake'){const b=errs.length;errs=errs.filter(e=>!((!o.sub||e.sub===o.sub)&&(o.match==='*'||m(e.q)||m(e.a))));dE+=b-errs.length}
      else if(o.op==='addTeacher'&&o.dow!=null&&o.teacher){const tm=/^\d{1,2}:\d{2}$/.test(o.time||'')?o.time.padStart(5,'0'):'';tasks.push({id:hid(o.id)+0.5,title:(o.subject||'درس')+' · '+o.teacher,time:tm||'09:00',rep:'weekly',dow:o.dow,date:nextDate(o.dow),done:{},nt:tm?0:1,tch:1,ctl:o.id});nT++}
      else if(o.op==='addBacklog'&&o.sub&&o.title){bl.push({id:(Date.now()+bl.length)%1e9,sub:o.sub,title:o.title,h:o.h||1.75,big:o.big?1:0,n:o.n==null?null:o.n,done:0});store('bl',bl);renderBl()}
      else if(o.op==='deleteBacklog'){bl=bl.filter(x=>!(o.match==='*'||(x.sub+' '+x.title).includes(o.match)));store('bl',bl);renderBl()}
      else if(o.op==='setExam'&&/^\d{4}-\d\d-\d\d$/.test(o.date||'')){exam=o.date;store('exam',exam)}
      else if(o.op==='setNote'){note=typeof o.note==='string'?o.note:'';store('note',note)}
      else if(o.op==='addEntry'&&o.sub&&o.lesson){const sb=canon(o.sub),i=nb.findIndex(x=>x.sub===sb&&x.lesson===o.lesson),rec={sub:sb,lesson:o.lesson};
        if(typeof o.sum==='string')rec.sum=o.sum;if(typeof o.imp==='string')rec.imp=o.imp;
        if(o.map&&Array.isArray(o.map.nodes)&&o.map.nodes.length){rec.map=mmImport(o.map,o.lesson)}
        if(i>=0)nb[i]=Object.assign({},nb[i],rec);else nb.push(Object.assign({id:Date.now()+nb.length,at:Date.now(),sum:'',imp:''},rec));
        if(!subjects.includes(sb))subjects.push(sb);}
      else if(o.op==='addSubject'&&o.sub&&!subjects.includes(o.sub))subjects.push(o.sub);
      else if(o.op==='deleteSubject'&&o.sub){subjects=subjects.filter(x=>x!==o.sub);errs=errs.filter(e=>e.sub!==o.sub)}
      ctlDone.push(o.id)}catch(e){console.error("op failed",o&&o.id,e);window.CTL_ERR=(window.CTL_ERR||0)+1}});
    blMig();store('ctlDone',ctlDone);store('tasks',tasks);store('errs',errs);store('subjects',subjects);store('nb',nb);
    renderTasks();renderNoteSlots();renderErr();renderStats();syncPush();
    try{renderNb();fillSubs();renderErr()}catch(e2){console.error('render after control',e2)}
    window.CTL_STATUS='تم تطبيق '+ops.length+' تحديث · '+BUILD;const bs=document.getElementById('buildLine');if(bs)bs.textContent=window.CTL_STATUS;
    toast('اتحدّث من المساعد: +'+nT+' مهمة، -'+dT+' مهمة'+(nE||dE?'، أخطاء +'+nE+' -'+dE:''));
  }catch(e){console.error('control.json apply failed',e);window.CTL_STATUS='فشل تطبيق التحديث · '+BUILD+' · '+e.message;
    const bs=document.getElementById('buildLine');if(bs)bs.textContent=window.CTL_STATUS}
}
function todayPend(){const tk=todayK();return tasks.filter(dueToday).sort((a,b)=>a.time.localeCompare(b.time)).filter(x=>!x.done[tk])}
const clean=t=>t.replace(/\s*\(.*?\)\s*/g,' ').replace(/:/g,'،');
const joinAr=a=>a.length<2?a.join(''):a.slice(0,-1).join('، ')+' و'+a[a.length-1];
function sayDay(){const l=todayPend();speak(l.length?'يا مصطفى، النهارده عليك '+joinAr(l.map(x=>clean(x.title)))+'. ما تنساش.':'يا مصطفى، مفيش حاجة عليك النهارده. ربنا يوفقك.')}
function sayNext(){const l=todayPend(),n=new Date(),hm=pad(n.getHours())+':'+pad(n.getMinutes());const nx=l.find(x=>x.nt)||l.find(x=>x.time>=hm)||l[0];speak(nx?'يا مصطفى، عليك دلوقتي '+clean(nx.title):'خلصت كل حاجة النهارده، شاطر يا مصطفى')}
function muteUi(){$('muteBtn').textContent=ld('mute',0)?'🔇 القراءة الصبح: مقفولة':' القراءة الصبح: شغالة'}
function toggleMute(){store('mute',ld('mute',0)?0:1);muteUi()}
let nud=ld('nud',['10:00','12:30','15:15']);
function nudgeTime(x,k){const l=tasks.filter(t=>t.nt&&!t.tch&&dueOn(t,k)).sort((p,q)=>p.time.localeCompare(q.time));const i=Math.max(0,l.findIndex(t=>t.id===x.id));return nud[Math.min(i,nud.length-1)]}
function setNud(i,v){if(!/^\d{2}:\d{2}$/.test(v))return;nud[i]=v;store('nud',nud);nudUi();syncPush();toast('اتغيّر وقت التنبيه')}
function nudUi(){['n0','n1','n2'].forEach((id,i)=>{const e=$(id);if(e){e.value=nud[i];$(id+'t').textContent=fmt12(nud[i])}})}
let td=ld('td',{});
function TD(){const k=todayK();if(!td[k]){td[k]={p:{},m:{},w:0,x:{}};Object.keys(td).forEach(d=>{if(d<dkey(new Date(Date.now()-40*864e5)))delete td[d]});store('td',td)}return td[k]}
function tdTog(g,key){const o=TD();o[g][key]=o[g][key]?0:1;store('td',td);renderToday()}
function tdW(d){const o=TD();o.w=Math.max(0,Math.min(20,(o.w||0)+d));store('td',td);renderToday()}
let vOff=0;
function viewD(){const d=new Date();d.setDate(d.getDate()+vOff);return d}
function viewK(){return dkey(viewD())}
function tdBackToday(){vOff=0;renderToday();window.scrollTo(0,0)}
function vAdvance(){const cur=viewK();const L0=tasks.filter(t=>dueOn(t,cur)&&!t.tch);if(!L0.length||!L0.every(t=>t.done[cur]))return;
  for(let j=vOff+1;j<=vOff+14;j++){const d=new Date();d.setDate(d.getDate()+j);const k=dkey(d);if(tasks.some(t=>dueOn(t,k)&&!t.tch)){vOff=j;renderToday();window.scrollTo(0,0);toast('خلصت اليوم، دخلنا '+(j===1?'بكره':DN[d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1)));return}}
  toast('خلصت كل المهام الجاية')}
function tdTask(id){const x=tasks.find(a=>a.id==id);if(!x)return;const k=viewK();x.done[k]=!x.done[k];saveT();
  if(x.done[k]){const L=tasks.filter(t=>dueOn(t,k)&&!t.tch);if(L.length&&L.every(t=>t.done[k]))setTimeout(vAdvance,900)}}
function greetWord(){const h=new Date().getHours();return h<12?'صباح الخير يا مصطفى':h<18?'مساء الخير يا مصطفى':'سهرة سعيدة يا مصطفى'}
let habOpen=0;
function renderToday(){const el=$('todayPage');if(!el)return;const o=TD(),tk=viewK(),n=viewD(),t=todayTimes(),nx=typeof nextPrayer==='function'?nextPrayer():null;
  const L=tasks.filter(x=>dueOn(x,tk)).filter(x=>!x.tch).sort((a,b)=>a.time.localeCompare(b.time));
  const left=L.filter(x=>!x.done[tk]),next=left[0];
  const dots=L.length?L.map(x=>`<i class="dot${x.done[tk]?' f':''}"></i>`).join(''):'<i class="dot f"></i>';
  const rowT=x=>`<div class="trow${x.done[tk]?' done':''}${x===next?' nxt':''}" onclick="tdTask(${x.id})"><span class="tk">${x.done[tk]?'✓':''}</span><span class="tx">${esc(x.title)}${x===next?'<em class="nx">الجاي</em>':''}</span><span class="tt">${x.nt?'مرن':fmt12(x.time)}</span></div>`;
  const pray=nx?`<div class="qrow"><span> الصلاة الجاية</span><b>${NAMES[nx.n]} · ${fmt12(pad(nx.at.getHours())+':'+pad(nx.at.getMinutes()))}</b></div>`
    :`<div class="qrow"><span> الصلاة</span><b>${t?'المواقيت محمّلة':'لسه المواقيت مش محمّلة'}</b></div>`;
  const pd=Object.keys(NAMES).map(p=>`<div class="chip${o.p[p]?' on':''}" onclick="tdTog('p','${p}')">${NAMES[p]}${t?' '+fmt12(t[p]):''}</div>`).join('');
  const w=o.w||0;
  const habits=[['q','📚 ورد'],['s','😴 نمت بدري'],['e',' رياضة']].map(([k,l])=>`<div class="chip${o.x[k]?' on':''}" onclick="tdTog('x','${k}')">${l}</div>`).join('');
  const meals=[['b','فطار'],['l','غدا'],['d','عشا']].map(([k,l])=>`<div class="chip${o.m[k]?' on':''}" onclick="tdTog('m','${k}')">${l}</div>`).join('');
  const dl=exam?Math.ceil((new Date(exam+'T00:00:00')-new Date())/864e5):null;
  el.innerHTML=`<div class="hi"><div style="flex:1"><div class="greet">${greetWord()}</div><div class="dt">${vOff===1?'بكره · ':''}${DN[n.getDay()]} ${n.getDate()}/${n.getMonth()+1}${vOff>0?' <span class="vback" onclick="tdBackToday()">‹ رجوع للنهارده</span>':''}</div><div class="dots" style="margin-top:9px">${dots}</div></div></div>
  ${L.length?`<div class="sect">${vOff>0?'دروس '+(vOff===1?'بكره':DN[n.getDay()]):'دروس النهاردة'}</div><div class="list">${L.map(rowT).join('')}</div>`:`<div class="now calm"><div class="nowlbl">يوم فاضي</div><div class="nowt">مفيش دروس النهارده</div><div class="nowtm">استريح، أو ضيف مهامك من الجدول.</div></div>`}
  ${L.length&&!left.length?'<div class="alldone">خلصت كل دروس النهارده 👌</div>':''}
  ${vOff>0?'':pray}
  ${vOff>0?'':''}<details class="fold2"${vOff>0?' hidden':''}${habOpen?' open':''} ontoggle="habOpen=this.open?1:0"><summary>الصلوات والحاجات الصغيرة</summary><div class="chips" style="margin-top:12px">${pd}</div><div class="sect2">حاجات صغيرة</div><div class="chips">${habits}</div><div class="sect2">الأكل</div><div class="chips">${meals}</div><div class="sect2">من المتراكم</div>${blSuggest()}<div class="sect2">مية · ${w} من 8</div><div class="chips"><div class="chip" onclick="tdW(-1)">−</div><div class="chip" onclick="tdW(1)">+ كوباية</div></div></details> ${noteCard()}<div class="foot">${dl!==null&&dl>0?'باقي '+dl+' يوم على الامتحان · ':''}${streak()} يوم ورا بعض</div>`;
}
function renderProg(){const el=$('progPage');if(!el)return;
  const wk=tasks.filter(x=>x.rep==='weekly'&&!x.tch);
  const subAll=[...new Set([...(subjects||[]),...(bl||[]).map(x=>x.sub||''),...errs.map(e=>e.sub||''),...wk.map(x=>String(x.title).split('·')[0].trim())].map(canon))].filter(Boolean);
  const sub=subAll.map(s=>{const l=wk.filter(x=>[s,...(ALIAS[s]||[])].some(a=>x.title.includes(a))),dn=l.filter(x=>Object.values(x.done||{}).some(Boolean)).length,er=errs.filter(e=>e.sub===s||(s==='فرنساوي'&&e.sub==='فرنسي')).length;return{s,t:l.length,dn,er}});
  const d7=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5),k=dkey(d);return{n:SH[d.getDay()],st:tasks.filter(x=>x.done&&x.done[k]).length,mn:log[k]||0}});
  const mx=Math.max(1,...d7.map(x=>x.st)),mm=Math.max(1,...d7.map(x=>x.mn)),tD=sub.reduce((a,x)=>a+x.dn,0),tT=sub.reduce((a,x)=>a+x.t,0),wm=d7.reduce((a,x)=>a+x.mn,0);
  el.innerHTML=`${examBig()}<div class="card"><h2>📈 تقدمي</h2><div class="pgrid"><div><b>${streak()}</b><span class="mut">يوم متتالي </span></div><div><b>${d7.reduce((a,x)=>a+x.st,0)}</b><span class="mut">مهمة الأسبوع</span></div><div><b>${Math.floor(wm/60)}:${pad(wm%60)}</b><span class="mut">ساعات تركيز</span></div></div></div> <div class="card"><h2>📚 المهام اللي خلصتها (آخر 7 أيام)</h2><div class="bars">${d7.map(d=>`<div><span style="color:var(--c2)">${d.st||''}</span><i style="height:${Math.max(3,d.st*90/mx)}px"></i>${d.n}</div>`).join('')}</div></div> <div class="card"><h2>⏱ دقايق التركيز</h2><div class="bars">${d7.map(d=>`<div><span style="color:var(--c2)">${d.mn||''}</span><i style="height:${Math.max(3,d.mn*90/mm)}px"></i>${d.n}</div>`).join('')}</div></div> <div class="card"><h2>🎓 تقدمك في كل مادة</h2><div class="mut">اللي خلصته من دروس الخطة الأسبوعية (${tD} من ${tT})</div>${sub.map(x=>{const p=x.t?Math.round(x.dn/x.t*100):0;return `<div class="prow"><div class="h"><b>${x.s}</b><span>${x.dn} من ${x.t} · ${p}%</span></div><div class="pb"><i style="width:${p}%"></i></div><div class="mut" style="margin-top:4px">📓 أخطاء متسجلة: ${x.er}</div></div>`}).join('')}</div>`}
let pick=ld('pick',{});
let note=ld('note','');
function noteCard(){return note?`<div class="card" style="border-color:var(--c3)"><div class="mut">📌 قواعد المذاكرة</div><div style="white-space:pre-wrap;margin-top:6px;line-height:1.7">${esc(note)}</div></div>`:''}
function renderNoteSlots(){try{const t=document.getElementById('t-sch');if(t){let d=document.getElementById('noteSlot');if(!d){d=document.createElement('div');d.id='noteSlot';t.insertBefore(d,t.firstChild)}d.innerHTML=noteCard()}}catch(e){}}
function doneY(id,k){const x=tasks.find(a=>a.id==id);if(!x)return;x.done[k]=!x.done[k];saveT()}
function pickBanner(){const p=pick[todayK()];return p?`<div class="card" style="border-color:var(--c3);text-align:center"><div class="mut">⭐ أهم حاجة النهارده</div><b style="font-size:20px">${esc(p)}</b></div>`:''}
function setPick(t){const tm=dkey(new Date(Date.now()+864e5));if(pick[tm]===t)delete pick[tm];else pick[tm]=t;store('pick',pick);renderToday()}
function nightCard(){const tk=todayK(),tm=dkey(new Date(Date.now()+864e5)),o=TD();
  const L=tasks.filter(x=>dueOn(x,tk)&&!x.tch),dn=L.filter(x=>x.done[tk]),left=L.filter(x=>!x.done[tk]),pc=Object.values(o.p).filter(Boolean).length;
  const cand=[...left,...tasks.filter(x=>!x.tch&&dueOn(x,tm)&&x.rep!=='daily')],seen={};
  const chips=cand.filter(x=>!seen[x.title]&&(seen[x.title]=1)).map(x=>`<div class="chip ${pick[tm]===x.title?'on':''}" data-t="${esc(x.title)}" onclick="setPick(this.dataset.t)">${esc(x.title)}</div>`).join('')||'<div class="mut">مفيش حاجة تختارها</div>';
  const night=new Date().getHours()>=20;
  return `<div class="tds">🌙 مراجعة الليل</div><div class="card" style="${night?'border-color:var(--c3)':''}"><div class="pgrid"><div><b>${dn.length}/${L.length}</b><span class="mut">دروس خلصت</span></div><div><b>${pc}/5</b><span class="mut">صلوات</span></div><div><b>${o.w||0}/8</b><span class="mut">مياه</span></div></div>
  ${left.length?`<div class="mut" style="margin-top:10px">لسه ماخلصتش (هتتنقل لبكره): ${left.map(x=>esc(x.title)).join('، ')}</div>`:'<div class="mut" style="margin-top:10px">خلصت كل دروس النهارده، برافو 👏</div>'}
  <div class="mut" style="margin-top:10px">⭐ اختار أهم حاجة لبكره:</div><div class="chips">${chips}</div>${pick[tm]?`<div class="mut">اخترت: <b>${esc(pick[tm])}</b></div>`:''}</div>`}
let bl=ld('bl',null),blSkip=ld('blskip',{});const BLH=1.75;
if(bl){let bc=0;bl.forEach(x=>{const c=canon(x.sub||'');if(c!==x.sub){x.sub=c;bc=1}});if(bc)store('bl',bl)}
if(!bl){bl=[['عربي','محاضرة 1'],['عربي','محاضرة 2'],['عربي','محاضرة 3'],['تاريخ','درس متراكم'],['جغرافيا','درس متراكم 1'],['جغرافيا','درس متراكم 2']].map((a,i)=>({id:i+1,sub:a[0],title:a[1],h:BLH,done:0})).concat([{id:7,sub:'فرنساوي',title:'المنهج كله من الأول',big:1,n:null,done:0},{id:8,sub:'إنجليزي',title:'المنهج كله من الأول',big:1,n:null,done:0}]);store('bl',bl)}
function blMig(){if(ld('mig_bl',0)||!ctlDone.includes('w1-2-1'))return;const T=['عربي: محاضرة 1','عربي: محاضرة 2','عربي: محاضرة 3','تاريخ: درس','جغرافيا: درس 2'];tasks=tasks.filter(x=>!(x.rep==='weekly'&&!x.tch&&T.includes(x.title)));store('tasks',tasks);store('mig_bl',1)}
function blTog(id){const x=bl.find(a=>a.id==id);if(!x)return;if(x.big&&x.n>0){x.n--;if(x.n<=0)x.done=1}else x.done=x.done?0:1;store('bl',bl);renderBl();renderToday()}
function blDel(id){if(!confirm('تمسحها؟'))return;bl=bl.filter(a=>a.id!=id);store('bl',bl);renderBl();renderToday()}
function blSetN(id){const x=bl.find(a=>a.id==id);const n=parseInt(prompt('كام درس/وحدة لسه في '+x.sub+'؟',x.n||''));if(n>0){x.n=n;store('bl',bl);renderBl()}}
function blAdd(){const s=$('blSub').value.trim(),t=$('blT').value.trim();if(!s||!t)return toast('اكتب المادة واسم الدرس');if(!subjects.includes(s)){subjects.push(s);store('subjects',subjects);fillSubs()}bl.push({id:Date.now()%1e9,sub:s,title:t,h:parseFloat($('blH').value)||BLH,done:0});store('bl',bl);renderBl();renderToday()}
function blSum(){const L=bl.filter(x=>!x.big&&!x.done),big=bl.filter(x=>x.big&&!x.done);return{L,big,h:L.reduce((a,x)=>a+(x.h||BLH),0)}}
function blSk(id){const tk=todayK();(blSkip[tk]=blSkip[tk]||[]).push(id);store('blskip',blSkip);renderToday()}
function renderBl(){const el=$('blCard');if(!el)return;const s=blSum(),all=bl.length,dn=bl.filter(x=>x.done).length,subs=[...new Set(bl.map(x=>x.sub))];
  const rw=x=>{const lab=esc(x.title)+(x.big?(x.n?` <span class="mut">· باقي ${x.n}</span>`:' <span class="mut">· منهج كامل (دوس وحدد العدد)</span>'):x.h?` <span class="mut">· حوالي ${x.h} ساعة</span>`:'');
    return `<div class="tdrow ${x.done?'done':''}" onclick="${x.big&&!x.n&&!x.done?`blSetN(${x.id})`:`blTog(${x.id})`}"><div class="ck">${x.done?'✔':''}</div><div class="nm">${lab}</div><div class="tm" onclick="event.stopPropagation();blDel(${x.id})">🗑</div></div>`};
  el.innerHTML=`<h2>📦 التراكمات</h2><div class="mut">كل اللي عليك قديم. علّم ✔ لما تخلّص الحاجة.</div><div class="pgrid" style="margin-top:8px"><div><b>${s.L.length}</b><span class="mut">دروس باقية</span></div><div><b>${Math.round(s.h*10)/10}</b><span class="mut">ساعة تقريبًا</span></div><div><b>${dn}/${all}</b><span class="mut">خلصت</span></div></div>`
  +subs.map(sb=>`<div class="tds">${esc(sb)}</div>`+bl.filter(x=>x.sub===sb).map(rw).join('')).join('')
  +`<div class="tds">＋ ضيف للتراكمات</div><div class="row"><input id="blSub" list="subs" placeholder="المادة"><input id="blH" type="number" step="0.25" placeholder="ساعات (اختياري)"></div><input id="blT" placeholder="اسم الدرس أو المحاضرة"><button style="width:100%" onclick="blAdd()">أضف</button>`}
function blSuggest(){const tk=todayK(),L=tasks.filter(x=>dueOn(x,tk)&&!x.tch&&x.rep!=='daily'),ns=L.length?String(L[0].title).split(':')[0].trim():'';
  const cnt={};bl.filter(x=>!x.done&&!x.big).forEach(x=>cnt[x.sub]=(cnt[x.sub]||0)+1);
  const cand=bl.filter(x=>!x.done&&!x.big&&!(blSkip[tk]||[]).includes(x.id)).sort((a,b)=>((a.sub===ns)-(b.sub===ns))||(cnt[b.sub]-cnt[a.sub])),c=cand[0],s=blSum();
  if(!c)return `<div class="card"><div class="mut">📦 المتراكم: ${s.L.length?'مفيش اقتراح دلوقتي':'خلّصت المتراكم كله 🎉'}</div></div>`;
  return `<div class="card" style="border-color:var(--c2)"><div class="mut">📦 من المتراكم${ns?' · خد مع '+esc(ns)+' الجديدة':''}</div><b style="font-size:18px">${esc(c.sub)}: ${esc(c.title)}</b><div class="mut">باقي في المتراكم ${s.L.length} (حوالي ${Math.round(s.h*10)/10} ساعة)</div><div class="row" style="margin-top:8px"><button onclick="blTog(${c.id})">✔ خلصتها</button><button class="ghost" onclick="blSk(${c.id})">غيّرها</button></div></div>`}
// ---------- init
$('topicTxt').textContent=topic;ntfyUi();renderStats();fillSubs();notifState();renderBl();blMig();draw25();renderNoteSlots();renderTasks();renderErr();renderSums();renderPrayer();loadPrayer().then(syncPush);tick();setInterval(()=>{tick()},1000);setInterval(renderPrayer,60000);setInterval(syncPush,3600e3);
seedLesson();applyControl();setInterval(applyControl,300e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)applyControl()});
if('speechSynthesis' in window)speechSynthesis.getVoices();muteUi();nudUi();{const hr=new Date().getHours();if(!ld('mute',0)&&hr>=5&&hr<12&&ld('spokeDay','')!==todayK()){let g=0;const go=()=>{if(g++)return;store('spokeDay',todayK());setTimeout(sayDay,700)};['pointerdown','keydown'].forEach(e=>document.addEventListener(e,go,{once:true}))}}
if('serviceWorker' in navigator){
  const hadSW=!!navigator.serviceWorker.controller;let swDone=0;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!hadSW||swDone)return;swDone=1;location.reload()});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{
    r.update().catch(()=>{});
    setInterval(()=>r.update().catch(()=>{}),60e3);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})});
    window.addEventListener('online',()=>r.update().catch(()=>{}));
  }).catch(()=>{});
}

(function(){try{
  fetch('build.txt?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():''}).then(function(t){
    t=(t||'').trim(); if(!t||t===APP_BUILD)return;
    if(sessionStorage.getItem('reloadedFor')===t)return;
    sessionStorage.setItem('reloadedFor',t);
    location.reload();
  }).catch(function(){});
}catch(e){}})();

// ---------- radial mind map (circles, curved branches, tap to open) ----------
let rmZoom=0,rmNatW=400,rmOpen={},rmCur=null;
function rmViewMode(){const k='mmv_'+(curSub||'');let v=ld(k,'');if(!v)v='old';return v}
function rmToggle(){const k='mmv_'+(curSub||'');store(k,rmViewMode()==='radial'?'old':'radial');renderNb()}
function rmApply(){const el=document.getElementById('rmSvg');if(!el)return;let z=rmZoom;
  const b=document.querySelector('.rmbox');const fit=(b&&rmNatW)?((b.clientWidth-26)/rmNatW*100):100;
  if(z===0)z=Math.max(85,Math.min(100,fit));
  else if(z<0)z=Math.max(38,Math.min(100,fit));
  el.style.width=Math.round(rmNatW*z/100)+'px';const l=document.getElementById('rmZv');if(l)l.textContent=Math.round(z)+'%';
  const rc=document.getElementById('rmRootC');
  if(rc&&b){const rx=+rc.getAttribute('cx'),ry=+rc.getAttribute('cy'),zz=z;
    setTimeout(function(){const rtl=getComputedStyle(b).direction==='rtl';
      const L=rx*zz/100-b.clientWidth/2;b.scrollLeft=rtl?-L:L;b.scrollTop=ry*zz/100-b.clientHeight/2},30)}}
function rmZoomSet(z){rmZoom=z;rmApply()}
function rmZoomStep(d){const el=document.getElementById('rmZv');let z=parseInt((el&&el.textContent)||'85',10)||85;
  z=d>0?Math.min(250,Math.round(z*1.25)):Math.max(35,Math.round(z*0.8));rmZoomSet(z)}
function rmZoomFit(){rmZoom=-1;rmApply()}
const rmCv=(()=>{try{const c=document.createElement('canvas');return c.getContext('2d')}catch(e){return null}})();
function rmW(t,fs){if(!rmCv)return String(t).length*fs*0.52;rmCv.font='600 '+fs+'px system-ui, sans-serif';return rmCv.measureText(String(t)).width}
function rmIsAr(t){return /[\u0600-\u06FF]/.test(String(t))}
function rmFit(t,r){
  const raw=String(t||'').trim()||' ';
  const words=raw.split(/\s+/);
  const inside=(lines,fs)=>{const lh=fs*1.16;
    for(let i=0;i<lines.length;i++){const w=rmW(lines[i],fs)/2;
      const yc=Math.abs((i-(lines.length-1)/2)*lh)+fs*0.62;
      const rr=r-4;if(w*w+yc*yc>rr*rr)return false}
    return true};
  for(let fs=12.5;fs>=7;fs-=0.5){
    const lines=[];let cur='';
    for(let i=0;i<words.length;i++){const w=words[i];const t2=cur?cur+' '+w:w;
      if(!cur||rmW(t2,fs)<=1.55*r)cur=t2;else{lines.push(cur);cur=w}}
    if(cur)lines.push(cur);
    if(inside(lines,fs))return{fs:fs,lines:lines}}
  return{fs:7,lines:[rmClip(raw,7,1.7*r)]}}
function rmSubFit(txt,r,startY){
  const words=String(txt||'').trim().split(/\s+/).filter(Boolean);
  if(!words.length)return null;
  for(let fs=11;fs>=6;fs-=0.5){
    const lh=fs*1.18;const lines=[];let cur='';
    for(let i=0;i<words.length;i++){const w=words[i],t2=cur?cur+' '+w:w;
      if(!cur||rmW(t2,fs)<=1.15*r)cur=t2;else{lines.push(cur);cur=w}}
    if(cur)lines.push(cur);
    if(lines.length>3)continue;
    let ok=true;
    for(let i=0;i<lines.length;i++){
      const cy=startY+i*lh+fs*0.55;
      const half=Math.sqrt(Math.max(0,(r-3)*(r-3)-cy*cy));
      if(cy>r-3||rmW(lines[i],fs)/2>half){ok=false;break}}
    if(ok)return{fs:fs,lines:lines,lh:lh}}
  return null}
function rmClip(t,fs,maxW){let s=String(t||'');if(rmW(s,fs)<=maxW)return s;
  while(s.length>1&&rmW(s+'…',fs)>maxW)s=s.slice(0,-1);return s+'…'}
function rmBuild(e){
  const byId={},par={},kids={};let rootId=null;
  if(e&&e.mm&&e.mm.branches&&e.mm.branches.length){
    rootId='__root';
    byId[rootId]={id:rootId,label:String(e.mm.center||e.lesson||''),sub:String(e.mm.topic||''),kind:'center',detail:[]};
    const add=(n,p)=>{if(!n)return;const id=String(n.id);
      byId[id]={id:id,label:String(n.label||''),sub:String(n.sub||''),kind:String(n.kind||''),detail:(n.detail||[])};
      par[id]=p;(kids[p]=kids[p]||[]).push(id);
      (n.children||[]).forEach(c=>add(c,id))};
    e.mm.branches.forEach(b=>add(b,rootId));
  }else{
    const m=mmGet(e);
    m.nodes.forEach(n=>{byId[n.id]={id:n.id,label:String(n.txt||''),sub:'',kind:n.k||'',detail:[]}});
    (m.links||[]).forEach(l=>{if(l.a!==l.b&&byId[l.a]&&byId[l.b]&&par[l.b]==null){par[l.b]=l.a;(kids[l.a]=kids[l.a]||[]).push(l.b)}});
    const rt=m.nodes.find(n=>n.root)||m.nodes[0];rootId=rt.id;
    m.nodes.forEach(n=>{if(n.id!==rootId&&par[n.id]==null){par[n.id]=rootId;(kids[rootId]=kids[rootId]||[]).push(n.id)}});
  }
  return{byId:byId,par:par,kids:kids,rootId:rootId}}
function rmKids(id){return ((rmCur&&rmCur.kids[id])||[]).map(c=>(rmCur.byId||{})[c]).filter(Boolean)}
function rmNode(id){
  const ch=rmKids(id);
  if(ch.length){const was=!!rmOpen[id];rmOpen[id]=was?0:1;if(!was)rmZoom=100;renderNb();return}
  rmSheet(id)}
function rmSheet(id){
  const m=rmCur;if(!m)return;const n=(m.byId||{})[id];if(!n)return;
  const rows=(n.detail||[]).filter(r=>r&&(r.value||r.label));
  let h='<div class="rmsk" onclick="rmSheetClose()"></div><div class="rmcard">';
  h+='<div class="rmct" dir="auto">'+esc(n.label)+(n.sub?'<div class="rmcs">'+esc(n.sub)+'</div>':'')+'</div>';
  if(rows.length){rows.forEach(r=>{h+='<div class="rmrow">'+(r.label?'<div class="rmlb">'+esc(r.label)+'</div>':'')+'<div class="rmtx" dir="auto">'+esc(r.value||'')+'</div></div>'})}
  else{const ch=rmKids(id);if(ch.length)ch.forEach(c=>{h+='<div class="rmrow"><div class="rmtx" dir="auto">'+esc(c.label)+'</div></div>'})}
  h+='<button class="rmbtn" onclick="rmSheetClose()">تمام</button></div>';
  const w=document.createElement('div');w.id='rmWrap';w.innerHTML=h;document.body.appendChild(w)}
function rmSheetClose(){const w=document.getElementById('rmWrap');if(w)w.remove()}
function rmLayout(e){
  const T=rmBuild(e),byId=T.byId,par=T.par,kids=T.kids,rootId=T.rootId;
  if(!rootId||!byId[rootId])return{nodes:[],edges:[],w:220,h:220};
  const vis={},depth={},q=[[rootId,0]];vis[rootId]=1;depth[rootId]=0;
  while(q.length){const it=q.shift(),id=it[0],d=it[1];
    const ch=(kids[id]||[]).filter(c=>byId[c]);
    const auto=(d<1)||(d===1&&ch.length<=12);
    if(auto||rmOpen[id])ch.forEach(c=>{if(!vis[c]){vis[c]=1;depth[c]=d+1;q.push([c,d+1])}})}
  rmCur={byId:byId,kids:kids,par:par,depth:depth};
  const ids=Object.keys(vis);
  const nr={};
  ids.forEach(id=>{const n=byId[id];const t=n.label+(n.sub?' '+n.sub:'');
    let r=Math.max(31,Math.min(66,15+3.7*Math.sqrt(t.length)));
    if(depth[id]===0)r=Math.max(r,46);
    if(depth[id]===1)r=Math.max(r,42);
    nr[id]=r});
  const lv={};
  const cnt=id=>{if(lv[id]!=null)return lv[id];const k=(kids[id]||[]).filter(c=>vis[c]);
    if(!k.length)return lv[id]=1;let s=0;k.forEach(c=>s+=cnt(c));return lv[id]=s};
  cnt(rootId);
  const ang={};
  const assign=(id,start,span)=>{ang[id]={a:start+span/2,span:span};
    const k=(kids[id]||[]).filter(c=>vis[c]);const tot=cnt(id)||1;let s=start;
    k.forEach(c=>{const w=cnt(c),sp=span*w/tot;assign(c,s,sp);s+=sp})};
  assign(rootId,-Math.PI/2,2*Math.PI);
  const Rpos={};Rpos[rootId]=0;
  const maxD=ids.reduce((m,i)=>Math.max(m,depth[i]),0);
  let prevR=0,prevMaxR=nr[rootId];
  for(let d=1;d<=maxD;d++){
    const ring=ids.filter(i=>depth[i]===d).sort((x,y)=>ang[x].a-ang[y].a);
    if(!ring.length)continue;
    const rmax=ring.reduce((m,c)=>Math.max(m,nr[c]),0);
    let R=prevR+prevMaxR+rmax+26,i=0;
    while(i<ring.length){
      const chunk=[];let j=i;
      while(j<ring.length){
        const a2=ang[ring[j]].a,r2=nr[ring[j]];
        let ok=true;
        for(let k=0;k<chunk.length;k++){
          const ak=ang[chunk[k]].a,rk=nr[chunk[k]];
          let dd=Math.abs(ak-a2);if(dd>Math.PI)dd=2*Math.PI-dd;
          if(dd<(rk+r2+16)/R){ok=false;break}}
        if(!ok)break;
        chunk.push(ring[j]);j++}
      if(!chunk.length){chunk.push(ring[i]);j=i+1}
      chunk.forEach(c=>{Rpos[c]=R});
      i=j;R+=2*rmax+28}
    prevR=R-(2*rmax+28);prevMaxR=rmax}
  const P={};let minX=1e9,minY=1e9,maxX=-1e9,maxY=-1e9;
  ids.forEach(id=>{const a=ang[id].a,r=Rpos[id]||0;
    const x=Math.cos(a)*r,y=Math.sin(a)*r;P[id]={x:x,y:y};
    if(x-nr[id]<minX)minX=x-nr[id];if(x+nr[id]>maxX)maxX=x+nr[id];
    if(y-nr[id]<minY)minY=y-nr[id];if(y+nr[id]>maxY)maxY=y+nr[id]});
  const pad=28,ox=-minX+pad,oy=-minY+pad;
  ids.forEach(id=>{P[id].x+=ox;P[id].y+=oy});
  const nodes=ids.map(id=>{const n=byId[id];const d=depth[id]||0;
    let f=rmFit(n.label,n.sub?nr[id]*0.88:nr[id]);
    let sub=null,stx='';
    if(n.sub){
      if(d<=2){
        sub=rmSubFit(n.sub,nr[id],f.lines.length*f.fs*1.16/2+2);
        for(let k=0.82;k>=0.54&&!sub;k-=0.07){
          const ff=rmFit(n.label,nr[id]*k);
          const ss=rmSubFit(n.sub,nr[id],ff.lines.length*ff.fs*1.16/2+2);
          if(ss){f=ff;sub=ss}}}
      if(!sub){const sfs=Math.max(6.5,Math.min(10,Math.round(f.fs*0.8*2)/2));stx=rmClip(n.sub,sfs,nr[id]*1.5);sub={fs:sfs,lines:[stx],lh:sfs*1.18}}}
    const hid=(kids[id]||[]).filter(c=>byId[c]&&!vis[c]).length;
    return{id:id,label:n.label,sub:stx,x:P[id].x,y:P[id].y,r:nr[id],depth:d,
      fs:f.fs,lines:f.lines,sub2:sub,hid:hid,kind:n.kind,open:!!rmOpen[id]}});
  const edges=[];
  ids.forEach(id=>{const p=par[id];if(p==null||!P[p]||!vis[p])return;
    const a=P[p],b=P[id],a1=Math.atan2(b.y-a.y,b.x-a.x);
    const sx=a.x+Math.cos(a1)*(nr[p]*0.94),sy=a.y+Math.sin(a1)*(nr[p]*0.94);
    const ex=b.x-Math.cos(a1)*(nr[id]*0.94),ey=b.y-Math.sin(a1)*(nr[id]*0.94);
    const dx=ex-sx,dy=ey-sy,len=Math.hypot(dx,dy)||1,bend=len*0.10;
    const cx=(sx+ex)/2-dy/len*bend,cy=(sy+ey)/2+dx/len*bend;
    edges.push('M'+sx.toFixed(1)+' '+sy.toFixed(1)+' Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1))});
  return{nodes:nodes,edges:edges,w:(maxX-minX)+pad*2,h:(maxY-minY)+pad*2}}
function rmSVG(e){
  const L=rmLayout(e);
  const W=Math.max(220,Math.round(L.w)),H=Math.max(220,Math.round(L.h));
  rmNatW=W;
  const src=(e.mm&&e.mm.source)||{};
  let s='<div class="rmwrap"><div class="rmbar2"><button class="rmb2" onclick="rmZoomStep(-1)">−</button><span class="rmz" id="rmZv">'+Math.round(rmZoom>0?rmZoom:85)+'%</span><button class="rmb2" onclick="rmZoomStep(1)">＋</button><button class="rmb2" onclick="rmZoomFit()">⤢ الكل</button></div>';
  if(src.handout||src.video){s+='<div class="rmlinks">';
    if(src.handout)s+='<a class="rmlnk" href="'+esc(src.handout)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="15" height="15" style="vertical-align:-2px"><path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3v4h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg> الملزمة</a>';
    if(src.video)s+='<a class="rmlnk" href="'+esc(src.video)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="15" height="15" style="vertical-align:-2px"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg> الفيديو</a>';
    s+='</div>'}
  s+='<div class="rmbox"><svg id="rmSvg" viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto" xmlns="http://www.w3.org/2000/svg">';
  L.edges.forEach(d=>{s+='<path d="'+d+'" fill="none" stroke="#c8b795" stroke-width="2.2" stroke-linecap="round"/>'});
  L.nodes.forEach(n=>{
    const cls=n.depth===0?'rmRoot':(n.depth===1?'rmL1':'rmL2');
    s+='<g class="rmN" onclick="rmNode(\''+n.id+'\')">';
    s+='<circle '+(n.depth===0?'id="rmRootC" ':'')+'cx="'+n.x.toFixed(1)+'" cy="'+n.y.toFixed(1)+'" r="'+n.r.toFixed(1)+'" class="'+cls+(n.hid?' hasmore':'')+(n.kind?' k-'+esc(n.kind):'')+'"/>';
    const dir=rmIsAr(n.label)?'rtl':'ltr';
    const lh=n.fs*1.16;
    const labH=n.lines.length*lh;
    const subH=n.sub2?n.sub2.lines.length*n.sub2.lh:0;
    const total=labH+subH+(n.sub2?2:0);
    const top=n.y-total/2;
    n.lines.forEach((ln,i)=>{s+='<text x="'+n.x.toFixed(1)+'" y="'+(top+i*lh+lh/2).toFixed(1)+'" text-anchor="middle" dominant-baseline="central" style="font-size:'+n.fs+'px;direction:'+dir+'" class="rmT'+(n.depth===0?' root':'')+'">'+esc(ln)+'</text>'});
    if(n.sub2){const sy0=top+labH+2;
      n.sub2.lines.forEach((ln,i)=>{s+='<text x="'+n.x.toFixed(1)+'" y="'+(sy0+i*n.sub2.lh+n.sub2.lh/2).toFixed(1)+'" text-anchor="middle" dominant-baseline="central" style="font-size:'+n.sub2.fs+'px;direction:'+dir+'" class="rmS'+(n.depth===0?' root':'')+'">'+esc(ln)+'</text>'})}
    if(n.hid){
      const bx=n.x+n.r*0.74,by=n.y+n.r*0.74;
      s+='<circle cx="'+bx.toFixed(1)+'" cy="'+by.toFixed(1)+'" r="9.5" class="rmBadge"/>';
      s+='<text x="'+bx.toFixed(1)+'" y="'+by.toFixed(1)+'" font-size="10" text-anchor="middle" dominant-baseline="central" class="rmBadgeT">'+n.hid+'</text>'}
    s+='</g>'});
  s+='</svg></div><div class="mmhint">دوس على أي دايرة فيها رقم تفتح اللي جواها، ودوس على أي كلمة تشوف معناها وحيلة حفظها. اسحب بإيدك تحرّك الخريطة، و＋ تكبّرها.</div></div>';
  return s}

/* r2 */
