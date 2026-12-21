/* ===== مؤشر الكلام على المايك: حلقة نور + اسم متلوّن + مستوى صوت لكل الأعضاء ===== */
(function () {
  "use strict";
  if (window.__micwave) return;
  window.__micwave = 1;
  var F = function () { return window.__fn || {}; };
  var S = function () { return window.__app || {}; };
  var MY = { seat: null, room: null, stream: null, ctx: null, an: null, buf: null, last: 0 };

  var CSS = [
    "#micSeats .seat.talk{box-shadow:0 0 0 3px rgba(139,92,246,.9),0 0 22px rgba(139,92,246,.75)!important;",
    "border-color:rgba(167,139,250,.95)!important;transform:translateY(-1px)!important}",
    "#micSeats .seat.talk .nm,#micSeats .seat.talk .name{color:#e9d5ff!important;text-shadow:0 0 10px rgba(167,139,250,.9)!important}",
    "#micSeats .seat.talk .mic-ico svg{stroke:#c4b5fd!important;filter:drop-shadow(0 0 6px rgba(167,139,250,.9))!important}",
    "#micSeats .seat.talk::after{content:\"\"!important;position:absolute!important;left:50%!important;bottom:4px!important;transform:translateX(-50%)!important;",
    "width:60%!important;height:3px!important;border-radius:99px!important;background:linear-gradient(90deg,#8b5cf6,#c4b5fd)!important;",
    "opacity:calc(.25 + var(--lvl,0) * .75)!important;box-shadow:0 0 8px rgba(167,139,250,.8)!important}",
    "#micSeats .seat{position:relative!important}"
  ].join("");

  function inject() {
    if (document.getElementById("mdMicWave")) return;
    var st = document.createElement("style");
    st.id = "mdMicWave";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function seats() {
    var w = document.getElementById("micSeats");
    return w ? [].slice.call(w.children) : [];
  }
  function mics() {
    var a = S(), r = a.room;
    return (a.mics && a.mics[r]) || {};
  }
  function myUid() { var p = (S().prof) || {}; return String(p.uid || ""); }

  /* صوتي أنا: أقيس مستواي وأبلّغ عنه لغرفة المايك */
  function startMine() {
    var a = S(), room = a.room, uid = myUid(), m = mics();
    if (!room || !uid) return;
    var seat = null;
    for (var k in m) if (m[k] && String(m[k].uid) === uid) { seat = k; break; }
    if (!seat) { MY.seat = null; return; }
    if (MY.seat === seat && MY.stream) return;
    MY.seat = seat; MY.room = room;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })
      .then(function (st) {
        MY.stream = st;
        try {
          MY.ctx = new (window.AudioContext || window.webkitAudioContext)();
          var src = MY.ctx.createMediaStreamSource(st);
          MY.an = MY.ctx.createAnalyser();
          MY.an.fftSize = 512;
          MY.buf = new Uint8Array(MY.an.fftSize);
          src.connect(MY.an);
        } catch (e) {}
      }, function () {});
  }
  function level() {
    if (!MY.an || !MY.buf) return 0;
    MY.an.getByteTimeDomainData(MY.buf);
    var sum = 0;
    for (var i = 0; i < MY.buf.length; i++) { var v = (MY.buf[i] - 128) / 128; sum += v * v; }
    var rms = Math.sqrt(sum / MY.buf.length);
    return Math.min(1, rms * 3.2);
  }
  function reportMine() {
    if (!MY.seat || !MY.room) return;
    var lv = level();
    var now = Date.now();
    if (lv > 0.12 && now - MY.last > 650) {
      MY.last = now;
      var f = F(), p = "mics/" + MY.room + "/" + MY.seat;
      try { f.dbUpdate ? f.dbUpdate(p, { t: f.nowTs ? f.nowTs() : now, lv: Math.round(lv * 100) }) : null; } catch (e) {}
    }
  }

  function paint() {
    var m = mics(), now = Date.now(), list = seats();
    for (var i = 0; i < list.length; i++) {
      var el = list[i], idx = String(i + 1), rec = m[idx];
      var talking = !!(rec && rec.t && (now - Number(rec.t) < 2500) && rec.uid !== "bot_voice");
      if (el.classList.contains("talk") !== talking) el.classList.toggle("talk", talking);
      if (talking) {
        var lv = Math.max(0.05, Math.min(1, (Number(rec.lv) || 0) / 100));
        el.style.setProperty("--lvl", lv.toFixed(2));
      }
    }
  }

  function boot() {
    inject();
    setInterval(function () { try { startMine(); reportMine(); paint(); } catch (e) {} }, 800);
    document.addEventListener("click", function () { setTimeout(function () { try { startMine(); paint(); } catch (e) {} }, 300); }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.__micwaveTest = function (seat, lv) {
    var f = F(), a = S();
    try { f.dbUpdate("mics/" + a.room + "/" + seat, { t: f.nowTs(), lv: lv || 60 }); } catch (e) {}
  };
})();
