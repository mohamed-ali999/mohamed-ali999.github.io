/* ===== غلاف الملف الشخصي: صورة كاملة في الأعلى وزرارين عايمين فوقها ===== */
(function () {
  "use strict";
  var CSS = [
    "#sheetProfile #profTop{padding:0!important;background-image:none!important;background-color:transparent!important;position:relative!important;overflow:hidden!important;border-radius:18px 18px 0 0!important}",
    "#sheetProfile #profCover{position:absolute!important;top:0!important;left:0!important;right:0!important;bottom:auto!important;height:320px!important;min-height:0!important;max-height:none!important;display:block!important;",
    "border-radius:18px 18px 0 0!important;overflow:hidden!important;padding:0!important;background-size:cover!important;background-position:center center!important;",
    "background-repeat:no-repeat!important;box-shadow:inset 0 -34px 40px -26px rgba(0,0,0,.55)!important}",
    "#sheetProfile #profCover.md-hascover{background-color:#241f38!important}",
    "#sheetProfile #profCover .covbtn,#sheetProfile #profCover .covbtn2{position:absolute!important;top:10px!important;width:auto!important;max-width:46%!important;",
    "height:30px!important;line-height:28px!important;padding:0 12px!important;margin:0!important;font-size:11px!important;font-weight:800!important;border-radius:999px!important;",
    "background:rgba(17,14,28,.5)!important;color:#fff!important;border:1px solid rgba(255,255,255,.5)!important;",
    "-webkit-backdrop-filter:blur(8px)!important;backdrop-filter:blur(8px)!important;box-shadow:0 4px 12px rgba(0,0,0,.28)!important;",
    "z-index:3!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
    "#sheetProfile #profCover #coverBtn{left:10px!important;right:auto!important}",
    "#sheetProfile #profCover #cover2Btn{right:10px!important;left:auto!important}",
    "#sheetProfile .profhero{position:relative!important;z-index:2!important;margin-top:0!important;padding-top:12px!important;background:transparent!important;background-image:none!important;background-color:transparent!important}",
    "html[data-theme=\"light\"] #sheetProfile .profhero{background:transparent!important;background-image:none!important}",
    "html[data-th] #sheetProfile .profhero{background:transparent!important;background-image:none!important}",
    "#sheetProfile #profTop.md-hascover .profhero::before{content:\"\"!important;position:absolute!important;left:0!important;right:0!important;top:0!important;bottom:0!important;z-index:-1!important;",
    "background:linear-gradient(180deg,rgba(6,4,12,.06) 0%,rgba(6,4,12,.34) 34%,rgba(6,4,12,.62) 66%,rgba(6,4,12,.82) 100%)!important;pointer-events:none!important}",
    "#sheetProfile #profTop.md-hascover #profName,#sheetProfile #profTop.md-hascover #profRoleBig,#sheetProfile #profTop.md-hascover #profUser,#sheetProfile #profTop.md-hascover #profXpLabel,#sheetProfile #profTop.md-hascover #profStatusLine{color:#fff!important;text-shadow:0 1px 8px rgba(0,0,0,.65)!important}",
    "#sheetProfile #profTop.md-hascover #profVerify{color:#fff!important}",
    "#sheetProfile #mdCover2{height:112px!important;margin:8px 10px 2px!important;border-radius:14px!important;background-size:cover!important;background-position:center center!important;background-repeat:no-repeat!important;box-shadow:0 6px 18px rgba(0,0,0,.25)!important}",
    "#sheetProfile #profAvatar{margin-top:0!important;position:relative!important;z-index:4!important;border:3px solid rgba(255,255,255,.94)!important}",
    /* الثيم الفاتح عنده قواعد !important بتخلي الزرارين شفافين وبخط أسود — بنرجّعهم فوق الصورة */
    "html[data-theme=\"light\"] #sheetProfile #profCover .covbtn,html[data-theme=\"light\"] #sheetProfile #profCover .covbtn2,",
    "html[data-th] #sheetProfile #profCover .covbtn,html[data-th] #sheetProfile #profCover .covbtn2,",
    "#sheetProfile #profCover .covbtn,#sheetProfile #profCover .covbtn2{background:rgba(17,14,28,.55)!important;color:#fff!important;",
    "border:1px solid rgba(255,255,255,.55)!important;display:block!important;opacity:1!important;visibility:visible!important;text-shadow:0 1px 2px rgba(0,0,0,.5)!important}",
    "html[data-theme=\"light\"] #sheetProfile #profCover.md-hascover{background-color:#241f38!important}"
  ].join("");
  function inject() {
    if (document.getElementById("mdCoverFix")) return;
    var st = document.createElement("style");
    st.id = "mdCoverFix";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  /* الكوفر بيتحط على #profTop كـbackground — بننقله لشريط الغلاف نفسه */
  function sync() {
    try {
      var top = document.getElementById("profTop"), cov = document.getElementById("profCover");
      if (!top || !cov) return;
      var bg = top.style.backgroundImage || "";
      if (bg && bg !== "none" && bg.indexOf("url(") === 0) {
        if (cov.style.getPropertyValue("background-image") !== bg) cov.style.setProperty("background-image", bg, "important");
        top.style.setProperty("background-image", "none", "important");
        cov.classList.remove("nophoto");
        cov.classList.add("md-hascover");
        top.classList.add("md-hascover");
      }
      var tabs = document.getElementById("profTabs");
      if (tabs) {
        var tr = tabs.getBoundingClientRect(), cr = cov.getBoundingClientRect();
        var h = Math.round(tr.top - cr.top);
        if (h > 140 && h < 1200) cov.style.setProperty("height", h + "px", "important");
      }
      cover2();
    } catch (e) {}
  }
  /* صورة المحتوى (cover2): كانت بتتحط في متغير CSS --pbg2 ومش باينة — بنعرضها تحت التابات */
  function cover2() {
    try {
      var pan = document.querySelector("#sheetProfile .panel") || document.querySelector("#sheetProfile .adminsec");
      if (!pan) return;
      var v = String(getComputedStyle(pan).getPropertyValue("--pbg2") || "").trim();
      var url = v.replace(/^url\(["']?/, "").replace(/["']?\)$/, "");
      if (url === "none") url = "";
      var tabs = document.getElementById("profTabs");
      if (!tabs) return;
      var box = document.getElementById("mdCover2");
      if (!url) { if (box) box.style.setProperty("display", "none", "important"); return; }
      if (!box) {
        box = document.createElement("div");
        box.id = "mdCover2";
        tabs.parentNode.insertBefore(box, tabs.nextSibling);
      }
      box.style.setProperty("display", "block", "important");
      if (box.getAttribute("data-bg") !== url) {
        box.setAttribute("data-bg", url);
        box.style.setProperty("background-image", "url(" + url + ")", "important");
      }
    } catch (e) {}
  }
  function boot() {
    inject();
    sync();
    setInterval(sync, 350);
    try {
      var top = document.getElementById("profTop");
      if (top && window.MutationObserver) new MutationObserver(sync).observe(top, { attributes: true, attributeFilter: ["style", "class"] });
    } catch (e) {}
    document.addEventListener("click", function () { setTimeout(sync, 60); setTimeout(sync, 300); }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.__coverfix = { sync: sync };
})();
