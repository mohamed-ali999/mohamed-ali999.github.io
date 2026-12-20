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
      btn.title = e?"رسالة صوتية":"إرسال";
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

  var GALLERY='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M4 17l5-4.5 4 3.5 3-2.5 4 3.5"/></svg>';
  function wireDm(){
    var form=document.getElementById("dmForm"), inp=document.getElementById("dmInput"),
        send=form&&form.querySelector(".dm-send"), img=document.getElementById("dmImage"),
        mic=document.getElementById("dmVoice");
    if(img&&!img.dataset.galWired){ img.dataset.galWired="1"; img.innerHTML=GALLERY; img.setAttribute("aria-label","إرسال صورة"); img.title="إرسال صورة"; }
    if(!send||!inp||send.dataset.micWired)return;
    send.dataset.micWired="1";
    function empty(){ return !String(inp.value||"").trim() }
    function paint(){
      var e=empty();
      send.innerHTML = e?MIC:ARROW;
      send.classList.toggle("micmode",e);
      send.setAttribute("aria-label", e?"رسالة صوتية":"إرسال");
    }
    inp.addEventListener("input",paint);
    inp.addEventListener("keyup",paint);
    if(!form.dataset.refWired){
      form.dataset.refWired="1";
      var bar=document.createElement("div");
      bar.className="dm-refuse"; bar.hidden=true;
      bar.innerHTML='<span class="dmt">الخاص مقفول مع العضو ده — مش هينفع تبعت لحد ما تفتحه</span><button type="button" class="dm-unlock">افتح الخاص</button>';
      form.parentNode.insertBefore(bar, form);
      bar.querySelector(".dm-unlock").addEventListener("click", async function(){
        try{
          var me=window.__app&&window.__app.user&&window.__app.user.uid;
          if(me&&window.__dmUid&&window.dbSet) await window.dbSet("users/"+me+"/dmOpts/"+window.__dmUid+"/c", null);
          bar.hidden=true;
        }catch(e){}
      });
      send.addEventListener("click", async function(ev){
        var i2=document.getElementById("dmInput");
        if(!i2 || !String(i2.value||"").trim()) return;
        ev.preventDefault(); ev.stopImmediatePropagation();
        var blocked=false;
        try{
          var me=window.__app&&window.__app.user&&window.__app.user.uid;
          if(me&&window.__dmUid&&window.dbGet) blocked=!!(await window.dbGet("users/"+me+"/dmOpts/"+window.__dmUid+"/c"));
        }catch(e){}
        if(blocked){ bar.hidden=false; return; }
        bar.hidden=true;
        try{ if(form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true})); }
        catch(e){ form.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true})) }
      }, true);
    }
    send.addEventListener("click",function(ev){
      if(!empty())return;
      ev.preventDefault(); ev.stopPropagation();
      if(mic)mic.click();
    },true);
    paint();
    setInterval(paint,1200);
  }


  function wireLockSwitch(){
    var menu=document.getElementById("dmMenu"), sw=document.getElementById("dmoCloseSw");
    if(!menu||!sw||menu.dataset.lockSync)return;
    menu.dataset.lockSync="1";
    var sync=async function(){
      try{
        var me=window.__app&&window.__app.user&&window.__app.user.uid, peer=window.__dmUid;
        if(!me||!peer||!window.dbGet)return;
        var o=(await window.dbGet("users/"+me+"/dmOpts/"+peer))||{};
        sw.checked=!!o.c;
      }catch(e){}
    };
    try{ new MutationObserver(function(){ if(!menu.classList.contains("hidden")) sync() }).observe(menu,{attributes:true,attributeFilter:["class"]}) }catch(e){}
    var mb=document.getElementById("dmMenuBtn"); if(mb) mb.addEventListener("click",function(){ setTimeout(sync,250) });
  }

  function paintDmBubbles(){
    var list=document.getElementById("dmList"); if(!list)return;
    var ms=list.querySelectorAll(".m");
    for(var i=0;i<ms.length;i++){
      var m=ms[i], b=m.querySelector(".bub");
      if(!b||b.classList.contains("msgFeat"))continue;
      var mine=m.classList.contains("mine");
      b.style.setProperty("background", mine?"#7c3aed":"#ffffff","important");
      b.style.setProperty("color", mine?"#ffffff":"#241d3d","important");
      b.style.setProperty("border","1px solid "+(mine?"rgba(255,255,255,.14)":"rgba(124,58,237,.18)"),"important");
      var t=b.querySelector(".t"); if(t)t.style.setProperty("color", mine?"rgba(255,255,255,.8)":"rgba(36,29,61,.55)","important");
      var w=b.querySelector(".who"); if(w)w.style.setProperty("color", mine?"rgba(255,255,255,.9)":"#5b3fa8","important");
    }
  }
  function watchDm(){
    var list=document.getElementById("dmList");
    if(!list||list.dataset.dmWired)return;
    list.dataset.dmWired="1";
    paintDmBubbles();
    try{ new MutationObserver(paintDmBubbles).observe(list,{childList:true,subtree:true}) }catch(e){}
    setInterval(paintDmBubbles,900);
  }
  ready(function(){wire();wireDm();watchDm();wireLockSwitch()});
  var n=0,t=setInterval(function(){ wire(); wireDm(); watchDm(); wireLockSwitch(); if(++n>120)clearInterval(t) },500);
})();
