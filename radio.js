/* Quran radio — live stations + reciter radio (surah by surah) */
(function(){
  var LIVE=[
    {id:"cairo",name:"إذاعة القرآن الكريم من القاهرة",sub:"بث مباشر",url:"https://stream.radiojar.com/8s5u5tpdtwzuv"},
    {id:"nablus",name:"إذاعة القرآن الكريم من نابلس — فلسطين",sub:"بث مباشر",url:"https://quran-radio.org:8080/;?type=http&nocache=29"},
    {id:"khashia",name:"التلاوات الخاشعة",sub:"بث مباشر",url:"https://qurango.net/radio/salma"},
    {id:"dosari",name:"ياسر الدوسري",sub:"بث مباشر",url:"https://qurango.net/radio/yasser_aldosari"}
  ];
  var SURA=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
  var UMAIR=[
    {t:"الفاتحة",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14835.mp3"},
    {t:"البقرة",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14836.mp3"},
    {t:"آل عمران ٢٣-٣٢",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14866.mp3"},
    {t:"المائدة ١٧-٢٦",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14867.mp3"},
    {t:"الأنعام ١٢٨-١٦٥",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14839.mp3"},
    {t:"الأعراف ١٣٠-١٧١",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14840.mp3"},
    {t:"الأنفال ٢٩-٤٠",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14868.mp3"},
    {t:"الأنفال ٣٦-٤٨",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14842.mp3"},
    {t:"التوبة ٦-٥٤",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14843.mp3"},
    {t:"يونس ٢٢-٢٥",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14844.mp3"},
    {t:"هود ٩٦-١٢٣",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14845.mp3"},
    {t:"الحجر ١٦-٤٤",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14869.mp3"},
    {t:"الحجر ٨٠-٩٩",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14870.mp3"},
    {t:"مريم ٧٧-٩٨",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14848.mp3"},
    {t:"الفرقان ١٧-٤٠",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14849.mp3"},
    {t:"الفرقان ٦١-٧٧",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14865.mp3"},
    {t:"الصافات ١٢٣-١٨٢",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14851.mp3"},
    {t:"الحجرات",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14871.mp3"},
    {t:"ق",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14853.mp3"},
    {t:"الذاريات",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14854.mp3"},
    {t:"الطور",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14864.mp3"},
    {t:"الرحمن ١٧-٣٦",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14872.mp3"},
    {t:"الواقعة ١-٤٠",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14873.mp3"},
    {t:"الملك",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14858.mp3"},
    {t:"الإنسان",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14859.mp3"},
    {t:"النبأ",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14860.mp3"},
    {t:"المطففين",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14874.mp3"},
    {t:"البروج",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14875.mp3"},
    {t:"الشمس",u:"https://media.quranify.pro/audio/reciter_audios/1030/collections/14863.mp3"}
  ];
  var RECITERS=[
    {id:"abdulrahman",name:"عبد الرحمن مسعد",sub:"تلاوات مختارة",base:"https://archive.org/download/010_20221110/",
     surahs:[107,100,88,87,78,73,49,32,29,23,19,10]},
    {id:"islams",name:"إسلام صبحي",sub:"مرتل · حفص عن عاصم",base:"https://cdn.mp3quran.net/audio/islam-sobhi/r1/",
     surahs:[103,108,110,106,112,97,105,111,113,109,114,1,107,94,95,98,99,102,104,62,63,93,100,101,66,60,61,91,86,49,64,82,87,96,73,90,92,58,85,59,84,88,71,72,48,57,81,32,67,89,76,31,46,83,47,75,78,80,13,70,35,50,79,52,77,14,68,69,42,34,41,54,74,44,30,51,53,24,29,33,8,25,22,55,36,28,38,43,27,56,19,15,10,18,12,17,21,23,5,11,16,9,20,6,4,3,7,26,2]},
    {id:"umair",name:"عمير شميم",sub:"تلاوات مختارة",tracks:UMAIR}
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
  function isRec(s){return !!(s&&(s.surahs||s.tracks))}
  function cnt(s){return s&&s.tracks?s.tracks.length:(s&&s.surahs?s.surahs.length:0)}
  function srcOf(s,i){
    if(!isRec(s))return s.url;
    if(s.tracks)return s.tracks[i].u;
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
    audio.addEventListener("error",function(){try{audio.dataset.src=""}catch(e){}paint("تعذّر التشغيل — دوس تشغيل تاني")});
    audio.addEventListener("waiting",function(){if(!playing())return;paint("بيحمّل…")});
    audio.addEventListener("stalled",function(){paint("بيحمّل… (الشبكة بطيئة)")});
    return audio;
  }
  function playing(){return !!(audio&&!audio.paused)}
  function nowText(){
    var s=byId(cur||saved());
    if(!playing())return "متوقف";
    if(s.tracks)return "شغّال · "+s.tracks[idx].t+" · "+s.name;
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
    if(lab) lab.textContent=s.tracks?(s.tracks[idx].t+" · "+(idx+1)+"/"+s.tracks.length):(isRec(s)?("سورة "+SURA[s.surahs[idx]-1]+" · "+(idx+1)+"/"+s.surahs.length):"");
    [].forEach.call(document.querySelectorAll("#sheetRadio .radrow"),function(r){r.classList.toggle("on",r.getAttribute("data-st")===(cur||saved()))});
  }
  function start(autoplay){
    var s=byId(cur||saved());
    var a=ensureAudio();
    var src=srcOf(s,idx);
    if(a.dataset.src!==src){ a.src=src; a.dataset.src=src; try{a.preload=(s&&s.tracks)?"metadata":"none"}catch(e){} }
    if(autoplay===false){ paint(); return }
    if(s&&s.tracks)paint("بيحمّل…");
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
    idx=(idx+1)%cnt(s); saveIdx(idx);
    start(playing()||auto===true);
  }
  function prev(){
    var s=byId(cur||saved());
    if(!isRec(s))return;
    idx=(idx-1+cnt(s))%cnt(s); saveIdx(idx);
    start(playing());
  }
  function pick(id){
    var was=playing();
    cur=id; save(id);
    var s=byId(id);
    if(isRec(s)){ idx=savedIdx()%cnt(s) } else { idx=0 }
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
    ["cairo","nablus","khashia","abdulrahman","islams","dosari","umair"].forEach(function(id){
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
