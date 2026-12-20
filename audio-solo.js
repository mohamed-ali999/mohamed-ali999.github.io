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

  var YT = { vid: "", wrap: null, mini: null };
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
    var sh = document.createElement("div");
    sh.className = "sheet full open";
    sh.id = SHEET;
    sh.innerHTML = '<div class="panel glass"><div class="phead"><h3>فيديو يوتيوب</h3>' +
      '<button class="x" id="ytvMin" aria-label="تصغير" title="تصغير" style="margin-inline-end:6px">ـ</button>' +
      '<button class="x" id="ytvClose" aria-label="إغلاق">✕</button></div></div>';
    var panel = sh.querySelector(".panel");
    panel.appendChild(YT.wrap);
    document.body.appendChild(sh);
    if (YT.mini) { try { YT.mini.remove(); } catch (e) {} YT.mini = null; }
    var mn = sh.querySelector("#ytvMin");
    if (mn) mn.onclick = function (e) { e.stopPropagation(); minimizeVideo(); };
    var x = sh.querySelector("#ytvClose");
    if (x) x.onclick = closeVideo;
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
