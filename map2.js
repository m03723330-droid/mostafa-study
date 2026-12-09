/* map2.js - lesson view: one map per heading (numbered oval + part boxes) */
(function(){
var off=0;
var ICON='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
var CSS=[
'.m2wrap{padding:4px 0 6px}',
'.m2pre{background:var(--card);border:1px dashed var(--bd);border-radius:14px;padding:10px 13px;margin:0 26px 18px 4px;font-size:14px;line-height:1.85;color:var(--mut)}',
'.m2blk{position:relative;margin:0 0 30px}',
'.m2head{position:relative;display:flex;align-items:center;justify-content:center;gap:9px;margin:0 26px 14px 4px;background:linear-gradient(180deg,#fffdf7,#f3eeda);border:2px solid var(--c1);border-radius:999px;padding:13px 16px;text-align:center;font-weight:800;color:var(--c2);font-size:16px;line-height:1.6;box-shadow:0 2px 10px rgba(96,80,58,.12)}',
'.m2n{flex:0 0 auto;min-width:28px;width:auto;padding:0 7px;height:28px;border-radius:999px;background:var(--c2);color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;direction:ltr;box-shadow:0 1px 4px rgba(0,0,0,.2)}',
'.m2box{background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:12px 14px;margin:0 26px 10px 4px;font-size:15px;line-height:1.9;color:var(--tx);box-shadow:0 1px 6px rgba(96,80,58,.07)}',
'.m2box.k-x{background:#fdf6e6;border-color:rgba(178,140,58,.35)}',
'.m2box.k-f{background:#f1f6ec;border-color:rgba(110,124,70,.45);font-weight:600}',
'.m2box.k-t{font-weight:700}',
'.m2box .pl-spk{margin:0 4px;width:26px;height:26px;vertical-align:-6px;flex:none}',
'.m2sub{margin-right:42px;font-size:14.5px}',
'.m2cont{background:#fbf8ef}',
'.m2blk.nest{margin-right:20px}',
'.m2blk.nest .m2head{font-size:14.5px;padding:11px 14px;border-width:1.5px}',
'.m2blk.nest .m2n{min-width:24px;width:auto;padding:0 5px;height:24px;font-size:11.5px}',
'.m2blk.nest .m2box{font-size:14px}',
'.m2svg{position:absolute;inset:0;pointer-events:none;overflow:visible}'
].join('');
function css(){if(document.getElementById('m2css'))return;var s=document.createElement('style');s.id='m2css';s.textContent=CSS;document.head.appendChild(s)}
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
  if(!root)return{blocks:blocks,pre:pre,used:0,total:nodes.length};
  function walk(pid,parentNum,depth,cur){
    (kids[pid]||[]).forEach(function(cid){
      var c=byId[cid];if(!c)return;
      if(c.k==='b'){
        var lbl,blk;
        if(!parentNum){num++;lbl=String(num);blk={num:lbl,head:c.txt||'',items:[],depth:depth,sub:0};blocks.push(blk)}
        else{var p=blocks.filter(function(b){return b.num===parentNum})[0];p.sub=(p.sub||0)+1;lbl=parentNum+'.'+p.sub;blk={num:lbl,head:c.txt||'',items:[],depth:depth};blocks.push(blk)}
        walk(cid,lbl,depth+1,blk);
      }else if(!cur&&!blocks.length){
        pre.push(c.txt||'');
        walk(cid,parentNum,depth,null);
      }else{
        var use=cur;
        if(!use){use={num:'',head:'',items:[],depth:0};blocks.push(use);cur=use}
        use.items.push({k:c.k||'d',txt:c.txt||''});
        walk(cid,parentNum,depth,use);
      }
    });
  }
  walk(root.id,null,0,null);
  var used=blocks.reduce(function(a,b){return a+b.items.length},0);
  return{blocks:blocks,pre:pre,used:used,total:nodes.length};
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
function html(e,t){
  css();
  t=t||tree(e);
  var cnt=0,en=(e.sub==='إنجليزي');
  var pre=t.pre.length?'<div class="m2pre">'+t.pre.map(function(x){return esc(x)}).join('<br>')+'</div>':'';
  var blocks=t.blocks.map(function(b,i){
    var badge=b.num?'<span class="m2n">'+esc(b.num)+'</span>':'';
    return '<section class="m2blk'+(b.depth?' nest':'')+'"><div class="m2head">'+badge+'<span class="m2t" dir="auto">'+esc(b.head)+'</span></div>'
      + b.items.map(function(n){var ps=parts(n.txt);cnt+=ps.length;return ps.map(function(pc,j){return '<div class="m2box k-'+(n.k||'d')+(n.sub?' m2sub':'')+(j?' m2cont':'')+'"><span dir="auto">'+esc(pc)+'</span>'+(en?spk(pc):'')+'</div>'}).join('')}).join('')
      + '<svg class="m2svg"></svg></section>';
  }).join('');
  return '<div class="card"><div class="row" style="flex-wrap:nowrap;margin:0">'
    + '<button class="ghost" style="flex:0 0 auto" onclick="nbOpen=null;renderNb()">→ رجوع</button>'
    + '<span class="mut" style="flex:1;text-align:center">'+t.blocks.length+' عنوان · '+cnt+' مربع</span>'
    + '<button class="ghost" style="flex:0 0 auto" onclick="map2Off()">الشكل القديم</button></div>'
    + '<h2 style="margin:14px 0 2px;line-height:1.6">'+esc(e.lesson)+'</h2>'
    + '<div class="blbl">خريطة الدرس بالعناوين</div>'
    + pre
    + '<div class="m2wrap">'+blocks+'</div>'
    + (e.imp?'<div class="rule"></div><div class="imp"><div class="ilbl">⭐ المستر قال مهم</div><div class="itxt">'+esc(e.imp)+'</div></div>':'')
    + '<div class="row" style="margin-top:14px"><button class="ghost" style="width:100%" onclick="map2Off()">شوف الشكل القديم للمقارنة</button></div>'
    + '</div>';
}
function draw(){
  Array.prototype.forEach.call(document.querySelectorAll('.m2blk'),function(blk){
    var svg=blk.querySelector('.m2svg'),head=blk.querySelector('.m2head'),boxes=blk.querySelectorAll('.m2box');
    if(!svg)return;svg.innerHTML='';
    if(!head||!boxes.length)return;
    var R=blk.getBoundingClientRect(),W=R.width,H=R.height;
    if(!W)return;
    svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('width',W);svg.setAttribute('height',H);
    var hr=head.getBoundingClientRect();
    var hx=hr.right-R.left-6,hy=hr.top-R.top+hr.height*0.58,sx=W-9;
    var last=boxes[boxes.length-1].getBoundingClientRect();
    var ly=last.top-R.top+last.height/2;
    var d='M'+hx+' '+hy+' C '+(hx+13)+' '+hy+' '+sx+' '+(hy+8)+' '+sx+' '+(hy+26)+' L '+sx+' '+ly;
    var out='<path d="'+d+'" fill="none" stroke="#6e7c46" stroke-width="1.8" stroke-linecap="round"/>';
    Array.prototype.forEach.call(boxes,function(b){
      var br=b.getBoundingClientRect(),by=br.top-R.top+br.height/2,bx=br.right-R.left;
      out+='<path d="M'+sx+' '+by+' L '+(bx+2)+' '+by+'" fill="none" stroke="#6e7c46" stroke-width="1.8"/>';
      out+='<path d="M'+(bx+10)+' '+(by-5)+' L '+(bx+2)+' '+by+' L '+(bx+10)+' '+(by+5)+'" fill="none" stroke="#6e7c46" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
    });
    svg.innerHTML=out;
  });
}
window.map2Off=function(){off=1;try{renderNb()}catch(e){}};
window.map2On=function(){off=0;try{renderNb()}catch(e){}};
var orig=window.renderNb;
window.renderNb=function(){
  try{
    if(!off&&typeof nbOpen!=='undefined'&&nbOpen){
      var e=nb.filter(function(x){return x.id===nbOpen})[0];
      if(e&&!/^en-u\d-words-simple$/.test(e.seed||'')){
        var t=tree(e),has=t.blocks.some(function(b){return b.num});
        if(has){var el=document.getElementById('nbList');if(el){el.innerHTML=html(e,t);draw();return}}
      }
    }
  }catch(err){if(window.console)console.warn('map2',err)}
  return orig.apply(this,arguments);
};
window.addEventListener('resize',function(){if(!off)draw()});
})();
