/* الإعلان: كارت مستطيل تحت الهيدر مباشرة — صورة اللي كتبه + اسمه + نص الإعلان + بادج «إعلان» */
(function () {
  "use strict";
  var lastKey = "";
  var authorCache = {};

  function authorOf(uid) {
    if (!uid) return null;
    if (authorCache[uid]) return authorCache[uid];
    var S = window.__app || {};
    var u = (S.usersCache || {})[uid];
    if (u && (u.name || u.photo)) {
      authorCache[uid] = { name: u.name || "", photo: u.photo || "" };
      return authorCache[uid];
    }
    var F = window.__fn;
    if (F && F.dbGet) {
      try {
        F.dbGet("users/" + uid).then(function (v) {
          if (!v) return;
          authorCache[uid] = { name: v.name || "", photo: v.photo || "" };
          render(lastAnn);
        }).catch(function () {});
      } catch (e) {}
    }
    return { name: "", photo: "" };
  }

  var lastAnn = null;

  function hideModal() {
    var ov = document.getElementById("annOverlay");
    if (ov && !ov.classList.contains("hidden")) ov.classList.add("hidden");
  }

  function isLight() {
    var d = document.documentElement;
    return d.getAttribute("data-th") === "light" || d.getAttribute("data-theme") === "light";
  }
  function theme() {
    return isLight()
      ? { bg: "#ffffff", line: "#e7e1f6", txt: "#1b1630", txt2: "#5a5470", acc: "#6d28d9", shadow: "0 2px 10px rgba(109,40,217,.10)" }
      : { bg: "#171423", line: "rgba(255,255,255,.12)", txt: "#ffffff", txt2: "#cfcae0", acc: "#7c5cff", shadow: "0 2px 10px rgba(0,0,0,.35)" };
  }
  function styleBar(bar) {
    var t = theme();
    bar.style.cssText = "";
    var imp = function (k, v) { try { bar.style.setProperty(k, v, "important"); } catch (e) { bar.style[k] = v; } };
    imp("display", "block");
    imp("box-sizing", "border-box");
    imp("margin", "6px 8px 0");
    imp("padding", "9px 11px");
    imp("min-height", "66px");
    imp("max-height", "74px");
    imp("overflow", "hidden");
    imp("border-radius", "16px");
    imp("background", t.bg);
    imp("border", "1px solid " + t.line);
    imp("border-bottom", "1px solid " + t.line);
    imp("box-shadow", t.shadow);
    imp("white-space", "normal");
    imp("text-align", "start");
    imp("color", t.txt);
  }

  var SHOW_MS = 30000;
  var KEY_SEEN = "md_ann_seen", KEY_AT = "md_ann_at";
  var hideTimer = null;
  function annKey(a) {
    return [String((a && a.text) || ""), String((a && a.ts) || ""), String((a && a.by) || "")].join("|");
  }
  function store(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function killBox(bar) {
    if (!bar) return;
    var imp = function (k, v) { try { bar.style.setProperty(k, v, "important"); } catch (e) { bar.style[k] = v; } };
    imp("display", "none");
    imp("min-height", "0");
    imp("max-height", "0");
    imp("height", "0");
    imp("margin", "0");
    imp("padding", "0");
    imp("border", "0");
    imp("box-shadow", "none");
    bar.classList.add("hidden");
    bar.innerHTML = "";
  }
  function hideNow(seenKey) {
    var bar = document.getElementById("annBar");
    killBox(bar);
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    if (seenKey) store(KEY_SEEN, seenKey);
  }
  function render(ann, force) {
    var bar = document.getElementById("annBar");
    if (!bar) return;
    var text = String((ann && ann.text) || "").trim();
    if (!text) { killBox(bar); return; }
    var key = annKey(ann);
    if (!force) {
      if (read(KEY_SEEN) === key) { killBox(bar); return; }
      var at = Number(read(KEY_AT) || 0);
      if (at && String(read(KEY_AT + "_k")) === key) {
        var left = SHOW_MS - (Date.now() - at);
        if (left <= 0) { hideNow(key); return; }
      } else {
        store(KEY_AT, String(Date.now()));
        store(KEY_AT + "_k", key);
        var left0 = SHOW_MS;
      }
    } else {
      store(KEY_AT, String(Date.now()));
      store(KEY_AT + "_k", key);
    }
    lastAnn = ann;
    var by = ann && ann.by ? String(ann.by) : "";
    var au = by ? (authorOf(by) || {}) : {};
    var name = String(au.name || "إدارة الشات").trim();
    var photo = String(au.photo || "");
    styleBar(bar);
    bar.classList.remove("hidden");
    bar.innerHTML = "";

    var row = document.createElement("div");
    row.style.cssText = "display:flex;align-items:center;gap:10px;width:100%;min-width:0";

    var av = document.createElement("div");
    av.style.cssText = "flex:0 0 auto;width:36px;height:36px;border-radius:50%;overflow:hidden;" +
      "display:flex;align-items:center;justify-content:center;font:700 15px Cairo,sans-serif;" +
      "color:#fff;background:" + theme().acc + ";background-size:cover;background-position:center";
    if (photo) {
      av.style.backgroundImage = "url(" + photo + ")";
      av.textContent = "";
    } else {
      av.textContent = (name || "إ").slice(0, 1);
    }

    var main = document.createElement("div");
    main.style.cssText = "flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px";

    var top = document.createElement("div");
    top.style.cssText = "display:flex;align-items:center;gap:6px;min-width:0";

    var nm = document.createElement("span");
    nm.textContent = name;
    nm.style.cssText = "font:700 12.5px Cairo,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:62%";
    try { nm.style.setProperty("color", theme().txt, "important"); } catch (e) { nm.style.color = theme().txt; }

    var badge = document.createElement("span");
    badge.textContent = "إعلان";
    badge.style.cssText = "flex:0 0 auto;font:700 10px Cairo,sans-serif;color:#fff;background:" + theme().acc + ";" +
      "padding:2px 7px;border-radius:999px;letter-spacing:.2px";

    top.appendChild(nm);
    top.appendChild(badge);

    var tx = document.createElement("div");
    tx.id = "annText";
    tx.textContent = text;
    tx.style.cssText = "font:500 12px/1.35 Cairo,sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;white-space:normal";
    try { tx.style.setProperty("color", theme().txt2, "important"); } catch (e) { tx.style.color = theme().txt2; }

    main.appendChild(top);
    main.appendChild(tx);
    row.appendChild(av);
    row.appendChild(main);
    bar.appendChild(row);

    var x = document.getElementById("annClose");
    if (x) x.style.display = "none";
    hideModal();
    try { localStorage.removeItem("md_ann_dismiss"); } catch (e) {}

    var at2 = Number(read(KEY_AT) || Date.now());
    var remain = Math.max(500, SHOW_MS - (Date.now() - at2));
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    hideTimer = setTimeout(function () { hideNow(key); }, remain);
    bar.onclick = function (e) { e.stopPropagation(); hideNow(key); };
  }

  function watchSettings() {
    var S = window.__app, F = window.__fn;
    if (!S || !F || watchSettings.on) return;
    watchSettings.on = true;
    try {
      F.onValue(F.dbRef("settings/announcement"), function (snap) {
        var a = snap && snap.val ? snap.val() : null;
        var on = !!(a && a.enabled !== false && a.text);
        var key = on ? String(a.text) + "|" + String(a.by || "") : "";
        if (key === lastKey) { if (!key) render(null); return; }
        lastKey = key;
        render(on ? { text: a.text, by: a.by } : null);
      });
    } catch (e) { watchSettings.on = false; }
  }

  window.__annbarPreview = function (t, by) {
    var S = window.__app || {};
    render({ text: t, by: by || ((S.prof || {}).uid || "") }, true);
  };

  setInterval(function () { try { watchSettings(); hideModal(); } catch (e) {} }, 1200);
  document.addEventListener("click", function () { setTimeout(hideModal, 300); }, true);
  new MutationObserver(function () { hideModal(); }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ["class"] });
})();
