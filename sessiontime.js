/* تنبيه الساعة: بعد ساعة استخدام متواصل يظهر تنبيه ودّي مرة واحدة في الجلسة */
(function(){
  var LIMIT_MS = 20000; /* TEST VALUE - يرجع 60 دقيقة بعد الاختبار */
  var acc = 0, last = Date.now(), fired = false, pending = false, timer = null, micTimer = null;
  function visible(){ return document.visibilityState === "visible"; }
  function app(){ return window.__app || {}; }
  function inMic(){ try{ return !!(app().voice && app().voice.micOn); }catch(e){ return false; } }
  var MSG = "عدّت ساعة وأنت في الشات. خد بريك، اقفل الموقع وارجع بعد شوية — هتلاقي كل حاجة زي ما سيبتها.";
  function show(){
    try{ if(window.__fn && window.__fn.toast) return window.__fn.toast(MSG, 12000); }catch(e){}
    try{ var el=document.getElementById("toast"); if(el){ el.textContent=MSG; el.classList.add("show");
      setTimeout(function(){ el.classList.remove("show"); }, 12000); } }catch(e){}
  }
  function stopTimers(){ if(timer){ clearTimeout(timer); timer=null; } if(micTimer){ clearInterval(micTimer); micTimer=null; } }
  function arm(){
    if(timer){ clearTimeout(timer); timer=null; }
    if(fired || pending || !visible()) return;
    var remain = LIMIT_MS - acc;
    timer = setTimeout(check, Math.max(1000, remain));
  }
  function check(){
    if(fired) return;
    if(!visible()) return;             /* الوقت المخفي مش محسوب */
    acc += Math.min(Date.now() - last, LIMIT_MS);
    last = Date.now();
    if(acc < LIMIT_MS){ arm(); return; }
    if(inMic()){ pending = true; watchMic(); return; }
    fired = true; stopTimers(); show();
  }
  function watchMic(){
    if(micTimer) return;
    micTimer = setInterval(function(){
      if(fired) return;
      if(!inMic()){ pending = false; fired = true; stopTimers(); show(); }
    }, 5000);
  }
  document.addEventListener("visibilitychange", function(){
    if(visible()){ last = Date.now(); arm(); }
    else { if(timer){ clearTimeout(timer); timer=null; } }
  });
  window.addEventListener("beforeunload", stopTimers);
  window.__sessInfo = function(){ return {acc: acc, limit: LIMIT_MS, fired: fired, pending: pending, inMic: inMic()}; };
  arm();
})();
