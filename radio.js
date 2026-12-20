/* Quran radio — Cairo (إذاعة القرآن الكريم من القاهرة) */
(function(){
  var STATIONS=[{id:"cairo",name:"إذاعة القرآن الكريم من القاهرة",sub:"بث مباشر",url:"https://stream.radiojar.com/8s5u5tpdtwzuv"}];
  var LS="md_radio_station";
  var cur=null, audio=null, built=false;
  function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
  function saved(){try{return localStorage.getItem(LS)||STATIONS[0].id}catch(e){return STATIONS[0].id}}
  function save(id){try{localStorage.setItem(LS,id)}catch(e){}}
  function station(id){for(var i=0;i<STATIONS.length;i++)if(STATIONS[i].id===id)return STATIONS[i];return STATIONS[0]}
  function ensureAudio(){
    if(audio)return audio;
    audio=document.createElement("audio");
    audio.id="quranAudio"; audio.preload="none"; audio.loop=true;
    audio.style.display="none"; document.body.appendChild(audio);
    audio.addEventListener("playing",function(){paint()});
    audio.addEventListener("pause",function(){paint()});
    audio.addEventListener("error",function(){paint("تعذّر التشغيل — جرّب تاني")});
    
    return audio;
  }
  function playing(){return !!(audio&&!audio.paused)}
  function paint(err){
    var s=station(cur||saved());
    var st=document.getElementById("radioState"); if(st) st.textContent = err|| (playing()?"شغّال دلوقتي · "+s.name:"متوقف");
    var b=document.getElementById("radioPlay");
    if(b){ b.textContent = playing()?"إيقاف":"تشغيل"; b.classList.toggle("on",playing()) }
    var dot=document.getElementById("radioDot"); if(dot) dot.classList.toggle("on",playing());
  }
  function play(){
    var s=station(saved()); cur=s.id;
    var a=ensureAudio();
    if(a.dataset.src!==s.url){a.src=s.url;a.dataset.src=s.url}
    var p=a.play(); if(p&&p.catch)p.catch(function(err){ if(err&&err.name==="NotAllowedError"){paint("دوس تشغيل عشان يبدأ")} else {paint("تعذّر التشغيل — جرّب تاني")} });
    paint();
  }
  function stop(){ if(audio){audio.pause(); try{audio.currentTime=0}catch(e){}} paint(); }
  function build(){
    if(built)return; built=true;
    var sheet=el("div","sheet"); sheet.id="sheetRadio";
    var panel=el("div","panel");
    var head=el("div","phead");
    head.appendChild(el("h3",null,"راديو القرآن"));
    var x=el("button","x","✕"); x.type="button"; x.onclick=close; head.appendChild(x);
    panel.appendChild(head);
    var list=el("div","radlist");
    STATIONS.forEach(function(s){
      var row=el("div","radrow"+(s.id===saved()?" on":""));
      row.setAttribute("data-st",s.id);
      var nm=el("div","radnm"); nm.appendChild(el("b",null,s.name)); nm.appendChild(el("span",null,s.sub));
      row.appendChild(nm);
      row.onclick=function(){
        cur=s.id; save(s.id);
        [].forEach.call(list.children,function(c){c.classList.toggle("on",c.getAttribute("data-st")===s.id)});
        if(playing())play(); else paint();
      };
      list.appendChild(row);
    });
    panel.appendChild(list);
    var now=el("div","radnow"); var dot=el("span","raddot"); dot.id="radioDot"; now.appendChild(dot);
    var st=el("span",null,"متوقف"); st.id="radioState"; now.appendChild(st);
    panel.appendChild(now);
    var ctl=el("div","radctl");
    var pb=el("button","radplay","تشغيل"); pb.id="radioPlay"; pb.type="button";
    pb.onclick=function(){ playing()?stop():play() };
    ctl.appendChild(pb); panel.appendChild(ctl);
    sheet.appendChild(panel); document.body.appendChild(sheet);
    sheet.addEventListener("click",function(e){ if(e.target===sheet) close() });
    cur=saved(); paint();
    setInterval(function(){
      try{ var v=window.__app&&window.__app.voice; if(audio&&v&&v.micOn&&!audio.paused){ audio.volume=0.15 } else if(audio&&audio.volume<1){ audio.volume=1 } }catch(e){}
    },1000);
  }
  function open(){ build(); placeInGrid(); document.getElementById("sheetRadio").classList.add("open"); paint(); }
  function close(){ var s=document.getElementById("sheetRadio"); if(s)s.classList.remove("open") }
  function gridEl(){ return document.querySelector("#sheetTools .grid3")||document.querySelector("#sheetTools .panel"); }
  function placeInGrid(){
    var g=gridEl(); if(!g)return;
    var rb=document.getElementById("openRadio"); if(rb&&rb.parentElement!==g)g.appendChild(rb);
    var fb=document.getElementById("toolFeat"); if(fb&&fb.parentElement!==g)g.appendChild(fb);
    if(rb&&fb&&rb.nextElementSibling!==fb)g.insertBefore(rb,fb);
  }
  function addEntry(){
    var grid=gridEl();
    if(!grid||document.getElementById("openRadio"))return;
    var b=el("button","toolbtn","راديو القرآن"); b.id="openRadio"; b.type="button";
    b.onclick=function(){ var t=document.getElementById("sheetTools"); if(t)t.classList.remove("open"); open() };
    grid.appendChild(b);
  }
  function boot(){ addEntry(); }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot); else boot();
  var n=0,t=setInterval(function(){ addEntry(); placeInGrid(); if(++n>40)clearInterval(t) },500);
  try{ new MutationObserver(function(){ placeInGrid() }).observe(document.body,{childList:true,subtree:true}) }catch(e){}
  document.addEventListener("click",function(e){ if(e.target&&e.target.closest&&e.target.closest("#btnPlus"))setTimeout(placeInGrid,60) },true);
  window.__quranRadio={open:open,close:close,play:play,stop:stop,isPlaying:playing};
})();
