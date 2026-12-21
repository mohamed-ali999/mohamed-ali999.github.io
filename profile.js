/* profile.js v3 — تصميم البروفايل الجديد. مفيش MutationObserver ومفيش لوب:
   بيتطبّق مرة واحدة كل ما الشيت يتفتح (مراقبة فتح/غلق بسيطة كل 800ms). */
(function () {
  if (window.__profile) return;
  var wasOpen = false;

  function el(id) { return document.getElementById(id); }

  function luminance(img) {
    try {
      if (!img || !img.complete || !img.naturalWidth) return null;
      var c = document.createElement("canvas"), n = 20;
      c.width = n; c.height = n;
      var x = c.getContext("2d");
      x.drawImage(img, 0, 0, n, n);
      var d = x.getImageData(0, 0, n, n).data, sum = 0;
      for (var i = 0; i < d.length; i += 4) sum += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
      return sum / (d.length / 4);
    } catch (e) { return null; }
  }


  /* بنفرض الستايل inline بـ!important — الكور بيحط !important على نفس العناصر فمفيش طريقة تانية تضمن الشكل */
  function harden(sheet) {
    try {
      var pn = sheet.querySelector(".panel");
      if (pn) { pn.style.setProperty("max-width", "100%", "important"); pn.style.setProperty("width", "100%", "important"); pn.style.setProperty("margin", "0", "important"); pn.style.setProperty("border-radius", "0", "important"); pn.style.setProperty("background", "var(--pfx-bg)", "important"); pn.style.setProperty("padding", "0 0 28px", "important"); }
      var h = sheet.querySelector(".phead");
      if (h) h.style.setProperty("display", "none", "important");
      var tb = document.getElementById("profTabs");
      if (tb) {
        tb.style.setProperty("background", "transparent", "important");
        tb.style.setProperty("border", "0", "important");
        tb.style.setProperty("border-bottom", "1px solid var(--pfx-line)", "important");
        tb.style.setProperty("margin", "10px 0 0", "important");
        tb.style.setProperty("padding", "0 10px", "important");
        for (var i = 0; i < tb.children.length; i++) {
          var c = tb.children[i], on = c.classList.contains("on");
          c.style.setProperty("background", "transparent", "important");
          c.style.setProperty("background-color", "transparent", "important");
          c.style.setProperty("background-image", "none", "important");
          c.style.setProperty("border", "0", "important");
          c.style.setProperty("border-radius", "0", "important");
          c.style.setProperty("border-bottom", on ? "2px solid var(--pfx-acc)" : "2px solid transparent", "important");
          c.style.setProperty("box-shadow", "none", "important");
          c.style.setProperty("color", on ? "var(--pfx-acc)" : "var(--pfx-muted)", "important");
          c.style.setProperty("-webkit-text-fill-color", on ? "var(--pfx-acc)" : "var(--pfx-muted)", "important");
          c.style.setProperty("padding", "12px 10px", "important");
          c.style.setProperty("font-weight", "700", "important");
        }
      }
      var kvs = sheet.querySelectorAll(".kv");
      for (var j = 0; j < kvs.length; j++) {
        var k = kvs[j];
        k.style.setProperty("background", "var(--pfx-card)", "important");
        k.style.setProperty("border", "1px solid var(--pfx-line)", "important");
        k.style.setProperty("border-radius", "var(--pfx-r)", "important");
        k.style.setProperty("margin", "10px 14px", "important");
        k.style.setProperty("padding", "13px 15px", "important");
        k.style.setProperty("box-shadow", "0 1px 2px rgba(23,20,35,.04)", "important");
      }
    } catch (e) {}
  }
  function apply() {
    var sheet = el("sheetProfile");
    if (!sheet) return;
    var top = el("profTop");
    if (!top) return;
    sheet.classList.add("pfx");
    if (!top.querySelector(".pfx-acts")) {
      var acts = document.createElement("div");
      acts.className = "pfx-acts";
      ["profEditBtn", "profSettingsBtn", "profShareBtn"].forEach(function (id) {
        var b = el(id);
        if (b) acts.appendChild(b);
      });
      if (acts.children.length) top.appendChild(acts);
    }
    if (!top.querySelector(".pfx-id")) {
      var box = document.createElement("div");
      box.className = "pfx-id";
      ["profName", "profUser", "profRoleBig", "profStatusLine"].forEach(function (id) {
        var e = el(id);
        if (e) box.appendChild(e);
      });
      if (box.children.length) top.appendChild(box);
    }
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
    /* الكور بيحط inline styles بـ!important على التابات وصفوف المعلومات — بنشيلها عشان الستايل الجديد يشتغل */
    try {
      var tb = document.getElementById("profTabs");
      if (tb) {
        if (tb.getAttribute("style")) tb.removeAttribute("style");
        for (var i = 0; i < tb.children.length; i++) {
          var c = tb.children[i];
          if (c.getAttribute("style")) c.removeAttribute("style");
        }
      }
      var kvs = sheet.querySelectorAll(".kv");
      for (var j = 0; j < kvs.length; j++) { if (kvs[j].getAttribute("style")) kvs[j].removeAttribute("style"); }
      var pn = sheet.querySelector(".panel");
      if (pn) pn.classList.add("pfx-panel");
    } catch (e) {}
    harden(sheet);
    try { if (window.__icons) window.__icons.apply(sheet); } catch (e) {}
  }

  function watch() {
    var sheet = el("sheetProfile");
    if (!sheet) return;
    var open = sheet.classList.contains("open");
    if (open && !wasOpen) { setTimeout(apply, 120); setTimeout(function () { var sh = el("sheetProfile"); if (sh && sh.classList.contains("open")) harden(sh); }, 700); }
    wasOpen = open;
  }

  window.__profile = { apply: apply, luminance: luminance };
  setInterval(watch, 800);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();
})();
