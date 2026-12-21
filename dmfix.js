/* dmfix.js v2 — ملغي عن قصد.
   v1 كان بيحسب عرض كل فقاعة بالبكسل ويحطه بـ!important بعد الرسم،
   فالبانل كان بيغيّر مقاس الفقاعة والنص بيتحرك جواها، والفقاعات الطويلة
   كانت بتخرج بره الشاشة. الحل بقى CSS ثابت في coverfix (v46):
   width:fit-content + max-width:78% + flex:0 0 auto + من غير أي transition/animation.
   الملف سايبينه موجود عشان أي صفحة قديمة لسه بتطلبه متكسرش. */
(function(){ window.__dmfix = { fix: function(){}, natural: function(){ return 0; } }; })();
