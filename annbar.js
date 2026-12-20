/* الإعلان: شريط رفيع تحت الهيدر مباشرة، من غير مودال ولا زرار «تمام» */
(function () {
  "use strict";
  var last = "";
  function styleBar(bar) {
    bar.style.cssText = [
      "display:flex", "align-items:center", "justify-content:center",
      "gap:6px", "height:26px", "max-height:26px", "padding:0 10px",
      "margin:0", "font:600 11.5px Cairo,sans-serif", "line-height:26px",
      "text-align:center", "overflow:hidden", "white-space:nowrap",
      "text-overflow:ellipsis", "border-radius:0"
    ].join(";");
  }
  function hideModal() {
    var ov = document.getElementById("annOverlay");
    if (ov && !ov.classList.contains("hidden")) ov.classList.add("hidden");
  }
  function show(text) {
    var bar = document.getElementById("annBar"), tx = document.getElementById("annText");
    if (!bar || !tx) return;
    var t = String(text || "").trim();
    if (!t) { bar.classList.add("hidden"); return; }
    tx.textContent = t;
    var x = document.getElementById("annClose");
    if (x) x.style.display = "none";
    styleBar(bar);
    bar.classList.remove("hidden");
    hideModal();
    try { localStorage.removeItem("md_ann_dismiss"); } catch (e) {}
  }
  function watchSettings() {
    var S = window.__app, F = window.__fn;
    if (!S || !F || watchSettings.on) return;
    watchSettings.on = true;
    try {
      F.onValue(F.dbRef("settings/announcement"), function (snap) {
        var a = snap && snap.val ? snap.val() : null;
        var t = a && a.enabled && a.text ? String(a.text) : "";
        if (t === last) { if (!t) show(""); return; }
        last = t;
        show(t);
      });
    } catch (e) { watchSettings.on = false; }
  }
  window.__annbarPreview = function (t) { show(t); };
  setInterval(function () { try { watchSettings(); hideModal(); } catch (e) {} }, 1200);
  document.addEventListener("click", function () { setTimeout(hideModal, 300); }, true);
  new MutationObserver(function () { hideModal(); }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ["class"] });
})();
