/* profile.js v1 — يطبّق تصميم البروفايل الجديد على #sheetProfile:
   full-bleed للغلاف، طبقة تظليل لما الصورة فاتحة، نقل زراير الهيدر فوق الصورة، أيقونات SVG.
   مش بيلمس منطق الصفحة ولا بياناتها — الشكل بس. مفيش أي عنصر عائم. */
(function () {
  if (window.__profile) return;
  var S = "#sheetProfile";

  function el(id) { return document.getElementById(id); }

  /* متوسط سطوع الصورة: بيرجّع 0..1 (null لو مش قادر) */
  function luminance(img) {
    try {
      if (!img || !img.complete || !img.naturalWidth) return null;
      var c = document.createElement("canvas"), n = 24;
      c.width = n; c.height = n;
      var x = c.getContext("2d");
      x.drawImage(img, 0, 0, n, n);
      var d = x.getImageData(0, 0, n, n).data, sum = 0;
      for (var i = 0; i < d.length; i += 4) sum += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
      return sum / (d.length / 4);
    } catch (e) { return null; }
  }

  function moveActions(top) {
    if (!top || top.querySelector(".pfx-acts")) return;
    var acts = document.createElement("div");
    acts.className = "pfx-acts";
    ["profEditBtn", "profSettingsBtn", "profShareBtn"].forEach(function (id) {
      var b = el(id);
      if (b) acts.appendChild(b);
    });
    top.appendChild(acts);
  }

  function scrim(top) {
    if (!top) return;
    if (!top.querySelector(".pfx-scrim")) {
      var d = document.createElement("div");
      d.className = "pfx-scrim";
      top.insertBefore(d, top.firstChild);
    }
    var cover = el("profCover");
    var has = !!(cover && cover.getAttribute("src") && cover.naturalWidth > 0);
    top.classList.toggle("pfx-nocover", !has);
    var lum = has ? luminance(cover) : null;
    top.classList.toggle("pfx-on-light", lum !== null && lum > 0.62);
  }

  function idBlock(top) {
    if (!top || top.querySelector(".pfx-id")) return;
    var box = document.createElement("div");
    box.className = "pfx-id";
    ["profName", "profUser", "profRoleBig", "profStatusLine"].forEach(function (id) {
      var e = el(id);
      if (e && !box.contains(e)) box.appendChild(e);
    });
    top.appendChild(box);
  }

  function icons() {
    try { if (window.__icons) window.__icons.apply(document.getElementById("sheetProfile")); } catch (e) {}
  }

  function apply() {
    var sheet = el("sheetProfile");
    if (!sheet || !sheet.classList.contains("open")) return;
    sheet.classList.add("pfx");
    var top = el("profTop");
    if (!top) return;
    moveActions(top);
    idBlock(top);
    scrim(top);
    icons();
    var cover = el("profCover");
    if (cover && !cover.__pfx) {
      cover.__pfx = 1;
      cover.addEventListener("load", function () { scrim(top); });
    }
  }

  function boot() {
    apply();
    var obs = null;
    function attach() {
      var sheet = document.getElementById("sheetProfile");
      if (!sheet) { setTimeout(attach, 800); return; }
      if (obs) return;
      try {
        obs = new MutationObserver(function (muts) {
          for (var i = 0; i < muts.length; i++) {
            var m = muts[i];
            if (m.type === "attributes" && m.target && m.target.id === "profCover") { apply(); return; }
            if (m.type === "attributes" && m.target === sheet && sheet.classList.contains("open")) { apply(); return; }
            if (m.addedNodes && m.addedNodes.length) { if (sheet.classList.contains("open")) apply(); return; }
          }
        });
        obs.observe(sheet, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "src"] });
      } catch (e) {}
      apply();
    }
    attach();
  }
  window.__profile = { apply: apply, luminance: luminance };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
