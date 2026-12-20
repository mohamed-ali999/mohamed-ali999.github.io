/* ===== صوت واحد بس: مشغل اليوتيوب، شريط الأغاني، مقطع ماهر، الهـدايا ===== */
(function () {
  var SHEET = "ytvSheet";
  function stopFrame(f) {
    try { f.contentWindow.postMessage(JSON.stringify({ event: "command", func: "stopVideo", args: [] }), "*"); } catch (e) {}
  }
  function barAlive() {
    var bar = document.getElementById("audioBar");
    if (!bar) return false;
    if (bar.classList.contains("hidden")) return false;
    var r = bar.getBoundingClientRect();
    return r.height > 4 && String(bar.textContent || "").trim().length > 2;
  }
  function stopSongsBar() {
    if (barAlive()) {
      var x = document.getElementById("abClose");
      if (x) { try { x.click(); } catch (e) {} }
    }
    var f = document.getElementById("ytAudioFrame");
    if (f) { stopFrame(f); try { f.remove(); } catch (e) {} }
  }
  function pauseOthers(keep) {
    var els = document.querySelectorAll("audio,video");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el === keep) continue;
      if (el.closest && el.closest("#" + SHEET)) continue;
      try { el.pause(); } catch (e) {}
    }
  }
  function solo(keep) { pauseOthers(keep); stopSongsBar(); }
  document.addEventListener("play", function (ev) { solo(ev.target); }, true);

  var YT = { vid: "", wrap: null, mini: null, fit: null };
  function holdBox() {
    var h = document.getElementById("ytvHold");
    if (!h) {
      h = document.createElement("div");
      h.id = "ytvHold";
      h.style.cssText = "position:fixed;left:0;bottom:0;width:2px;height:2px;overflow:hidden;opacity:0.01;pointer-events:none;z-index:1";
      document.body.appendChild(h);
    }
    return h;
  }
  function killVideo() {
    if (YT.fit) { try { window.removeEventListener("resize", YT.fit); } catch (e) {} YT.fit = null; }
    var w = YT.wrap;
    if (w) {
      var f = w.querySelector("iframe");
      if (f) { stopFrame(f); try { f.src = "about:blank"; } catch (e) {} }
      try { w.remove(); } catch (e) {}
    }
    YT.wrap = null; YT.vid = "";
    var m = YT.mini;
    if (m) { try { m.remove(); } catch (e) {} }
    YT.mini = null;
    var s = document.getElementById(SHEET);
    if (s) { try { s.remove(); } catch (e) {} }
  }
  function closeVideo() { killVideo(); }
  var QS = [["تلقائي", "default"], ["144p", "tiny"], ["240p", "small"], ["360p", "medium"],
    ["480p", "large"], ["720p", "hd720"], ["1080p", "hd1080"]];
  function setQuality(q) {
    var f = document.getElementById("ytvFrame");
    if (!f) return false;
    try {
      f.contentWindow.postMessage(JSON.stringify({ event: "command", func: "setPlaybackQuality", args: [q] }), "*");
      return true;
    } catch (e) { return false; }
  }
  function toggleQuality(box, btn) {
    var old = document.getElementById("ytvQMenu");
    if (old) { try { old.remove(); } catch (e) {} return; }
    var m = document.createElement("div");
    m.id = "ytvQMenu";
    m.style.cssText = "position:absolute;top:58px;left:8px;z-index:6;background:rgba(12,10,20,.95);border-radius:14px;" +
      "padding:6px;display:flex;flex-direction:column;gap:2px;min-width:96px;box-shadow:0 10px 28px rgba(0,0,0,.55);" +
      "border:1px solid rgba(255,255,255,.12)";
    QS.forEach(function (pair) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = pair[0];
      b.style.cssText = "border:0;background:transparent;color:#fff;font:600 13px Cairo,sans-serif;padding:9px 10px;" +
        "text-align:start;border-radius:9px";
      b.onclick = function (e) {
        e.stopPropagation();
        setQuality(pair[1]);
        try { m.remove(); } catch (er) {}
        var t = document.createElement("div");
        t.textContent = "الجودة: " + pair[0] + " (يوتيوب ممكن يتجاهلها)";
        t.style.cssText = "position:absolute;bottom:10px;left:10px;right:10px;z-index:7;background:rgba(0,0,0,.82);color:#fff;" +
          "font:600 12px Cairo,sans-serif;padding:8px 10px;border-radius:10px;text-align:center";
        box.appendChild(t);
        setTimeout(function () { try { t.remove(); } catch (er) {} }, 2200);
      };
      m.appendChild(b);
    });
    box.appendChild(m);
  }
  function miniBar() {
    if (YT.mini) return YT.mini;
    var b = document.createElement("button");
    b.id = "ytvMini";
    b.type = "button";
    b.title = "رجّع الفيديو";
    b.style.cssText = "position:fixed;left:12px;bottom:104px;width:54px;height:54px;border-radius:50%;border:0;" +
      "z-index:9000;background:rgba(20,18,30,.95);color:#fff;display:flex;align-items:center;justify-content:center;" +
      "box-shadow:0 8px 24px rgba(0,0,0,.5);padding:0";
    var ic = document.createElement("span");
    ic.textContent = "\u25b6";
    ic.style.cssText = "font-size:22px;line-height:1;margin-inline-start:2px";
    b.appendChild(ic);
    var x = document.createElement("span");
    x.textContent = "\u2715";
    x.style.cssText = "position:absolute;top:-3px;left:-3px;width:22px;height:22px;border-radius:50%;" +
      "background:#ef4444;color:#fff;font:700 12px/22px Cairo,sans-serif;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.4)";
    x.onclick = function (e) { e.stopPropagation(); killVideo(); };
    b.appendChild(x);
    b.onclick = function (e) { e.stopPropagation(); expandVideo(); };
    document.body.appendChild(b);
    YT.mini = b;
    return b;
  }
  function minimizeVideo() {
    var s = document.getElementById(SHEET);
    if (!YT.wrap) return;
    holdBox().appendChild(YT.wrap);   /* الفيديو بيفضل شغال بصوته، بس مش ظاهر */
    if (s) { try { s.remove(); } catch (e) {} }
    miniBar();
  }
  function expandVideo() {
    if (!YT.wrap) return;
    var old = document.getElementById(SHEET);
    if (old) { try { old.remove(); } catch (e) {} }
    if (YT.fit) { try { window.removeEventListener("resize", YT.fit); } catch (e) {} YT.fit = null; }
    var sh = document.createElement("div");
    sh.id = SHEET;
    sh.style.cssText = "position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.80)";
    var box = document.createElement("div");
    box.id = "ytvBox";
    box.style.cssText = "position:relative;width:100%;background:#000;overflow:hidden";
    sh.appendChild(box);
    YT.wrap.style.cssText = "position:absolute;inset:0;width:100%;height:100%;background:#000;border-radius:0";
    box.appendChild(YT.wrap);
    var bar = document.createElement("div");
    bar.style.cssText = "position:absolute;top:8px;left:8px;display:flex;flex-direction:row;direction:ltr;gap:8px;z-index:5";
    function mkBtn(txt, title, fn) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = txt; b.title = title; b.setAttribute("aria-label", title);
      b.style.cssText = "width:42px;height:42px;border-radius:50%;border:0;background:rgba(0,0,0,.62);color:#fff;" +
        "font:700 17px/1 Cairo,sans-serif;display:flex;align-items:center;justify-content:center;" +
        "box-shadow:0 2px 10px rgba(0,0,0,.45);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)";
      b.onclick = function (e) { e.stopPropagation(); fn(); };
      return b;
    }
    bar.appendChild(mkBtn("\u2715", "إغلاق", closeVideo));
    bar.appendChild(mkBtn("\u0640", "تصغير", minimizeVideo));
    var qBtn = mkBtn("HD", "الجودة", function () { toggleQuality(box, qBtn); });
    qBtn.style.fontSize = "13px";
    bar.appendChild(qBtn);
    box.appendChild(bar);
    document.body.appendChild(sh);
    if (YT.mini) { try { YT.mini.remove(); } catch (e) {} YT.mini = null; }
    function fit() {
      var w = box.clientWidth || window.innerWidth || 360;
      box.style.height = Math.round(w * 9 / 16) + "px";
    }
    YT.fit = fit;
    fit();
    window.addEventListener("resize", fit);
    setTimeout(fit, 120);
    sh.addEventListener("click", function (e) { if (e.target === sh) closeVideo(); });
  }
  function openVideo(vid) {
    killVideo();
    solo(null);
    YT.vid = vid;
    var wrap = document.createElement("div");
    wrap.style.cssText = "position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:14px;overflow:hidden";
    var f = document.createElement("iframe");
    f.id = "ytvFrame";
    f.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0";
    f.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
    f.setAttribute("allowfullscreen", "1");
    f.setAttribute("playsinline", "1");
    f.src = "https://www.youtube.com/embed/" + vid + "?autoplay=1&playsinline=1&rel=0&modestbranding=1&enablejsapi=1";
    wrap.appendChild(f);
    YT.wrap = wrap;
    expandVideo();
  }
  document.addEventListener("click", function (ev) {
    var card = ev.target && ev.target.closest ? ev.target.closest(".ytnone") : null;
    if (!card) return;
    var wrap = card.closest(".m") || card.parentElement;
    var a = wrap ? wrap.querySelector('a[href*="watch?v="]') : null;
    var m = a ? String(a.href).match(/[?&]v=([A-Za-z0-9_-]{11})/) : null;
    if (!m) return;
    ev.preventDefault();
    ev.stopPropagation();
    openVideo(m[1]);
  }, true);

  /* أي شيت في الموقع بيفتح فوق الفيديو؟ نصغّر الفيديو (والصوت بيكمل) عشان الشيت يبان ويتلمس */
  function otherSheetOpen() {
    var list = document.querySelectorAll(".sheet.open");
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === SHEET) continue;
      var r = list[i].getBoundingClientRect();
      if (r.width > 10 && r.height > 10) return true;
    }
    return false;
  }
  var sheetWatcher = 0;
  function watchSheets() {
    if (sheetWatcher) return;
    sheetWatcher = setInterval(function () {
      try {
        if (!document.getElementById(SHEET)) return;
        if (!YT.wrap) return;
        if (otherSheetOpen()) minimizeVideo();
      } catch (e) {}
    }, 400);
  }
  watchSheets();

  setInterval(function () {
    if (!document.getElementById(SHEET)) return;
    if (barAlive()) stopSongsBar();
    var f = document.getElementById("ytAudioFrame");
    if (f) stopFrame(f);
  }, 800);
})();
