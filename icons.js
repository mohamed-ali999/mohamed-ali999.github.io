/* icons.js v1 — أيقونات SVG موحدة (Lucide) لأزرار الواجهة بدل الإيموجي.
   الإيموجي في المحتوى (الرسايل/السمايلات) مايتلمسش خالص.
   الاستخدام: window.__icons.svg("x", 20)  أو  window.__icons.nameFor("✕") */
(function () {
  if (window.__icons) return;
  var P = {
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.6-.6-1.5-1-2.5-1-1.7 0-3 1-3 2.3 0 1.4 1.3 1.9 3 2.2 1.7.3 3 .8 3 2.2 0 1.3-1.3 2.3-3 2.3-1 0-1.9-.4-2.5-1"/><path d="M12 6.5v11"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    arrowDown: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    volume: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
    volumeX: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    lock: '<rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    crown: '<path d="M2 6l4 4 6-7 6 7 4-4v12H2Z"/>',
    star: '<polygon points="12 2 15 9 22 9.3 16.5 14 18.5 21 12 17 5.5 21 7.5 14 2 9.3 9 9"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/><path d="M12 14v4"/><path d="M8 21h8"/>',
    gamepad: '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><rect x="2" y="6" width="20" height="12" rx="6"/>',
    film: '<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18"/><path d="M17 3v18"/><path d="M2 9h20"/><path d="M2 15h20"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
    home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 21v-8h6v8"/>'
  };
  var MAP = {
    "\u2715": "x", "\u00d7": "x", "\u2a2f": "x", "x": null,
    "\u2699": "settings", "\u2699\ufe0f": "settings",
    "\ud83c\udfa4": "mic", "\ud83c\udf99": "mic", "\ud83c\udf99\ufe0f": "mic",
    "\ud83e\ude99": "coin", "\ud83d\udcb0": "coin", "\ud83d\udcb5": "coin", "\ud83d\udcb8": "coin",
    "\u2764": "heart", "\u2764\ufe0f": "heart", "\ud83e\udd0d": "heart",
    "\ud83d\udd14": "bell", "\ud83d\udd15": "bell",
    "\ud83d\udc65": "users", "\ud83d\udc64": "user",
    "\ud83c\udf81": "gift", "\ud83c\udf80": "gift",
    "\u2795": "plus", "+": "plus", "\uff0b": "plus",
    "\u2191": "arrowUp", "\u2193": "arrowDown",
    "\u25b6": "play", "\u25b6\ufe0f": "play", "\u23f8": "pause", "\u23f8\ufe0f": "pause",
    "\ud83d\udd0a": "volume", "\ud83d\udd07": "volumeX", "\ud83d\udd08": "volumeX", "\ud83d\udd09": "volumeX",
    "\ud83c\udfb5": "music", "\ud83c\udfbc": "music",
    "\ud83d\uddbc": "image", "\ud83d\uddbc\ufe0f": "image", "\ud83d\udcf7": "camera",
    "\ud83d\udd0d": "search", "\u22ef": "more", "\u2026": "more",
    "\ud83d\udd12": "lock", "\ud83d\udc51": "crown", "\u2b50": "star", "\ud83c\udfc6": "trophy",
    "\ud83c\udfae": "gamepad", "\ud83c\udfac": "film", "\ud83d\uded2": "cart",
    "\u26a1": "zap", "\ud83d\ude00": "smile", "\ud83d\udd04": "refresh", "\ud83c\udfe0": "home"
  };
  var SKIP = "#msgList, #dmList, .m, .bub, .txt, .msgtext, .emoji, .emojiPicker, #emojiList";
  function svg(name, size) {
    var p = P[name]; if (!p) return "";
    var s = size || 20;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="' + s + '" height="' + s +
      '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + p + "</svg>";
  }
  function nameFor(t) {
    var k = String(t || "").trim();
    if (!k || k.length > 3) return "";
    if (MAP.hasOwnProperty(k)) return MAP[k] || "";
    // بدون FE0F
    var k2 = k.replace(/\ufe0f/g, "");
    return MAP.hasOwnProperty(k2) ? (MAP[k2] || "") : "";
  }
  var SEL = "button, .iconbtn, .tbbtn, .tab, .panetab, .plmini, .ab-play, .ab-x, .tx, .x, .mini, [role=button], .linkbtn, .pillbtn";
  function apply(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var els = scope.querySelectorAll(SEL);
    var n = 0;
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.closest && e.closest(SKIP)) continue;
      if (e.hasAttribute("data-icon")) continue;
      if (e.querySelector("svg")) continue;
      if (e.children.length) continue;
      var name = nameFor(e.textContent);
      if (!name) continue;
      var size = 20;
      try { var r = e.getBoundingClientRect(); if (r.width >= 44 || r.height >= 44) size = 24; } catch (err) {}
      var label = e.getAttribute("aria-label") || e.getAttribute("title") || "";
      e.setAttribute("data-icon", name);
      if (label) e.setAttribute("aria-label", label);
      e.innerHTML = svg(name, size);
      n++;
    }
    return n;
  }
  // حركات ناعمة — بتحترم prefers-reduced-motion، وممنوعة على أي حاجة بتتحرك مع كل رسالة
  function style() {
    if (document.getElementById("uipolish")) return;
    var st = document.createElement("style");
    st.id = "uipolish";
    st.textContent = [
      "@media (prefers-reduced-motion: no-preference){",
      ".sheet.open{animation:mdSheetIn .2s ease both}",
      "@keyframes mdSheetIn{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:none}}",
      "#msgList.mdFade{animation:mdFadeIn .2s ease both}",
      "@keyframes mdFadeIn{from{opacity:.35}to{opacity:1}}",
      ".panetab,.tab,.iconbtn,.btn,.linkbtn,.tbbtn{transition:background-color .2s ease,color .2s ease,border-color .2s ease,box-shadow .2s ease}",
      ".sheet,.modal{transition:background-color .2s ease}",
      "}",
      "#msgList .m,#msgList .m *,#dmList .m,#dmList .m *{transition:none!important;animation:none!important}",
      "[data-icon]{display:inline-flex;align-items:center;justify-content:center;line-height:0}"
    ].join("");
    document.head.appendChild(st);
  }
  function boot() {
    style();
    apply(document);
    try {
      var mo = new MutationObserver(function (muts) {
        var need = false;
        for (var i = 0; i < muts.length; i++) { if (muts[i].addedNodes && muts[i].addedNodes.length) { need = true; break; } }
        if (need) { clearTimeout(boot._t); boot._t = setTimeout(function () { apply(document); }, 60); }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    // fade عند تغيير الغرفة
    try {
      var last = null;
      setInterval(function () {
        var r = (window.__app || {}).room;
        if (last && r && r !== last) {
          var ml = document.getElementById("msgList");
          if (ml) { ml.classList.remove("mdFade"); void ml.offsetWidth; ml.classList.add("mdFade"); }
        }
        last = r || last;
      }, 700);
    } catch (e) {}
  }
  window.__icons = { svg: svg, nameFor: nameFor, apply: apply, paths: P };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
