(function(){
function fix(){
  try{
    var as=document.querySelectorAll(".audBlk audio");
    for(var i=0;i<as.length;i++){
      var a=as[i];
      if(a.preload!=="metadata"){
        a.preload="metadata";
        if(a.readyState===0){ try{ a.load(); }catch(e){} }
      }
    }
  }catch(e){}
}
setInterval(fix,1200);
window.addEventListener("load",function(){setTimeout(fix,900)});
})();
