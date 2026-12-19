/* متجر الإطارات ومؤثرات الملف الشخصي — ملف مستقل (الأصول والأسعار هنا فقط) */
(function(){
  var F=[
    {id:"fr01",n:"إطار ٠١",c:3,cur:"gold"},
    {id:"fr02",n:"إطار ٠٢",c:5,cur:"gold"},
    {id:"fr03",n:"إطار ٠٣",c:5,cur:"gold"},
    {id:"fr04",n:"إطار ٠٤",c:5,cur:"gold"},
    {id:"fr05",n:"إطار ٠٥",c:6,cur:"gold"},
    {id:"fr06",n:"إطار ٠٦",c:8,cur:"gold"},
    {id:"fr07",n:"إطار ٠٧ — فراشة",c:900,cur:"coins"},
    {id:"fr08",n:"إطار ٠٨ — ثابت",c:300,cur:"coins"},
    {id:"fr09",n:"إطار ٠٩",c:4,cur:"gold"},
    {id:"fr10",n:"إطار ١٠",c:4,cur:"gold"},
    {id:"fr11",n:"إطار ١١",c:1200,cur:"coins"},
    {id:"fr12",n:"إطار ١٢",c:6,cur:"gold"},
    {id:"fr13",n:"إطار ١٣",c:5,cur:"gold"},
    {id:"fr14",n:"إطار ١٤",c:7,cur:"gold"},
    {id:"fr15",n:"إطار ١٥",c:1500,cur:"coins"},
    {id:"fr16",n:"إطار ١٦",c:6,cur:"gold"},
    {id:"frorig1",n:"نبض النيون",c:12,cur:"gold",s:"frorig-1"},
    {id:"frorig2",n:"تاج العواطلية",c:60,cur:"gold",s:"frorig-2"},
    {id:"frorig3",n:"نجمة أندلسية",c:14,cur:"gold",s:"frorig-3"},
    {id:"frorig4",n:"مدار الجواهر",c:18,cur:"gold",s:"frorig-4"}
  ];
  var X=[
    {id:"ef144",n:"مؤثر ١٤٤",c:6,cur:"gold",v:"effect-144"},
    {id:"ef145",n:"مؤثر ١٤٥",c:6,cur:"gold",v:"effect-145"},
    {id:"ef146",n:"مؤثر ١٤٦",c:5,cur:"gold",v:"effect-146"},
    {id:"ef147",n:"مؤثر ١٤٧",c:3,cur:"gold",v:"effect-147"},
    {id:"ef148",n:"مؤثر ١٤٨",c:9,cur:"gold",v:"effect-148"},
    {id:"ef149",n:"مؤثر ١٤٩",c:9,cur:"gold",v:"effect-149"},
    {id:"ef152",n:"مؤثر ١٥٢",c:5,cur:"gold",v:"effect-152"},
    {id:"ef153",n:"مؤثر ١٥٣",c:9,cur:"gold",v:"effect-153"},
    {id:"ef154",n:"مؤثر ١٥٤",c:4,cur:"gold",v:"effect-154"},
    {id:"eforig1",n:"شفق",c:15,cur:"gold",v:"eforig-1"},
    {id:"eforig2",n:"مطر النجوم",c:20,cur:"gold",v:"eforig-2"},
    {id:"eforig3",n:"إطار النور",c:12,cur:"gold",v:"eforig-3"}
  ];
  var P=[
    {id:"pl1",n:"نيم بليت بنفسجي",c:10,col:"#a78bfa",art:"frame-01"},
    {id:"pl2",n:"نيم بليت فوشيا",c:14,col:"#ec4899",art:"frame-09"},
    {id:"pl3",n:"نيم بليت سماوي",c:14,col:"#22d3ee",art:"frame-12"},
    {id:"pl4",n:"نيم بليت ذهبي",c:24,col:"#f6c453",art:"frame-05"},
    {id:"pl5",n:"نيم بليت قرمزي",c:30,col:"#ef4444",art:"frame-04"},
    {id:"pl6",n:"نيم بليت ملكي",c:60,col:"#fde68a",art:"frame-15"}
  ];
  window.STORE_PLATES=P.map(function(o){return {id:o.id,name:o.n,cost:o.c,cur:"gold",col:o.col,art:o.art}});
  window.STORE_FRAMES=F.map(function(o){return {id:o.id,name:o.n,cost:o.c,cur:o.cur,anim:1}});
  window.STORE_FX=X.map(function(o){return {id:o.id,name:o.n,cost:o.c,cur:o.cur,anim:1}});
  var css="";
  css+=".av[class*='frame-fr'],.avatar[class*='frame-fr']{position:relative!important;overflow:visible!important}";
  css+=".av[class*='frame-fr']::after,.avatar[class*='frame-fr']::after{content:'';position:absolute;top:-14%;bottom:-14%;left:-14%;right:-14%;background-size:contain;background-repeat:no-repeat;background-position:center;pointer-events:none;z-index:3}";
  F.forEach(function(o){var i=o.s||("frame-"+o.id.slice(2));css+=".av.frame-"+o.id+"::after,.avatar.frame-"+o.id+"::after{background-image:url('assets/frames/"+i+".webp')}"});
  css+="#shopBody .shoppv{position:relative}";
  css+="#shopBody .shoppv::before{content:'';position:absolute;inset:0;background-size:cover;background-position:center;background-repeat:no-repeat;pointer-events:none;z-index:4;opacity:.78;border-radius:14px}";
  X.forEach(function(o){css+="#shopBody .shoppv:has(.avatar.fx-"+o.id+")::before{background-image:url('assets/fx/"+(o.pv||("prev-"+o.v.replace('effect-','')))+".webp')}"});
    P.forEach(function(o){
    css+=".bub.plate-"+o.id+"{border-color:"+o.col+"!important;box-shadow:0 0 0 1px "+o.col+"55,0 4px 18px "+o.col+"33}";
    css+=".bub.plate-"+o.id+" .who{color:"+o.col+"!important}";
    css+=".bub.plate-"+o.id+"::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;border:1px solid "+o.col+"66}";
    css+="#shopBody .platepv.plate-"+o.id+"{border-color:"+o.col+"!important;box-shadow:0 0 0 1px "+o.col+"55}";
  });
css+="#shopBody .shoppv .avatar{width:64px!important;height:64px!important}";
  css+="#shopBody .shoppv{background:linear-gradient(135deg,#f2edff,#e4d9ff)!important;border-radius:14px}";
  css+="#shopBody .shoppv{overflow:hidden!important}";
  css+="#shopBody .shoppv span{position:relative!important;z-index:9!important;color:#fff!important;text-shadow:0 1px 3px rgba(0,0,0,.9)}";
  css+="#shopBody .shoppv .avatar{position:relative!important;z-index:5!important}";
  css+="#sheetProfile .panel{position:relative;overflow:hidden}";
  css+="#sheetProfile .panel>#fxVid{position:absolute;inset:0;width:100%;height:100%;background-size:cover;background-position:center;background-repeat:no-repeat;opacity:.45;pointer-events:none;z-index:2;border-radius:inherit}";
  css+="#sheetProfile .panel>*:not(#fxVid){position:relative;z-index:1}";
  var st=document.createElement("style");st.id="framesMediaCss";st.textContent=css;document.head.appendChild(st);
  window.__fxApply=function(uid){
    try{
      var panel=document.querySelector("#sheetProfile .panel");if(!panel)return;
      var u=(window.__uOf&&window.__uOf(uid))||{};var fx=u.fx||"";
      var it=X.filter(function(o){return o.id===fx})[0];
      var old=panel.querySelector("#fxVid");
      if(!it){old&&old.remove();return}
      if(old&&old.getAttribute("data-fx")===it.id)return;
      old&&old.remove();
      var v=document.createElement("div");v.id="fxVid";v.setAttribute("data-fx",it.id);
      v.style.backgroundImage="url('assets/fx/"+it.v+".webp')";
      panel.insertBefore(v,panel.firstChild);
    }catch(e){}
  };
})();

/* ===== ثيمات: سكين كامل من سجل واحد ===== */
var THEMES=[{id:"th1",n:"بنفسجي ليلي",c:40,col:"#a78bfa",bg:"assets/themes/night.webp",bar:"rgba(24,10,42,.72)",rim:"#a78bfa",bub:"rgba(38,16,64,.72)",bubInk:"#f3ecff",rad:16}];
window.STORE_THEMES=THEMES.map(function(o){return {id:o.id,name:o.n,cost:o.c,cur:"gold",col:o.col,art:o.bg}});
window.THEME_RECORDS=THEMES;
