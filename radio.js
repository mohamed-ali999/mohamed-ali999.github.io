/* Quran radio — live stations + reciter radio (surah by surah) */
(function(){
  var LIVE=[
    {id:"cairo",name:"إذاعة القرآن الكريم من القاهرة",sub:"بث مباشر",url:"https://stream.radiojar.com/8s5u5tpdtwzuv"},
    {id:"khashia",name:"التلاوات الخاشعة",sub:"بث مباشر",url:"https://qurango.net/radio/salma"},
    {id:"dosari",name:"ياسر الدوسري",sub:"بث مباشر",url:"https://qurango.net/radio/yasser_aldosari"}
  ];
  var SURA=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
  var RECITERS=[
    {id:"abdulrahman",name:"عبد الرحمن مسعد",sub:"تلاوات مختارة",base:"https://archive.org/download/010_20221110/",
     surahs:[107,100,88,87,78,73,49,32,29,23,19,10]},
    {id:"islams",name:"إسلام صبحي",sub:"مرتل · حفص عن عاصم",base:"https://cdn.mp3quran.net/audio/islam-sobhi/r1/",
     surahs:[103,108,110,106,112,97,105,111,113,109,114,1,107,94,95,98,99,102,104,62,63,93,100,101,66,60,61,91,86,49,64,82,87,96,73,90,92,58,85,59,84,88,71,72,48,57,81,32,67,89,76,31,46,83,47,75,78,80,13,70,35,50,79,52,77,14,68,69,42,34,41,54,74,44,30,51,53,24,29,33,8,25,22,55,36,28,38,43,27,56,19,15,10,18,12,17,21,23,5,11,16,9,20,6,4,3,7,26,2]}
  ];
  var LS="md_radio_station", LSI="md_radio_idx";
  var cur=null, idx=0, audio=null, built=false;

  function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
  function all(){return LIVE.concat(RECITERS)}
  function byId(id){var a=all();for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return LIVE[0]}
  function saved(){try{return localStorage.getItem(LS)||LIVE[0].id}catch(e){return LIVE[0].id}}
  function save(id){try{localStorage.setItem(LS,id)}catch(e){}}
  function savedIdx(){try{var v=parseInt(localStorage.getItem(LSI),10);return isNaN(v)?0:v}catch(e){return 0}}
  function saveIdx(i){try{localStorage.setItem(LSI,String(i))}catch(e){}}
  function pad(n){return ("00"+n).slice(-3)}
  function isRec(s){return !!(s&&s.surahs)}
  function srcOf(s,i){
    if(!isRec(s))return s.url;
    return s.base+pad(s.surahs[i])+".mp3";
  }
  function ensureAudio(){
    if(audio)return audio;
    audio=document.createElement("audio");
    audio.id="quranAudio"; audio.preload="none";
    audio.style.display="none"; document.body.appendChild(audio);
    audio.addEventListener("playing",function(){paint()});
    audio.addEventListener("pause",function(){paint()});
    audio.addEventListener("ended",function(){ next(true) });
    audio.addEventListener("error",function(){paint("تعذّر التشغيل — جرّب تاني")});
    return audio;
  }
  function playing(){return !!(audio&&!audio.paused)}
  function nowText(){
    var s=byId(cur||saved());
    if(!playing())return "متوقف";
    if(isRec(s))return "شغّال · سورة "+SURA[s.surahs[idx]-1]+" · "+s.name;
    return "شغّال دلوقتي · "+s.name;
  }
  function paint(err){
    var s=byId(cur||saved());
    var st=document.getElementById("radioState"); if(st) st.textContent=err||nowText();
    var b=document.getElementById("radioPlay");
    if(b){ b.textContent=playing()?"إيقاف":"تشغيل"; b.classList.toggle("on",playing()) }
    var dot=document.getElementById("radioDot"); if(dot) dot.classList.toggle("on",playing());
    var nav=document.getElementById("radioNav");
    if(nav) nav.style.display=isRec(s)?"flex":"none";
    var lab=document.getElementById("radioSura");
    if(lab) lab.textContent=isRec(s)?("سورة "+SURA[s.surahs[idx]-1]+" · "+(idx+1)+"/"+s.surahs.length):"";
    [].forEach.call(document.querySelectorAll("#sheetRadio .radrow"),function(r){r.classList.toggle("on",r.getAttribute("data-st")===(cur||saved()))});
  }
  function start(autoplay){
    var s=byId(cur||saved());
    var a=ensureAudio();
    var src=srcOf(s,idx);
    if(a.dataset.src!==src){ a.src=src; a.dataset.src=src }
    if(autoplay===false){ paint(); return }
    var p=a.play();
    if(p&&p.catch)p.catch(function(err){
      if(err&&err.name==="NotAllowedError")paint("دوس تشغيل عشان يبدأ");
      else paint("تعذّر التشغيل — جرّب تاني");
    });
    paint();
  }
  function play(){ start(true) }
  function stop(){ if(audio){audio.pause(); try{audio.currentTime=0}catch(e){}} paint() }
  function next(auto){
    var s=byId(cur||saved());
    if(!isRec(s))return;
    idx=(idx+1)%s.surahs.length; saveIdx(idx);
    start(playing()||auto===true);
  }
  function prev(){
    var s=byId(cur||saved());
    if(!isRec(s))return;
    idx=(idx-1+s.surahs.length)%s.surahs.length; saveIdx(idx);
    start(playing());
  }
  function pick(id){
    var was=playing();
    cur=id; save(id);
    var s=byId(id);
    if(isRec(s)){ idx=savedIdx()%s.surahs.length } else { idx=0 }
    start(true);
    paint();
  }
  function row(s){
    var r=el("div","radrow"+(s.id===(cur||saved())?" on":""));
    r.setAttribute("data-st",s.id);
    var nm=el("div","radnm"); nm.appendChild(el("b",null,s.name)); nm.appendChild(el("span",null,s.sub));
    r.appendChild(nm);
    r.onclick=function(){ pick(s.id) };
    return r;
  }
  function build(){
    if(built)return; built=true;
    var sheet=el("div","sheet"); sheet.id="sheetRadio";
    var panel=el("div","panel");
    var head=el("div","phead");
    head.appendChild(el("h3",null,"راديو القرآن"));
    var x=el("button","x","✕"); x.type="button"; x.onclick=close; head.appendChild(x);
    panel.appendChild(head);
    var list=el("div","radlist");
    ["cairo","khashia","abdulrahman","islams","dosari"].forEach(function(id){
      var st=null, i;
      for(i=0;i<LIVE.length;i++) if(LIVE[i].id===id) st=LIVE[i];
      for(i=0;i<RECITERS.length;i++) if(RECITERS[i].id===id) st=RECITERS[i];
      if(st) list.appendChild(row(st));
    });
    panel.appendChild(list);
    var now=el("div","radnow"); var dot=el("span","raddot"); dot.id="radioDot"; now.appendChild(dot);
    var st=el("span",null,"متوقف"); st.id="radioState"; now.appendChild(st);
    panel.appendChild(now);
    var sura=el("div","radsura"); sura.id="radioSura"; panel.appendChild(sura);
    var ctl=el("div","radctl");
    var pb=el("button","radplay","تشغيل"); pb.id="radioPlay"; pb.type="button";
    pb.onclick=function(){ playing()?stop():play() };
    var nav=el("div","radnav"); nav.id="radioNav";
    var nx=el("button","radskip","التالي"); nx.type="button"; nx.onclick=function(){next(false)};
    var pv=el("button","radskip","السابق"); pv.type="button"; pv.onclick=prev;
    nav.appendChild(pv); nav.appendChild(nx);
    ctl.appendChild(nav); ctl.appendChild(pb); panel.appendChild(ctl);
    sheet.appendChild(panel); document.body.appendChild(sheet);
    sheet.addEventListener("click",function(e){ if(e.target===sheet) close() });
    cur=saved(); idx=savedIdx(); paint();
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
    var b=el("button","toolbtn"); b.id="openRadio"; b.type="button";
    b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5a11 11 0 0 1 16 0"/><path d="M7 14a7 7 0 0 1 10 0"/><path d="M10 17.4a3 3 0 0 1 4 0"/><circle cx="12" cy="20" r="1"/></svg><span>راديو القرآن</span>';
    b.onclick=function(){ var t=document.getElementById("sheetTools"); if(t)t.classList.remove("open"); open() };
    grid.appendChild(b);
  }
  function boot(){ addEntry(); placeInGrid(); }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot); else boot();
  var n=0,t=setInterval(function(){ addEntry(); placeInGrid(); if(++n>40)clearInterval(t) },500);
  try{ new MutationObserver(function(){ placeInGrid() }).observe(document.body,{childList:true,subtree:true}) }catch(e){}
  document.addEventListener("click",function(e){ if(e.target&&e.target.closest&&e.target.closest("#btnPlus"))setTimeout(function(){addEntry();placeInGrid()},60) },true);
  window.__quranRadio={open:open,close:close,play:play,stop:stop,next:next,prev:prev,pick:pick,isPlaying:playing};
})();
