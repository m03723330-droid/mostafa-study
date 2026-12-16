(function(){
var CSS=[
'.mm3{padding:6px 0 4px;position:relative}',
'.mm3-canvas{position:relative;padding:2px 0 8px}',
'.mm3-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:0}',
'.mm3-cloud{position:relative;z-index:2;margin:2px auto 0;width:78%;max-width:300px;background:#fffdf8;border:2.5px solid var(--c2);border-radius:48% 52% 46% 54%/54% 46% 54% 46%;padding:26px 20px;text-align:center;box-shadow:0 2px 8px rgba(80,70,50,.10)}',
'.mm3-cloud .k{display:block;font-size:11.5px;font-weight:700;color:var(--mut);margin-bottom:7px}',
'.mm3-cloud .t{display:block;font-size:19px;font-weight:800;color:var(--c2);line-height:1.6;white-space:pre-line}',
'.mm3-cols{position:relative;z-index:2;display:grid;grid-template-columns:1fr;gap:0;margin-top:56px}',
'.mm3-col{display:flex;flex-direction:column;gap:64px}',
'.mm3-col.right{align-items:flex-end}',
'.mm3-col.right .mm3-div{align-items:flex-end}',
'.mm3-col.left .mm3-div{align-items:flex-start}',
'.mm3-col.left{align-items:flex-start}',
'.mm3-div{position:relative;width:100%;display:flex;flex-direction:column;align-items:center}',
'.mm3-circle{width:100%;min-height:78px;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px 12px;color:#fff;background:var(--pc);font-size:15px;font-weight:800;line-height:1.45;overflow-wrap:break-word;box-shadow:0 2px 6px rgba(80,70,50,.16)}',
'.mm3-circle b{font-size:11.5px;font-weight:800;opacity:.92;margin-bottom:3px}',
'.mm3-labels{margin-top:20px;width:100%;display:flex;flex-direction:column;gap:22px}',
'.mm3-col.right .mm3-labels{align-items:flex-end}',
'.mm3-lbl{position:relative;background:#fffdf8;border:1.5px solid var(--pc);border-radius:16px;padding:14px 15px;font-size:15.5px;line-height:1.8;color:var(--tx)}',
'.mm3-lbl::before{content:"";position:absolute;left:50%;top:-9px;width:1.5px;height:9px;background:var(--pc)}',
'.mm3-lbl.x{background:#fdf7ec}',
'.mm3-lbl.f{font-weight:700}',
'.mm3-nest{margin-top:18px;padding-top:6px;width:100%}',
'.mm3-nest .mm3-circle{min-height:60px;font-size:13.5px}',
'.mm3-nest .mm3-lbl{font-size:14px;padding:9px 11px}',
'.mm3-lbl .pl-spk{margin:0 4px;width:22px;height:22px;vertical-align:-5px;flex:none}',
'.mm3-intro{margin:18px auto 0;max-width:88%;text-align:center;font-size:14px;line-height:1.85;color:var(--mut)}',
'.mm3-imp{margin-top:16px}',
'.mm3-lbl.w{background:#fffdf8;border-right-width:5px;text-align:right;padding:12px 14px}',
'.mm3-lbl.w .wl1{display:block;font-size:16px;font-weight:800;color:#3f3a30;margin-bottom:5px}',
'.mm3-lbl.w .wl2{display:block;font-size:13.5px;line-height:1.85;color:#4a4238}',
'.mm3-lbl.w .wl2.why{color:#6b5a3e;background:#fbf6e9;border-radius:10px;padding:6px 9px;margin-top:6px}',
'.mm3-lbl.q{background:#eef3fa;border-color:#8fa9c8;font-weight:700;color:#2f4460}',
'.mm3-note{margin-top:10px;border-top:1px dashed rgba(120,105,75,.35);padding-top:7px}',
'.mm3-add{display:block;width:100%;text-align:right;background:transparent;border:0;color:#8a7a5c;font-family:inherit;font-size:12.5px;padding:3px 2px;cursor:pointer}',
'.mm3-nta{display:none;width:100%;box-sizing:border-box;border:1px solid rgba(120,105,75,.35);border-radius:12px;background:#fffef9;color:var(--tx);font-family:inherit;font-size:14.5px;line-height:1.75;padding:9px 11px;resize:none;overflow:hidden;min-height:40px;outline:none}',
'.mm3-nta:focus{border-color:var(--pc);box-shadow:0 0 0 2px rgba(120,105,75,.10)}',
'.mm3-note.on .mm3-add{display:none}',
'.mm3-note.on .mm3-nta{display:block}',
'.mm3-note .mm3-nta[readonly]{opacity:.9}',
'.mm3-addrow{display:flex;justify-content:flex-start;margin-top:-4px}',
'.mm3-addbox{background:transparent;border:0;color:#9a8b6d;font-family:inherit;font-size:12px;padding:2px 6px;cursor:pointer}',
'.mm3-lbl.u{border-style:dashed}',
'.mm3-lbl.u::after{content:"";position:absolute;left:50%;top:-10px;margin-left:-4.5px;border:4.5px solid transparent;border-top-color:var(--pc);border-bottom:0}',
'.mm3-lbl.u::before{height:11px;top:-11px}',
'.mm3-xrow{display:flex;gap:6px;align-items:flex-start}',
'.mm3-xta{flex:1;box-sizing:border-box;border:0;background:transparent;color:var(--tx);font-family:inherit;font-size:15.5px;line-height:1.8;padding:0;resize:none;overflow:hidden;outline:none;min-height:26px}',
'.mm3-fab{position:fixed;left:14px;bottom:78px;z-index:60;background:var(--c2);color:#fff;border:0;border-radius:24px;padding:11px 17px;font-family:inherit;font-size:13.5px;font-weight:700;box-shadow:0 5px 16px rgba(60,50,30,.22);cursor:pointer}',
'.mm3-fab:active{transform:scale(.97)}',
'.mm3-ghost{position:fixed;left:0;top:0;z-index:9999;pointer-events:none;border:1.6px dashed #8a7a5c;background:#fffdf8;border-radius:16px;padding:11px 14px;font-family:inherit;font-size:13.5px;color:#7a6a4c;box-shadow:0 8px 22px rgba(0,0,0,.14);max-width:150px;text-align:center;line-height:1.5}',
'.mm3-txt{display:inline}',
'.mm3-txt[contenteditable]{display:block;outline:none;background:#fffdf2;border-radius:8px;box-shadow:inset 0 0 0 2px rgba(120,105,75,.16);padding:2px 5px}',
'.mm3-lbl.u{position:relative}',
'.mm3-xdel{position:absolute;left:-7px;top:-7px;width:22px;height:22px;border-radius:50%;background:#fffdf8;border:1px solid #d8ccb2;color:#a08f70;font-size:11px;line-height:20px;text-align:center;padding:0;cursor:pointer;z-index:3}'
].join('\n');

function css(){if(document.getElementById('mm3css'))return;var s=document.createElement('style');s.id='mm3css';s.textContent=CSS;document.head.appendChild(s)}

function tree(e){
  var m=e.map||{},nodes=(m.nodes||[]).slice(),byId={};
  nodes.forEach(function(n){byId[n.id]=n});
  var kids={},par={};
  (m.links||[]).forEach(function(l){
    if(!l)return;
    var a=(l.a!=null)?l.a:l[0],b=(l.b!=null)?l.b:l[1];
    if(a===b||!byId[a]||!byId[b])return;
    if(par[b]!=null)return;
    par[b]=a;(kids[a]=kids[a]||[]).push(b);
  });
  var root=nodes.filter(function(n){return n.root})[0]||nodes.filter(function(n){return par[n.id]==null})[0];
  var blocks=[],pre=[],num=0;
  if(!root)return{blocks:blocks,pre:pre,used:0,total:nodes.length,title:''};
  function walk(pid,parentNum,depth,cur){
    (kids[pid]||[]).forEach(function(cid){
      var c=byId[cid];if(!c)return;
      if(c.k==='b'){
        var lbl,blk;
        if(!parentNum){num++;lbl=String(num);blk={num:lbl,head:c.txt||'',items:[],depth:depth,sub:0};blocks.push(blk)}
        else{var p=blocks.filter(function(b){return b.num===parentNum})[0];p.sub=(p.sub||0)+1;lbl=parentNum+'.'+p.sub;blk={num:lbl,head:c.txt||'',items:[],depth:depth,parent:parentNum};blocks.push(blk)}
        walk(cid,lbl,depth+1,blk);
      }else if(!cur&&!blocks.length){
        pre.push(c.txt||'');
        walk(cid,parentNum,depth,null);
      }else{
        var use=cur;
        if(!use){use={num:'',head:'',items:[],depth:0};blocks.push(use);cur=use}
        use.items.push({k:c.k||'d',txt:c.txt||'',id:c.id});
        walk(cid,parentNum,depth,use);
      }
    });
  }
  walk(root.id,null,0,null);
  var used=blocks.reduce(function(a,b){return a+b.items.length},0);
  return{blocks:blocks,pre:pre,used:used,total:nodes.length,title:(root.txt||'')};
}


function escM(s){return esc(s)}
var MATHMARK=/[\[\]\(\)√Σ²³٫−±÷×=]|[\u0660-\u0669]/;
function mathify(t){
  var s=String(t==null?'':t);
  if(!s)return '';
  function isMathTk(tk){
    var arCount=(tk.match(/[\u0621-\u064A]/g)||[]).length;
    if(arCount===0)return true;
    if(/[=≤≥<>≠≈÷×√Σ²³٫−±\[\]\(\)]/.test(tk)&&arCount<=2)return true;
    if(arCount===1&&/^[\u0621-\u064A][\u064B-\u0652]?[²³']?$/.test(tk))return true;
    return false;
  }
  var toks=s.split(/(\s+)/);
  var flags=toks.map(function(tk){return /^\s+$/.test(tk)?null:isMathTk(tk)});
  var out=[],i=0;
  while(i<toks.length){
    if(flags[i]!==true){out.push(escM(toks[i]));i++;continue}
    var j=i,buf=[];
    while(j<toks.length){
      if(flags[j]===true){buf.push(toks[j]);j++;continue}
      if(flags[j]===null&&j+1<toks.length&&flags[j+1]===true){buf.push(toks[j]);j++;continue}
      break;
    }
    var raw=buf.join('');
    if(/[\[\]\(\)√²³٫−±=≤≥<>≠≈]/.test(raw)){
      out.push(raw.split(/(\s+|[\[\]\(\)])/).map(function(x){
        if(!x)return '';
        if(/^\s+$/.test(x))return x;
        return '<bdi dir="ltr" style="unicode-bidi:isolate">'+escM(x)+'</bdi>';
      }).join(''));
    }else{
      out.push(escM(raw));
    }
    i=j;
  }
  return out.join('');
}

function parts(txt){
  var t=String(txt||'').replace(/\s+/g,' ').trim();
  if(!t)return[];
  if(t.length<=110)return[t];
  var bits=t.split(/(?<=[،؛.:])\s+/),out=[],cur='';
  bits.forEach(function(b){
    if(!cur){cur=b;return}
    if((cur+' '+b).length<=110){cur+=' '+b;return}
    out.push(cur);cur=b;
  });
  if(cur)out.push(cur);
  var res=[];
  out.forEach(function(p){
    while(p.length>170){var i=p.lastIndexOf(' ',160);if(i<40)i=160;res.push(p.slice(0,i).trim());p=p.slice(i).trim()}
    if(p)res.push(p);
  });
  return res.length?res:[t];
}
function lat(t){
  var m=String(t||'').match(/[A-Za-z][A-Za-z0-9'’\/+()\-]*(?:[ ,]+[A-Za-z0-9'’\/+()\-]+)*/g);
  return m?m.join(' , ').replace(/\s+,/g,','):'';
}
function esc2(s){return esc(s).replace(/"/g,'&quot;')}
function spk(t){
  var s=lat(t);if(!s)return'';
  return '<button class="pl-spk" data-s="'+esc2(s)+'" aria-label="اسمع">'+ICON+'</button>';
}

var CUR_LESSON='';
function tKey(id,pi){return 'mmtxt:'+CUR_LESSON+':'+(id||'')+'#'+(pi||0)}
function tGet(id,pi){try{return localStorage.getItem(tKey(id,pi))}catch(e){return null}}
function tSet(id,pi,v){try{if(v==null||v==='')localStorage.removeItem(tKey(id,pi));else localStorage.setItem(tKey(id,pi),v)}catch(e){}}
function xKey(id){return 'mmbox:'+CUR_LESSON+':'+(id||'')}
function xArr(id){
  try{
    var v=JSON.parse(localStorage.getItem(xKey(id))||'[]');
    if(Object.prototype.toString.call(v)!=='[object Array]')return [];
    return v.map(function(o){return (o&&typeof o==='object')?{t:String(o.t||'')}:{t:String(o==null?'':o)}});
  }catch(e){return []}
}
function xSave(id,arr){try{if(arr&&arr.length)localStorage.setItem(xKey(id),JSON.stringify(arr));else localStorage.removeItem(xKey(id))}catch(e){}}
function txtHTML(id,pi,inner,en){
  return '<span class="mm3-txt" dir="auto" data-nid="'+esc2(id||'')+'" data-pi="'+pi+'">'+inner+'</span>'+(en?spk(inner):'');
}
function userBoxesHTML(id){
  if(id==null||id==='')return '';
  var arr=xArr(id);if(!arr.length)return '';
  var k=esc2(xKey(id));
  return arr.map(function(o,i){
    return '<div class="mm3-lbl u" data-anchor="'+esc2(id)+'">'
      +'<button class="mm3-xdel" type="button" data-uk="'+k+'" data-ui="'+i+'" aria-label="امسح المربع">✕</button>'
      +'<span class="mm3-txt" dir="auto" data-uk="'+k+'" data-ui="'+i+'">'+esc(o.t||'')+'</span></div>';
  }).join('');
}
function blockHTML(b,idx,en){
  var pc='var(--p'+((idx%6)+1)+')';
  var badge=b.num?'<b>'+esc(b.num)+'</b>':'';
  var labelsArr=[];
  b.items.forEach(function(n){
    if(n.k==='w'){
      var L=String(n.txt||'').split('\n');
      labelsArr.push('<div class="mm3-lbl w" data-anchor="'+esc2(n.id||'')+'"><b class="wl1" dir="auto">'+esc(L[0]||'')+'</b>'
        +(L[1]?'<span class="wl2" dir="auto">'+esc(L[1])+'</span>':'')
        +(L[2]?'<span class="wl2 why" dir="auto">'+esc(L[2])+'</span>':'')+'</div>');
    }else{
      var ps=parts(n.txt);
      ps.forEach(function(pc2,pi){
        var ov=tGet(n.id,pi);
        var inner=(ov!=null&&ov!=='')?esc(ov):mathify(pc2);
        labelsArr.push('<div class="mm3-lbl '+(n.k||'d')+'" data-anchor="'+esc2(n.id||'')+'">'+txtHTML(n.id,pi,inner,en)+'</div>');
      });
    }
    labelsArr.push(userBoxesHTML(n.id));
  });
  var labels=labelsArr.join('');
  return '<div class="mm3-div" style="--pc:'+pc+'">'
    + '<div class="mm3-circle">'+badge+'<span dir="auto">'+mathify(b.head)+'</span></div>'
    + (labels?'<div class="mm3-labels">'+labels+'</div>':'')
    + '</div>';
}

function html(e,t){
  css();
  t=t||tree(e);
  CUR_LESSON=String(e&&e.id!=null?e.id:'');
  var en=(e.sub==='إنجليزي');
  var top=t.blocks.filter(function(b){return !b.depth});
  var nests={};
  t.blocks.forEach(function(b){if(b.depth&&b.parent){nests[b.parent]=(nests[b.parent]||[]).concat([b])}});
  var right=top.map(function(b,i){return {b:b,i:i}}),left=[];
  function col(list){
    return list.map(function(x){
      var ns=nests[x.b.num];
      var nest=ns&&ns.length?('<div class="mm3-nest">'+ns.map(function(nb,j){return blockHTML(nb,j,en)}).join('')+'</div>'):'';
      return '<div class="mm3-slot">'+blockHTML(x.b,x.i,en)+nest+'</div>';
    }).join('');
  }
  var cnt=0;t.blocks.forEach(function(b){cnt+=b.items.length});
  var intro=t.pre.length?'<div class="mm3-intro">'+t.pre.map(function(x){return esc(x)}).join('<br>')+'</div>':'';
  var title=t.title||e.lesson;
  var norm=function(s){return String(s||'').replace(/[\s\u0640\u200f]/g,'')};
  var kicker=(e.lesson&&norm(e.lesson)!==norm(title))?'<span class="k">'+esc(e.lesson)+'</span>':'';
  return '<div class="card"><div class="row" style="flex-wrap:nowrap;margin:0">'
    + '<button class="ghost" style="flex:0 0 auto" onclick="nbOpen=null;renderNb()">→ رجوع</button>'
    + '<span class="mut" style="flex:1;text-align:center">'+top.length+' أقسام · '+cnt+' فرع</span>'
    + '<span style="flex:0 0 auto;width:74px"></span></div>'
    + '<div class="mm3"><div class="mm3-canvas" id="mm3canvas">'
    + '<svg class="mm3-svg" id="mm3svg"></svg>'
    + '<div class="mm3-cloud" id="mm3cloud">'+kicker+'<span class="t" dir="auto">'+esc(title)+'</span></div>'
    + intro
    + '<div class="mm3-cols"><div class="mm3-col right">'+col(right)+'</div><div class="mm3-col left">'+col(left)+'</div></div>'
    + '<button class="mm3-fab" type="button" aria-label="أضف مربع">＋ مربع</button>'
    + '</div></div>'
    + (e.imp?'<div class="rule"></div><div class="imp mm3-imp"><div class="ilbl">⭐ المستر قال مهم</div><div class="itxt">'+esc(e.imp)+'</div></div>':'')
    + '</div>';
}

function draw(){
  var cv=document.getElementById('mm3canvas'),sv=document.getElementById('mm3svg'),cl=document.getElementById('mm3cloud');
  if(!cv||!sv||!cl)return;
  var R=cv.getBoundingClientRect(),W=R.width,H=R.height;
  if(!W||!H)return;
  sv.setAttribute('viewBox','0 0 '+W+' '+H);
  var cr=cl.getBoundingClientRect();
  var cx=cr.left-R.left+cr.width-6, cy=cr.top-R.top+cr.height/2;
  var out='<defs><marker id="mm3ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#5c6b45"/></marker></defs>';
  var heads=cv.querySelectorAll('.mm3-circle');
  var rail=W-8, pts=[];
  Array.prototype.forEach.call(heads,function(h){
    var b=h.getBoundingClientRect();
    pts.push({x:b.left-R.left+b.width, y:b.top-R.top+b.height/2});
  });
  if(pts.length){
    out+='<path d="M'+cx+' '+cy+' C '+(cx+46)+' '+cy+' '+rail+' '+(cy+26)+' '+rail+' '+(cy+70)+' L '+rail+' '+(pts[pts.length-1].y)+'" fill="none" stroke="#5c6b45" stroke-width="1.4" stroke-linecap="round" opacity=".5"/>';
    pts.forEach(function(p){
      out+='<path d="M'+rail+' '+p.y+' L '+(p.x+3)+' '+p.y+'" fill="none" stroke="#5c6b45" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>';
      out+='<circle cx="'+(p.x+3)+'" cy="'+p.y+'" r="2.6" fill="#5c6b45" opacity=".6"/>';
    });
  }
  sv.innerHTML=out;
  try{Array.prototype.forEach.call(cv.querySelectorAll('.mm3-nta,.mm3-xta'),function(t){if(t.value)autosize(t)})}catch(e){}
}
window.mm3HTML=html;
window.mm3Draw=draw;
var orig=window.renderNb;
window.renderNb=function(){
  try{
    if(typeof nbOpen!=='undefined'&&nbOpen){
      var e=nb.filter(function(x){return x.id===nbOpen})[0];
      if(e&&!/^en-u\d-words-simple$/.test(e.seed||'')){
        var t=tree(e),has=t.blocks.some(function(b){return b.num});
        if(has){var el=document.getElementById('nbList');if(el){el.innerHTML=html(e,t);setTimeout(draw,60);return}}
      }
    }
  }catch(err){if(window.console)console.warn('mm3',err)}
  return orig.apply(this,arguments);
};
function rerender(){try{if(window.renderNb)window.renderNb();else if(typeof renderNb==='function')renderNb()}catch(e){}}
function autosize(ta){try{ta.style.height='auto';ta.style.height=(ta.scrollHeight+2)+'px'}catch(e){}}
function makeEditable(sp){
  if(!sp||sp.isContentEditable)return;
  sp.setAttribute('contenteditable','true');
  try{sp.focus();var r=document.createRange();r.selectNodeContents(sp);r.collapse(false);var sel=window.getSelection();sel.removeAllRanges();sel.addRange(r)}catch(e){}
}
var DRAG=null;
function ghostMove(ev){if(!DRAG)return;DRAG.g.style.left=(ev.clientX-72)+'px';DRAG.g.style.top=(ev.clientY-20)+'px'}
function ghostEnd(ev){
  document.removeEventListener('pointermove',ghostMove,true);
  document.removeEventListener('pointerup',ghostEnd,true);
  if(!DRAG)return;
  var g=DRAG.g;DRAG=null;
  var x=ev.clientX,y=ev.clientY;
  g.style.display='none';
  var el=document.elementFromPoint(x,y);
  var lbl=el&&el.closest?el.closest('.mm3-lbl'):null;
  var anchor=lbl?(lbl.getAttribute('data-anchor')||''):'';
  if(!anchor){
    var all=[].slice.call(document.querySelectorAll('.mm3-lbl[data-anchor]'));
    var best='',bd=1e9;
    all.forEach(function(l){var r=l.getBoundingClientRect();var d=Math.abs((r.top+r.bottom)/2-y);if(d<bd){bd=d;best=l.getAttribute('data-anchor')||''}});
    anchor=best;
  }
  if(g.parentNode)g.parentNode.removeChild(g);
  if(!anchor)return;
  var arr=xArr(anchor);arr.push({t:''});xSave(anchor,arr);
  rerender();
  var idx=arr.length-1;
  setTimeout(function(){
    var sp=document.querySelector('.mm3-txt[data-uk="'+xKey(anchor)+'"][data-ui="'+idx+'"]');
    if(sp)makeEditable(sp);
  },140);
}
function startGhost(ev){
  if(DRAG)return;
  ev.preventDefault();
  var g=document.createElement('div');
  g.className='mm3-ghost';g.textContent='مربع جديد — نزّله في مكانه';
  document.body.appendChild(g);
  DRAG={g:g};
  ghostMove(ev);
  document.addEventListener('pointermove',ghostMove,true);
  document.addEventListener('pointerup',ghostEnd,true);
}
function bindNotes(){
  if(window.__mm3notes)return;window.__mm3notes=1;
  document.addEventListener('pointerdown',function(ev){
    var t=ev.target;
    var fab=(t&&t.closest)?t.closest('.mm3-fab'):null;
    if(fab){ev.stopPropagation();startGhost(ev)}
  },true);
  document.addEventListener('click',function(ev){
    var t=ev.target;
    var db=(t&&t.closest)?t.closest('.mm3-xdel'):null;
    if(db){
      ev.preventDefault();ev.stopPropagation();
      var k=db.getAttribute('data-uk')||'';var i=parseInt(db.getAttribute('data-ui'),10)||0;
      var p=k.split(':');var id=p.slice(2).join(':');
      var arr=xArr(id);if(i>=0&&i<arr.length)arr.splice(i,1);xSave(id,arr);rerender();
      return;
    }
    if(t&&t.closest&&t.closest('.pl-spk'))return;
    var lbl=(t&&t.closest)?t.closest('.mm3-lbl'):null;
    if(!lbl)return;
    var sp=lbl.querySelector('.mm3-txt');
    if(sp)makeEditable(sp);
  },true);
  document.addEventListener('input',function(ev){
    var sp=ev.target;
    if(!sp||!sp.classList||!sp.classList.contains('mm3-txt')||!sp.isContentEditable)return;
    var txt=sp.textContent||'';
    var uk=sp.getAttribute('data-uk');
    if(uk){
      var i=parseInt(sp.getAttribute('data-ui'),10)||0;
      var p=uk.split(':');var id=p.slice(2).join(':');
      var arr=xArr(id);while(arr.length<=i)arr.push({t:''});arr[i]={t:txt};xSave(id,arr);
    }else{
      var nid=sp.getAttribute('data-nid')||'';var pi=parseInt(sp.getAttribute('data-pi'),10)||0;
      tSet(nid,pi,txt);
    }
  },true);
  document.addEventListener('blur',function(ev){
    var sp=ev.target;
    if(!sp||!sp.classList||!sp.classList.contains('mm3-txt'))return;
    sp.removeAttribute('contenteditable');
    try{draw()}catch(e){}
  },true);
}
bindNotes();
window.addEventListener('resize',function(){try{draw()}catch(e){}});
})();
