/* composer: mic when empty, send arrow when there is text */
(function(){
  var ARROW='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l16-8-6 8 6 8z"/></svg>';
  var MIC='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>';
  function ready(f){ if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f); else f() }
  function wire(){
    var input=document.getElementById("msgInput"), btn=document.getElementById("btnSend");
    if(!input||!btn||btn.dataset.micWired)return;
    btn.dataset.micWired="1";
    function empty(){ return !String(input.value||"").trim() }
    function paint(){
      var e=empty();
      btn.innerHTML = e?MIC:ARROW;
      btn.classList.toggle("micmode",e);
      btn.title = e?"تسجيل صوتي":"إرسال";
    }
    input.addEventListener("input",paint);
    input.addEventListener("change",paint);
    input.addEventListener("keyup",paint);
    btn.addEventListener("click",function(ev){
      if(!empty())return;
      ev.preventDefault(); ev.stopPropagation();
      var t=document.getElementById("toolVoice");
      if(t&&t.onclick)t.onclick();
    },true);
    paint();
    setInterval(paint,1200);
  }
  ready(wire);
  var n=0,t=setInterval(function(){ wire(); if(++n>60)clearInterval(t) },500);
})();
