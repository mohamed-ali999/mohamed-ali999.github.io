/* dmfix.js v4 — عرض فقاعات الخاص من غير أي حركة
   v3 كان بيعيد حساب العرض بعد 80ms debounce + كل 1.2 ثانية، فالبانل كان
   بيرسم الفقاعة بعرضها الطبيعي وبعدين يفرض عرض بالبكسل → «تكبير ثم تصغير».
   v4: الحساب مرة واحدة لكل فقاعة، متزامن جوه الـMutationObserver (قبل الرسم)،
   مفيش أي setInterval ولا إعادة حساب لاحقة. */
(function () {
  if (window.__dmfixV4) return;
  window.__dmfixV4 = 1;
  var SEL = '#dmList .m .bub';

  function natural(t) {
    var p = document.createElement('span');
    p.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;pointer-events:none;left:-9999px;top:0';
    try { var cs = getComputedStyle(t); p.style.font = cs.font; p.style.letterSpacing = cs.letterSpacing; p.style.fontFamily = cs.fontFamily; p.style.fontSize = cs.fontSize; p.style.fontWeight = cs.fontWeight; } catch (e) {}
    p.textContent = (t.textContent || '').replace(/\s+/g, ' ').trim();
    (t.parentElement || document.body).appendChild(p);
    var w = Math.ceil(p.getBoundingClientRect().width) || 0;
    p.remove();
    return w;
  }

  function sizeOne(b) {
    if (!b || b.getAttribute('data-cfw') === '1') return;
    var list = document.getElementById('dmList');
    if (!list) return;
    var t = b.querySelector('.txt') || b;
    var nat = natural(t);
    if (!nat) return;
    var avail = Math.round((list.clientWidth || 340) * 0.88) || 300;
    var row = b.parentElement;
    var rowW = (row && row.clientWidth) ? row.clientWidth : avail;
    var want = Math.min(nat + 26, avail, rowW);
    b.setAttribute('data-cfw', '1');
    b.style.setProperty('box-sizing', 'border-box', 'important');
    b.style.setProperty('max-width', avail + 'px', 'important');
    b.style.setProperty('transition', 'none', 'important');
    b.style.setProperty('animation', 'none', 'important');
    b.style.setProperty('width', want + 'px', 'important');
    if (t !== b) {
      t.style.setProperty('word-break', 'normal', 'important');
      t.style.setProperty('overflow-wrap', 'break-word', 'important');
      t.style.setProperty('max-width', 'none', 'important');
    }
  }

  function fix() {
    var list = document.getElementById('dmList');
    if (!list) return;
    var bubs = list.querySelectorAll(SEL);
    for (var i = 0; i < bubs.length; i++) sizeOne(bubs[i]);
  }

  function watch() {
    var l = document.getElementById('dmList');
    if (!l) return false;
    if (!l.__dmobs4) {
      l.__dmobs4 = 1;
      try { new MutationObserver(function () { fix(); }).observe(l, { childList: true, subtree: true }); } catch (e) {}
    }
    fix();
    return true;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { watch(); });
  } else { watch(); }
  // إعادة قياس واحدة بعد تحميل الخطوط (الخط المتغيّر بيغيّر المقاس)
  try {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        var l = document.getElementById('dmList'); if (!l) return;
        Array.prototype.forEach.call(l.querySelectorAll(SEL), function (b) { b.removeAttribute('data-cfw'); });
        fix();
      });
    }
  } catch (e) {}
  // المحاولة الوحيدة الإضافية: لو القائمة لسه مش موجودة وقت التحميل
  if (!watch()) {
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      if (watch() || tries > 20) clearInterval(t);
    }, 250);
  }
})();
