/* dmfix.js v1 — فقاعات الخاص: عرض على قد النص، لف طبيعي، ومن غير أي حركة/انزياح
   المشكلة: رسّام قائمة الخاص بيحط ستايل inline بـ !important على .bub
   (width:fit-content + max-width:88%) والنتيجة إن الفقاعة بتتزنق في ~150px
   والنص بيتقطع 3 سطور، وكل ما القائمة تترسم تاني الفقاعة تتحرك.
   الحل: نقيس عرض النص الحقيقي ونحط عرض ثابت بالبكسل + نلغي الأنيميشن،
   وبنعيد التطبيق مع كل رسم جديد عن طريق MutationObserver. */
(function () {
  if (window.__dmfix) return;
  var SEL = '#dmList .bub, #sheetDM .bub';
  var busy = false;

  function natural(t) {
    var p = document.createElement('span');
    p.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:inherit;letter-spacing:inherit;pointer-events:none';
    p.textContent = (t.textContent || '').replace(/\s+/g, ' ').trim();
    var host = t.parentElement || document.body;
    host.appendChild(p);
    var w = Math.ceil(p.getBoundingClientRect().width) || 0;
    p.remove();
    return w;
  }

  function fix() {
    if (busy) return;
    var list = document.getElementById('dmList');
    if (!list) return;
    var avail = Math.round((list.clientWidth || 340) * 0.88) || 300;
    var bubs = document.querySelectorAll(SEL);
    if (!bubs.length) return;
    busy = true;
    try {
      for (var i = 0; i < bubs.length; i++) {
        var b = bubs[i];
        var t = b.querySelector('.txt') || b;
        var nat = natural(t);
        if (!nat) continue;
        var rowW = (b.parentElement && b.parentElement.clientWidth) ? b.parentElement.clientWidth : avail;
        var want = Math.min(nat + 26, avail, rowW);
        b.style.setProperty('box-sizing', 'border-box', 'important');
        b.style.setProperty('max-width', avail + 'px', 'important');
        b.style.setProperty('transition', 'none', 'important');
        b.style.setProperty('animation', 'none', 'important');
        if (Math.abs(b.getBoundingClientRect().width - want) > 1) {
          b.style.setProperty('width', want + 'px', 'important');
        }
        if (t !== b) {
          t.style.setProperty('word-break', 'normal', 'important');
          t.style.setProperty('overflow-wrap', 'break-word', 'important');
          t.style.setProperty('max-width', 'none', 'important');
          t.style.setProperty('transition', 'none', 'important');
        }
        var m = b.parentElement;
        if (m && m.className && String(m.className).indexOf('m') === 0) {
          m.style.setProperty('animation', 'none', 'important');
          m.style.setProperty('transition', 'none', 'important');
        }
      }
    } finally { busy = false; }
  }

  var tm = 0;
  function sched() { clearTimeout(tm); tm = setTimeout(fix, 80); }

  function watch() {
    var l = document.getElementById('dmList');
    if (!l) { setTimeout(watch, 600); return; }
    if (l.__dmobs) return;
    l.__dmobs = 1;
    try { new MutationObserver(sched).observe(l, { childList: true, subtree: true }); } catch (e) {}
    fix();
  }

  function boot() {
    watch();
    setInterval(function () { watch(); fix(); }, 1200);
  }

  window.__dmfix = { fix: fix, natural: natural };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
