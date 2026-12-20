/* صورة البروفايل: أول ما تتغير في القاعدة تظهر فورًا من غير إعادة تحميل */
(function () {
  "use strict";
  var uid = "", unsub = null, last = null;
  function paint(photo) {
    var p = String(photo || "");
    var pav = document.getElementById("profAvatar");
    if (pav && p) {
      pav.textContent = "";
      pav.style.backgroundImage = 'url("' + p + '")';
      pav.style.backgroundSize = "cover";
      pav.style.backgroundPosition = "center";
    }
    var me = document.getElementById("btnMe");
    if (me && p) {
      var img = me.querySelector("img");
      if (img && img.getAttribute("src") !== p) img.setAttribute("src", p);
      var av = me.querySelector(".av");
      if (av) { av.style.backgroundImage = 'url("' + p + '")'; av.style.backgroundSize = "cover"; }
    }
  }
  function start() {
    var S = window.__app, F = window.__fn;
    if (!S || !F || !S.prof || !S.prof.uid) return;
    if (S.prof.uid === uid && unsub) return;
    uid = S.prof.uid;
    if (unsub) { try { unsub(); } catch (e) {} }
    unsub = F.onValue(F.dbRef("users/" + uid + "/photo"), function (snap) {
      var v = snap && snap.val ? snap.val() : null;
      if (v === last) return;
      last = v;
      try {
        if (S.prof) S.prof.photo = v;
        if (S.usersCache && S.usersCache[uid]) S.usersCache[uid].photo = v;
      } catch (e) {}
      if (v) paint(v);
    });
  }
  setInterval(function () { try { start(); } catch (e) {} }, 1500);
  document.addEventListener("click", function () { setTimeout(function () { try { start(); } catch (e) {} }, 400); }, true);
})();
