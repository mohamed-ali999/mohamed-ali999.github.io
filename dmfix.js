/* dmfix.js v6 — ملغي بالكامل.
   التطبيق نفسه بيحط inline width:fit-content على .bub (اتأكد بالقياس: نفس العقدة،
   نفس النص، الـinline بيتغيّر من px لـfit-content بعد ~400ms). أي كتابة عرض
   بالبكسل من عندنا بتتعارض معاه وتعمل «تكبير ثم تصغير». فسايبين الرسم للتطبيق. */
(function () { window.__dmfix = { fix: function () {}, natural: function () { return 0; } }; })();
