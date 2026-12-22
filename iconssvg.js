/* iconssvg.js v8 — إيموجي زراير الواجهة → أيقونات SVG موحّدة.
   مفيش حذف عناصر ومفيش observers. استبدال محتوى الزرار الداخلي بس،
   أو أيقونة CSS للـ✕ (اللي بتتكرر في كل الشيتات). اللون بيورث لون النص. */
(function () {
  var S = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  var P = {
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    dots: '<circle cx="12" cy="5" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.6" fill="currentColor" stroke="none"/>',
    minus: '<path d="M5 12h14"/>',
    smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.5c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2"/><circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/>',
    ban: '<circle cx="12" cy="12" r="8.5"/><path d="M6.5 6.5l11 11"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v2.2M12 18.3v2.2M4.6 12H6.8M17.2 12h2.2M6.8 6.8l1.6 1.6M15.6 15.6l1.6 1.6M17.2 6.8l-1.6 1.6M8.4 15.6l-1.6 1.6"/>',
    up: '<path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/>',
    expand: '<path d="M9 4H4v5M15 20h5v-5M20 9V4h-5M4 15v5h5"/>',
    mute: '<path d="M4 9.5h3l4-3.2v11.4l-4-3.2H4z"/><path d="M15 9.5l4 5M19 9.5l-4 5"/>',
    pause: '<path d="M9 5.5v13M15 5.5v13"/>',
    back: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    logout: '<path d="M14 4.5H6.5A1.5 1.5 0 0 0 5 6v12a1.5 1.5 0 0 0 1.5 1.5H14"/><path d="M17 8.5l3.5 3.5-3.5 3.5M20.5 12H9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    music: '<circle cx="8" cy="17" r="2.6"/><circle cx="17.5" cy="15" r="2.6"/><path d="M10.6 17V7.2l9.5-2v9.8"/>',
    wheel: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18"/>',
    support: '<path d="M20 12.5c0 3.6-3.6 6.5-8 6.5-1 0-2-.1-2.9-.4L5 20l.9-3.3A6.3 6.3 0 0 1 4 12.5C4 8.9 7.6 6 12 6s8 2.9 8 6.5z"/>',
    gamepad: '<rect x="3" y="7.5" width="18" height="10" rx="4"/><path d="M7.5 11v3M6 12.5h3M15.5 12h.01M17.5 14h.01"/>',
    vip: '<path d="M12 3.8l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4L4.2 9.5l5.4-.8z"/>',
    ai: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3.5V7M8.5 12.5h.01M15.5 12.5h.01M9.5 16h5"/>'
  };
  function svg(name) {
    return '<svg class="cficon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" ' + S + '>' + (P[name] || '') + '</svg>';
  }
  var MAP = { '✕': 'x', '⋮': 'dots', '−': 'minus', '☺': 'smile', '⊘': 'ban', '⚙': 'gear', '⚙️': 'gear',
    '↑': 'up', '⤢': 'expand', '🔇': 'mute', '⏸': 'pause', '→': 'back', '⎋': 'logout', '➕': 'plus',
    '🎵': 'music', '🎡': 'wheel', '💬': 'support', '🎮': 'gamepad', '🦅': 'vip', '🤖': 'ai' };
  var CSS = '.cficon{width:18px!important;height:18px!important;min-width:18px!important;vertical-align:-3px;flex:0 0 auto;display:inline-block}' +
    '.x .cficon{width:16px!important;height:16px!important;min-width:16px!important;vertical-align:0}' +
    'button .cficon, a .cficon, .btn .cficon{margin-inline-end:4px}';

  function style() {
    var s = document.getElementById('__cfIconCss');
    if (!s) { s = document.createElement('style'); s.id = '__cfIconCss'; s.textContent = CSS; document.head.appendChild(s); }
  }
  var SKIP = {};
  function fix(el) {
    if (!el) return;
    if (el.querySelector('svg.cficon')) { el.dataset.cficon = '1'; return; }
    if (el.dataset.cficon === '1') { el.dataset.cficon = 'unstable'; return; }
    if (el.id && SKIP[el.id]) return;
    var t = (el.textContent || '').trim();
    if (!t) return;
    var chars = Array.from(t);
    var first = chars[0];
    var name = MAP[first] || MAP[first + '\uFE0F'];
    if (!name) return;
    if (el.querySelector('svg.cficon')) { el.dataset.cficon = '1'; return; }
    var rest = chars.slice(1).join('').replace(/\uFE0F/g, '').trim();
    /* لو العنصر فيه أبناء (عنوان + وصف مثلًا) بنستبدل الإيموجي بس جوه أول عقدة نصية،
       عشان ما نلزقش العنوان بالوصف في سطر واحد */
    if (el.children.length) {
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      var node, done = false;
      while (!done && (node = walker.nextNode())) {
        var raw = node.nodeValue || '';
        var cs = Array.from(raw.trim());
        if (!cs.length) continue;
        if (!(MAP[cs[0]] || MAP[cs[0] + '\uFE0F'])) continue;
        var holder = document.createElement('span');
        holder.className = 'cficon-wrap';
        holder.innerHTML = svg(name) + (cs.slice(1).join('').replace(/\uFE0F/g, '').trim() || '');
        node.parentNode.replaceChild(holder, node);
        done = true;
      }
      el.dataset.cficon = '1';
      return;
    }
    el.innerHTML = svg(name) + (rest ? '<span class="cflabel">' + rest.replace(/[<>&]/g, function (c) { return ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c]; }) + '</span>' : '');
    el.dataset.cficon = '1';
    if (el.id) setTimeout(function () {
      var cur = document.getElementById(el.id);
      if (cur && !cur.querySelector('svg.cficon')) SKIP[el.id] = 1;
    }, 900);
  }
  function pass() {
    style();
    var els = document.querySelectorAll('button, a, .btn, .chip, .li-t, .room, .dm-hbtn, .tab, .rico');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.dataset && e.dataset.cficon === 'unstable') continue;
      if (e.id && SKIP[e.id]) continue;
      if (e.closest('#giftGrid') || e.closest('#giftBar')) continue;
      var t = (e.textContent || '').trim();
      if (!t || t.length > 24) continue;
      if (e.querySelector('.cficon')) { e.dataset.cficon = '1'; continue; }
      var f = Array.from(t)[0];
      if (MAP[f] || MAP[f + '\uFE0F']) fix(e);
    }
  }
  window.__cfIcons = pass;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pass); else pass();
  [300, 900, 1800, 3000, 4500].forEach(function (t) { setTimeout(pass, t); });
  document.addEventListener('click', function () { setTimeout(pass, 350); setTimeout(pass, 1200); setTimeout(pass, 2600); }, true);
  /* التطبيق بيعيد رسم أزرار كتير (لستة الغرف، البروفايل) بعد ما بنستبدل —
     فبنعيد المحاولة كل 1.5 ثانية. مش observer ومفيش حذف عناصر. */
  setInterval(pass, 1500);
})();
