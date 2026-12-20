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

  function closeVideo() {
    var s = document.getElementById(SHEET);
    if (!s) return;
    var f = s.querySelector("iframe");
    if (f) { try { f.src = "about:blank"; } catch (e) {} }
    s.remove();
  }
  function openVideo(vid) {
    closeVideo();
    solo(null);
    var sh = document.createElement("div");
    sh.className = "sheet full open";
    sh.id = SHEET;
    sh.innerHTML = '<div class="panel glass"><div class="phead"><h3>فيديو يوتيوب</h3>' +
      '<button class="x" id="ytvClose" aria-label="إغلاق">✕</button></div>' +
      '<div style="position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:14px;overflow:hidden">' +
      '<iframe id="ytvFrame" style="position:absolute;inset:0;width:100%;height:100%;border:0" ' +
      'src="https://www.youtube.com/embed/' + vid + '?autoplay=1&playsinline=1&rel=0" ' +
      'allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div></div>';
    document.body.appendChild(sh);
    var x = sh.querySelector("#ytvClose");
    if (x) x.onclick = closeVideo;
    sh.addEventListener("click", function (e) { if (e.target === sh) closeVideo(); });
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

  /* the gaza line: white on a dark bar, dark on a light bar */
  function effBg(el) {
    while (el) {
      var c = getComputedStyle(el).backgroundColor || "";
      var m = c.match(/[\d.]+/g);
      if (m && m.length >= 3) {
        var a = m.length > 3 ? Number(m[3]) : 1;
        if (a > 0.05) return [Number(m[0]), Number(m[1]), Number(m[2])];
      }
      el = el.parentElement;
    }
    return [255, 255, 255];
  }
  function paintGaza() {
    var g = document.getElementById("gazaLine");
    if (!g) return;
    var nav = document.getElementById("bottomNav") || g.parentElement;
    var c = effBg(nav);
    var lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];
    try { g.style.setProperty("color", lum < 140 ? "#ffffff" : "#4a4360", "important"); } catch (e) {}
  }
  setInterval(paintGaza, 1500);
  setTimeout(paintGaza, 400);

  setInterval(function () {
    if (!document.getElementById(SHEET)) return;
    if (barAlive()) stopSongsBar();
    var f = document.getElementById("ytAudioFrame");
    if (f) stopFrame(f);
  }, 800);
})();
