/* شيل فيتشر «الحالة/الستوري» بالكامل من الواجهة */
(function () {
  "use strict";
  var SEL = ["#storyTray", "#storyViewer", "#storyStage", "#storyHead", "#storyBars",
    "#storyX", "#storyViews", "#storyDel", "#storyTapNext", "#storyTapPrev", "#storyAdd",
    "#storySheet", ".storyitem", ".storyring", ".storyname", ".storyplus",
    "#profStatusLine", "#profStatus", "#storyNow"];
  var LIST = SEL.join(",");
  function inject() {
    if (document.getElementById("nostoryCss")) return;
    var st = document.createElement("style");
    st.id = "nostoryCss";
    st.textContent = LIST + "{display:none!important;visibility:hidden!important;pointer-events:none!important;" +
      "width:0!important;height:0!important;min-width:0!important;min-height:0!important;overflow:hidden!important;margin:0!important;padding:0!important}";
    (document.head || document.documentElement).appendChild(st);
  }
  function sweep() {
    inject();
    try {
      var st = document.getElementById("peStatus");
      if (st) {
        st.style.setProperty("display", "none", "important");
        var lab = st.previousElementSibling;
        if (lab && /الحالة/.test(lab.textContent || "")) lab.style.setProperty("display", "none", "important");
      }
    } catch (e) {}
    try {
      var nodes = document.querySelectorAll(LIST);
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (n.getAttribute("data-nostory") === "1") continue;
        n.setAttribute("data-nostory", "1");
        n.style.setProperty("display", "none", "important");
      }
    } catch (e) {}
  }
  try {
    new MutationObserver(sweep).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest(LIST) : null;
    if (t) { e.stopPropagation(); e.preventDefault(); }
  }, true);
  setInterval(sweep, 1200);
  sweep();
})();
