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
  function miniBar() {
    if (YT.mini) return YT.mini;
    var bar = document.createElement("div");
    bar.id = "ytvMini";
    bar.style.cssText = "position:fixed;left:8px;right:8px;bottom:96px;z-index:9000;display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:14px;background:rgba(20,18,30,.94);color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.45);font:600 13px Cairo,sans-serif";
    var t = document.createElement("div");
    t.textContent = "▶ فيديو يوتيوب شغال";
    t.style.cssText = "flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap";
    var up = document.createElement("button");
    up.type = "button"; up.textContent = "⤢"; up.title = "توسيع";
    up.style.cssText = "flex:0 0 auto;width:32px;height:32px;border-radius:10px;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:15px";
    up.onclick = function (e) { e.stopPropagation(); expandVideo(); };
    var x = document.createElement("button");
    x.type = "button"; x.textContent = "✕"; x.title = "إغلاق";
    x.style.cssText = "flex:0 0 auto;width:32px;height:32px;border-radius:10px;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:14px";
    x.onclick = function (e) { e.stopPropagation(); killVideo(); };
    bar.appendChild(t); bar.appendChild(up); bar.appendChild(x);
    document.body.appendChild(bar);
    YT.mini = bar;
    return bar;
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
    bar.style.cssText = "position:absolute;top:8px;left:8px;display:flex;flex-direction:row;direction:ltr;gap:8px;z-index:4";
    function mkBtn(txt, title, fn) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = txt; b.title = title; b.setAttribute("aria-label", title);
      b.style.cssText = "width:34px;height:34px;border-radius:50%;border:0;background:rgba(0,0,0,.62);color:#fff;" +
        "font:700 15px/1 Cairo,sans-serif;display:flex;align-items:center;justify-content:center;" +
        "box-shadow:0 2px 10px rgba(0,0,0,.45);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)";
      b.onclick = function (e) { e.stopPropagation(); fn(); };
      return b;
    }
    bar.appendChild(mkBtn("\u2715", "إغلاق", closeVideo));
    bar.appendChild(mkBtn("\u0640", "تصغير", minimizeVideo));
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
    f.src = "https://www.youtube.com/embed/" + vid + "?autoplay=1&playsinline=1&rel=0&modestbranding=1";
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

  setInterval(function () {
    if (!document.getElementById(SHEET)) return;
    if (barAlive()) stopSongsBar();
    var f = document.getElementById("ytAudioFrame");
    if (f) stopFrame(f);
  }, 800);
})();
