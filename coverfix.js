/* ===== الملف الشخصي: الغلاف صورة حقيقية تغطي الجزء العلوي كله لحد التابات ===== */
(function () {
  "use strict";
  var CSS = [
    /* الحاوية العلوية */
    /* الشيت كله full-bleed: من حرف الشاشة لحرفها */
    "#sheetProfile{padding:0!important;background:rgba(6,4,14,.72)!important}",
    "#sheetProfile .panel.glass,#sheetProfile .panel{width:100vw!important;max-width:100vw!important;margin:0!important;border-radius:0!important;",
    "border:0!important;padding:0!important;box-shadow:none!important;background:#171423!important;max-height:100vh!important;overflow-x:hidden!important}",
    "html[data-theme=\"light\"] #sheetProfile{background:rgba(20,14,40,.35)!important}",
    "html[data-theme=\"light\"] #sheetProfile .panel.glass,html[data-th=\"light\"] #sheetProfile .panel.glass{background:#f4f1fb!important;background-image:none!important}",
    "html[data-th] #sheetProfile .panel.glass{background:var(--th-bar)!important}",
    /* أيقونات شريط الملف الشخصي: واضحة على أي خلفية */
    "#sheetProfile .phead .x{background:rgba(255,255,255,.14)!important;color:#fff!important;border:1px solid rgba(255,255,255,.32)!important;",
    "border-radius:12px!important;opacity:1!important;visibility:visible!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}",
    "#sheetProfile .phead .x svg{stroke:#fff!important;color:#fff!important;filter:drop-shadow(0 1px 3px rgba(0,0,0,.6))!important}",
    "#sheetProfile .phead h3{color:#fff!important;-webkit-text-fill-color:#fff!important}",
    "html[data-theme=\"light\"] #sheetProfile .phead .x,html[data-th=\"light\"] #sheetProfile .phead .x{",
    "background:rgba(23,20,35,.07)!important;color:#171423!important;border-color:rgba(23,20,35,.22)!important}",
    "html[data-theme=\"light\"] #sheetProfile .phead .x svg,html[data-th=\"light\"] #sheetProfile .phead .x svg{stroke:#171423!important;color:#171423!important;filter:none!important}",
    "html[data-theme=\"light\"] #sheetProfile .phead h3,html[data-th=\"light\"] #sheetProfile .phead h3{color:#171423!important;-webkit-text-fill-color:#171423!important}",
    "#sheetProfile .phead{padding:10px 12px!important;margin:0!important;background:transparent!important;border:0!important;box-shadow:none!important}",
    "#sheetProfile #profTop{border-radius:0!important;padding:0!important;width:100vw!important;max-width:100vw!important;margin-left:calc(50% - 50vw)!important;margin-right:calc(50% - 50vw)!important}",
    "#sheetProfile #profCover{border-radius:0!important}",
    "#sheetProfile #mdCover2{width:100vw!important;max-width:100vw!important;margin-left:calc(50% - 50vw)!important;margin-right:calc(50% - 50vw)!important;border-radius:0!important}",
    /* شريط التمرير في RTL بيظهر على الشمال كشريط فاتح — نخفيه (السحب باللمس شغال) */
    "#sheetProfile,#sheetProfile .panel{scrollbar-width:none!important;-ms-overflow-style:none!important}",
    "#sheetProfile::-webkit-scrollbar,#sheetProfile .panel::-webkit-scrollbar{width:0!important;height:0!important;display:none!important;background:transparent!important}",
    /* بلوك المعلومات فوق صورة المحتوى: نص أبيض بظل، ومفيش أي خلفية بيضا */
    "#sheetProfile .panel.md-c2bg{background-color:#171423!important;background-image:none!important}",
    "#sheetProfile .panel.md-c2bg [data-psec=info],#sheetProfile [data-psec=info].md-c2bg{background-color:transparent!important;border:0!important}",
    "#sheetProfile .panel.md-c2bg [data-psec=info] *,#sheetProfile [data-psec=info].md-c2bg *{color:#fff!important;-webkit-text-fill-color:#fff!important;",
    "text-shadow:0 1px 6px rgba(0,0,0,.85)!important}",
    "#sheetProfile .panel.md-c2bg [data-psec=info] .sechead,#sheetProfile .panel.md-c2bg [data-psec=info] .tiny{color:rgba(255,255,255,.82)!important}",
    "#sheetProfile .panel.md-c2bg [data-psec=info] > div,#sheetProfile .panel.md-c2bg [data-psec=info] > div > div{background-color:transparent!important;background-image:none!important;border-color:rgba(255,255,255,.18)!important}",
    "#sheetProfile .panel.md-c2bg #mdSupBtn{background:rgba(124,58,237,.92)!important;border-color:rgba(255,255,255,.4)!important;color:#fff!important}",
    "#sheetProfile .panel.md-c2bg #mdSupInbox{background:rgba(31,122,77,.92)!important;border-color:rgba(255,255,255,.4)!important;color:#fff!important}",
    /* ثيم فاتح: كل نصوص صفحة الملف تبقى غامقة (مش الاسم والتابات بس) */
    "#sheetProfile .panel.md-light #profStats,#sheetProfile .panel.md-light #profStats *,",
    "#sheetProfile .panel.md-light #profDetails,#sheetProfile .panel.md-light #profDetails *,",
    "#sheetProfile .panel.md-light #profBioBlock,#sheetProfile .panel.md-light #profBioBlock *,",
    "#sheetProfile .panel.md-light #profAchRow,#sheetProfile .panel.md-light #profAchRow *,",
    "#sheetProfile .panel.md-light .adminsec .sechead,#sheetProfile .panel.md-light .adminsec .tiny,",
    "#sheetProfile .panel.md-light .adminsec label{color:#171423!important;-webkit-text-fill-color:#171423!important;text-shadow:none!important}",
    "#sheetProfile .adminsec{margin:0!important;border-radius:0!important;padding:10px 12px 14px!important;background-image:none!important}",
    "#sheetProfile .tabbar{margin:0!important;border-radius:0!important}",
    "#sheetProfile #profTop{position:relative!important;overflow:hidden!important;border-radius:18px 18px 0 0!important;",
    "background-image:none!important;background-color:transparent!important;padding:0!important;isolation:isolate!important}",
    "html[data-theme=\"light\"] #sheetProfile #profTop,html[data-th] #sheetProfile #profTop,html[data-theme=\"light\"] #sheetProfile #profTop.profcoverwrap,html[data-th] #sheetProfile #profTop.profcoverwrap{",
    "background:transparent!important;background-image:none!important;background-color:transparent!important}",
    /* شريط الغلاف = صورة <img> حقيقية (مش background) عشان قواعد الثيم ماتلغيهاش */
    "#sheetProfile #profTop #profCover{position:absolute!important;top:0!important;left:0!important;right:0!important;bottom:auto!important;height:320px!important;",
    "border-radius:18px 18px 0 0!important;overflow:hidden!important;padding:0!important;background:none!important;background-image:none!important;background-color:transparent!important;z-index:0!important}",
    "#sheetProfile #profCover #mdCoverImg{position:absolute!important;left:0!important;top:0!important;width:100%!important;height:100%!important;object-fit:cover!important;",
    "object-position:center center!important;display:block!important;z-index:0!important;pointer-events:none!important}",
    /* مفيش صور خالص: خلفية الثيم بس، مفيش أي صورة أو تدرّج افتراضي */
    "#sheetProfile #profTop.md-nocover #profCover{background-image:none!important;background-color:transparent!important}",
    /* الهيرو فوق الصورة */
    "#sheetProfile #profTop .profhero{position:relative!important;z-index:2!important;margin-top:0!important;padding-top:14px!important;",
    "background:transparent!important;background-image:none!important;background-color:transparent!important}",
    "html[data-theme=\"light\"] #sheetProfile #profTop .profhero,html[data-th] #sheetProfile #profTop .profhero{",
    "background:transparent!important;background-image:none!important;background-color:transparent!important}",
    "#sheetProfile #profTop .profhero::before{content:\"\"!important;position:absolute!important;left:0!important;right:0!important;top:0!important;bottom:0!important;z-index:-1!important;",
    "pointer-events:none!important;background:linear-gradient(180deg,rgba(8,5,16,.02) 0%,rgba(8,5,16,.18) 40%,rgba(8,5,16,.42) 100%)!important}",
    "#sheetProfile #profTop .profhero>*{position:relative!important;z-index:1!important}",
    "html[data-theme=\"light\"] #sheetProfile #profTop .profhero::before,html[data-th] #sheetProfile #profTop .profhero::before{",
    "content:\"\"!important;background:linear-gradient(180deg,rgba(8,5,16,.02) 0%,rgba(8,5,16,.18) 40%,rgba(8,5,16,.42) 100%)!important;opacity:1!important;display:block!important}",
    "html[data-theme=\"light\"] #sheetProfile #profTop .profhero::after,html[data-th] #sheetProfile #profTop .profhero::after{display:none!important;background:none!important}",
    /* نص أبيض مقروء فوق الغلاف (أو فوق الخلفية الغامقة لو مفيش غلاف) */
    "#sheetProfile #profTop.md-hascover #profName,#sheetProfile #profTop.md-nocover #profName{",
    "-webkit-text-fill-color:#fff!important;background-image:none!important;background:none!important;-webkit-background-clip:border-box!important;background-clip:border-box!important;color:#fff!important;text-shadow:0 2px 10px rgba(0,0,0,.75)!important}",
    "#sheetProfile #profTop.md-hascover #profRoleBig,#sheetProfile #profTop.md-nocover #profRoleBig,",
    "#sheetProfile #profTop.md-hascover #profRoleBig,#sheetProfile #profTop.md-nocover #profRoleBig,",
    "#sheetProfile #profTop.md-hascover #profUser,#sheetProfile #profTop.md-nocover #profUser,",
    "#sheetProfile #profTop.md-hascover #profXpLabel,#sheetProfile #profTop.md-nocover #profXpLabel,",
    "#sheetProfile #profTop.md-hascover #profStatusLine,#sheetProfile #profTop.md-nocover #profStatusLine,",
    "#sheetProfile #profTop.md-hascover #profVerify{color:#fff!important;text-shadow:0 1px 8px rgba(0,0,0,.6)!important}",
    /* مفيش غلاف: النص بلون الثيم (أبيض في الدارك، غامق في الفاتح) */
    "html[data-theme=\"light\"] #sheetProfile #profTop.md-nocover #profName,html[data-th=\"light\"] #sheetProfile #profTop.md-nocover #profName{",
    "-webkit-text-fill-color:#171423!important;color:#171423!important;text-shadow:none!important}",
    "html[data-theme=\"light\"] #sheetProfile #profTop.md-nocover #profRoleBig,html[data-th=\"light\"] #sheetProfile #profTop.md-nocover #profRoleBig,",
    "html[data-theme=\"light\"] #sheetProfile #profTop.md-nocover #profUser,html[data-th=\"light\"] #sheetProfile #profTop.md-nocover #profUser,",
    "html[data-theme=\"light\"] #sheetProfile #profTop.md-nocover #profXpLabel,html[data-th=\"light\"] #sheetProfile #profTop.md-nocover #profXpLabel,",
    "html[data-theme=\"light\"] #sheetProfile #profTop.md-nocover #profLevelChip,html[data-th=\"light\"] #sheetProfile #profTop.md-nocover #profLevelChip,",
    "html[data-theme=\"light\"] #sheetProfile #profTop.md-nocover #profTabs button,html[data-th=\"light\"] #sheetProfile #profTop.md-nocover #profTabs button{",
    "color:#171423!important;-webkit-text-fill-color:#171423!important;text-shadow:none!important}",
    "html[data-theme=\"light\"] #sheetProfile #profTop.md-nocover #profTabs button svg,html[data-th=\"light\"] #sheetProfile #profTop.md-nocover #profTabs button svg{",
    "stroke:#171423!important;filter:none!important}",
    "html[data-theme=\"light\"] #sheetProfile #profTop.md-nocover .profbar,html[data-th=\"light\"] #sheetProfile #profTop.md-nocover .profbar{background:rgba(23,20,35,.16)!important}",
    /* الزرارين عايمين فوق الصورة */
    "#sheetProfile #profTop #profCover .covbtn,#sheetProfile #profTop #profCover .covbtn2{position:absolute!important;top:10px!important;width:auto!important;max-width:46%!important;",
    "height:30px!important;line-height:28px!important;padding:0 12px!important;margin:0!important;font-size:11px!important;font-weight:800!important;border-radius:999px!important;",
    "background:rgba(17,14,28,.55)!important;color:#fff!important;border:1px solid rgba(255,255,255,.55)!important;",
    "-webkit-backdrop-filter:blur(8px)!important;backdrop-filter:blur(8px)!important;box-shadow:0 4px 12px rgba(0,0,0,.3)!important;",
    "z-index:3!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;display:block!important;opacity:1!important;visibility:visible!important;text-shadow:0 1px 2px rgba(0,0,0,.5)!important}",
    "#sheetProfile #profTop #profCover #coverBtn{left:10px!important;right:auto!important}",
    "#sheetProfile #profTop #profCover #cover2Btn{right:10px!important;left:auto!important}",
    /* الأفاتار: حلقة خفيفة بدل الهالة البيضاء */
    "#sheetProfile #profTop.md-hascover #profLevelBtn,#sheetProfile #profTop.md-hascover #profShopBtn{",
    "background:rgba(255,255,255,.16)!important;color:#fff!important;border:1px solid rgba(255,255,255,.38)!important;",
    "-webkit-backdrop-filter:blur(6px)!important;backdrop-filter:blur(6px)!important;text-shadow:0 1px 3px rgba(0,0,0,.6)!important}",
    "#sheetProfile #profTop.md-hascover #profLevelChip,#sheetProfile #profTop.md-nocover #profLevelChip,",
    "#sheetProfile #profTop.md-hascover #profTitleChip,#sheetProfile #profTop.md-nocover #profTitleChip,",
    "#sheetProfile #profTop.md-hascover #profVerify,#sheetProfile #profTop.md-nocover #profVerify{",
    "color:#fff!important;-webkit-text-fill-color:#fff!important;background:rgba(17,14,28,.55)!important;",
    "border:1px solid rgba(255,255,255,.32)!important;text-shadow:0 1px 6px rgba(0,0,0,.7)!important}",
    "#sheetProfile #profTop.md-hascover #profXpLabel,#sheetProfile #profTop.md-nocover #profXpLabel,",
    "#sheetProfile #profTop.md-hascover #profLevelChip span,#sheetProfile #profTop.md-nocover #profLevelChip span{",
    "color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 1px 6px rgba(0,0,0,.75)!important;font-weight:800!important}",
    "#sheetProfile #profTop.md-hascover .profbar,#sheetProfile #profTop.md-nocover .profbar{background:rgba(255,255,255,.28)!important}",
    "#sheetProfile #profTop #profAvatar{margin-top:0!important;position:relative!important;z-index:4!important;",
    "border:2px solid rgba(255,255,255,.38)!important;box-shadow:0 10px 22px rgba(0,0,0,.5)!important}",
    /* صورة المحتوى تحت التابات بعرض كامل بدون فراغ أبيض */
    "#sheetProfile #mdCover2{margin:0!important;border-radius:0!important;width:100%!important;display:block!important;line-height:0!important;",
    "background:none!important;background-image:none!important;box-shadow:none!important;overflow:hidden!important}",
    "#sheetProfile #mdCover2 img{display:block!important;width:100%!important;height:auto!important;max-height:300px!important;object-fit:cover!important;",
    "object-position:center top!important;margin:0!important;border-radius:0!important}",
    /* شريط التابات شفاف فوق الصور */
    "#sheetProfile #profTop #profTabs{background:transparent!important;background-image:none!important;box-shadow:none!important;border:0!important;",
    "-webkit-backdrop-filter:none!important;backdrop-filter:none!important;position:relative!important;z-index:5!important;margin:0!important}",
    "#sheetProfile #profTop #profTabs button{background:transparent!important;box-shadow:none!important;border:0!important;color:#fff!important;",
    "-webkit-text-fill-color:#fff!important;text-shadow:0 1px 6px rgba(0,0,0,.8)!important;opacity:.92!important}",
    "#sheetProfile #profTop #profTabs button svg{stroke:#fff!important;filter:drop-shadow(0 1px 4px rgba(0,0,0,.8))!important}",
    "#sheetProfile #profTop #profTabs button.on{color:#fff!important;-webkit-text-fill-color:#fff!important;opacity:1!important;",
    "box-shadow:none!important;border:0!important;background:transparent!important;font-weight:900!important;text-decoration:none!important}",
    "#sheetProfile #profTop #profTabs button::after,#sheetProfile #profTop #profTabs button.on::after{content:none!important;display:none!important;background:none!important;box-shadow:none!important}",
    "#sheetProfile #profTop #profTabs button:not(.on){opacity:.68!important;font-weight:600!important}",
    "#sheetProfile #profTop #profTabs button.on svg{stroke:#fff!important}",
    /* v33: فقاعات الخاص — عرض حسب النص، لف عادي، ومن غير أي حركة/انزياح */
    "#sheetDM .m .bub,#sheetDmList .m .bub{width:fit-content!important;max-width:78%!important;min-width:0!important;word-break:break-word!important;overflow-wrap:anywhere!important;white-space:pre-wrap!important;transition:none!important;animation:none!important;transform:none!important}",
    "#sheetDM .m .bub *,#sheetDmList .m .bub *{transition:none!important;animation:none!important}",
    "#sheetDM .m,#sheetDmList .m{transition:none!important;animation:none!important}",
    /* v35: في الثيم الفاتح — البروفايل أبيض زي باقي الموقع (مفيش بلوك غامق) */
    'html[data-theme="light"] #sheetProfile,html[data-theme="light"] #sheetProfile .panel,html[data-theme="light"] #sheetProfile .panel.md-c2bg{background:#ffffff!important;background-image:none!important;color:#1a1330!important}',
    'html[data-theme="light"] #sheetProfile .kv,html[data-theme="light"] #sheetProfile .adminsec,html[data-theme="light"] #sheetProfile .prow{background:transparent!important;color:#1a1330!important;border-color:rgba(23,20,35,.12)!important}',
    'html[data-theme="light"] #sheetProfile .kv b,html[data-theme="light"] #sheetProfile .kv span,html[data-theme="light"] #sheetProfile .adminsec label,html[data-theme="light"] #sheetProfile .sec h4{color:#1a1330!important;-webkit-text-fill-color:#1a1330!important;text-shadow:none!important}',
    'html[data-theme="light"] #sheetProfile #profTabs{background:#ffffff!important;border-color:rgba(23,20,35,.10)!important}',
    'html[data-theme="light"] #sheetProfile #profTabs *{color:#1a1330!important;-webkit-text-fill-color:#1a1330!important;text-shadow:none!important}',
    'html[data-theme="light"] #sheetProfile #profTabs .ptab.on,html[data-theme="light"] #sheetProfile #profTabs .on{background:rgba(139,92,246,.16)!important;color:#5b21b6!important}',
    'html[data-theme="light"] #sheetProfile .phead .x svg{stroke:#1a1330!important;color:#1a1330!important;filter:none!important}',
    /* v28: شريط التابات الحقيقي (divs جوه #profTabs) فوق آخر صورة المحتوى — مفيش أي شريط أبيض */
    "html[data-th] #sheetProfile .panel.glass,html[data-theme] #sheetProfile .panel.glass,html #sheetProfile .panel.glass,#sheetProfile .panel.glass,#sheetProfile .panel{background:#171423!important;background-image:none!important;background-color:#171423!important}",
    "#sheetProfile #profTabs{margin:-46px 0 0!important;height:46px!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:22px!important;position:relative!important;z-index:6!important;background:linear-gradient(180deg,rgba(23,20,35,0) 0%,rgba(23,20,35,.55) 45%,rgba(23,20,35,.94) 100%)!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:0 12px!important;overflow:visible!important}",
    "#sheetProfile #profTabs>*{color:#fff!important;-webkit-text-fill-color:#fff!important;background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important;opacity:.75!important;font-weight:600!important;padding:6px 2px!important;position:relative!important;display:flex!important;align-items:center!important;gap:6px!important;font-size:13px!important;line-height:1!important}",
    "#sheetProfile #profTabs>*.on{opacity:1!important;font-weight:800!important}",
    "#sheetProfile #profTabs>*.on::after{content:\"\"!important;position:absolute!important;left:0!important;right:0!important;bottom:1px!important;height:2.5px!important;border-radius:3px!important;background:#a78bfa!important;box-shadow:0 0 8px rgba(167,139,250,.95)!important}",
    "#sheetProfile #profTabs>*.hidden{display:none!important}",
    "#sheetProfile #profTabs svg{stroke:#fff!important;color:#fff!important;filter:drop-shadow(0 1px 3px rgba(0,0,0,.7))!important}",
    /* نص البروفايل فاتح على الخلفية الداكنة */
    "html[data-th] #sheetProfile #profDetails .kv,html[data-th] #sheetProfile #profStats .kv,html #sheetProfile #profDetails .kv,html #sheetProfile #profStats .kv,#sheetProfile #profDetails .kv,#sheetProfile #profStats .kv,#sheetProfile .adminsec .kv{background:transparent!important;background-color:transparent!important;border-color:rgba(255,255,255,.10)!important}",
    "html[data-th] #sheetProfile .adminsec,html #sheetProfile .adminsec,#sheetProfile .adminsec{background:transparent!important;background-color:transparent!important}",
    "#sheetProfile .kv *{color:#ece8f8!important}",
    "#sheetProfile .adminsec,#sheetProfile .adminsec.on{background:transparent!important;background-color:transparent!important;border-color:rgba(255,255,255,.10)!important;color:#ece8f8!important}",
    "#sheetProfile .adminsec *{color:#ece8f8!important}",
    "#sheetProfile .profbio,#sheetProfile .achchip{background:rgba(255,255,255,.08)!important;color:#ece8f8!important}",
    "#sheetProfile #profName,#sheetProfile .profname{color:#fff!important;-webkit-text-fill-color:#fff!important}",
    "#sheetProfile #profStats,#sheetProfile #profStats *,#sheetProfile #profDetails,#sheetProfile #profDetails *{color:#f3f0ff!important}",
    "#sheetProfile .ptiles>*, #sheetProfile #profStats>div{background:rgba(255,255,255,.06)!important;border-color:rgba(255,255,255,.10)!important}",
    "#sheetProfile #profLevelBtn,#sheetProfile #profShopBtn{background:rgba(255,255,255,.12)!important;color:#fff!important;border:1px solid rgba(255,255,255,.18)!important}",
    "#sheetProfile #profDmClosed{background:rgba(255,255,255,.12)!important;color:#fff!important;border:1px solid rgba(255,255,255,.18)!important}",
    "#sheetProfile #profTop #profTabs{margin-top:-46px!important}",
    /* ===== v38: تصميم البروفايل الجديد — فاتح، full-bleed، تابات شفافة على الصورة، كروت ===== */
    "#sheetProfile .panel{background:#f7f6fb!important;background-image:none!important;border:0!important;box-shadow:none!important;padding:0 0 28px!important;border-radius:0!important;width:100vw!important;max-width:100vw!important;margin:0!important}",
    "#sheetProfile .phead{position:absolute!important;top:0!important;right:0!important;left:0!important;z-index:6!important;background:transparent!important;border:0!important;padding:10px 12px!important;display:flex!important;align-items:center!important;justify-content:space-between!important}",
    "#sheetProfile .phead h3{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 1px 6px rgba(10,8,20,.55)!important;font-size:15px!important}",
    "#sheetProfile .phead .x{background:rgba(255,255,255,.94)!important;color:#1a1330!important;border:0!important;width:34px!important;height:34px!important;min-width:34px!important;border-radius:999px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;box-shadow:0 2px 8px rgba(10,8,20,.2)!important;padding:0!important}",
    "#sheetProfile .phead .x svg{stroke:#1a1330!important;color:#1a1330!important;filter:none!important}",
    "#sheetProfile #profTop{position:relative!important;margin:0!important;padding:0!important;width:100%!important;max-width:100%!important;min-height:280px!important;border-radius:0 0 24px 24px!important;overflow:hidden!important;display:flex!important;align-items:center!important;justify-content:center!important;background:#6d28d9!important}",
    "#sheetProfile #profTop::after{content:''!important;position:absolute!important;inset:0!important;background:linear-gradient(180deg,rgba(8,5,16,.42) 0%,rgba(8,5,16,.10) 38%,rgba(8,5,16,.66) 100%)!important;pointer-events:none!important;z-index:2!important}",
    "#sheetProfile #profCover{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important;border-radius:0!important;margin:0!important;padding:0!important;border:0!important;z-index:0!important}",
    "#sheetProfile #profTop.nophoto,#sheetProfile #profTop.md-nocover{background:linear-gradient(135deg,#7c3aed 0%,#4f46e5 55%,#db2777 100%)!important}",
    "#sheetProfile .profhero{position:relative!important;z-index:3!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:5px!important;padding:30px 16px 66px!important;text-align:center!important;width:100%!important;box-sizing:border-box!important}",
    "#sheetProfile #profAvatar{width:96px!important;height:96px!important;min-width:96px!important;border-radius:999px!important;border:4px solid rgba(255,255,255,.92)!important;box-shadow:0 6px 18px rgba(10,8,20,.28)!important;object-fit:cover!important;background:#fff!important}",
    "#sheetProfile #profName,#sheetProfile #profRoleBig,#sheetProfile #profUser,#sheetProfile #profStatusLine,#sheetProfile #profBadges,#sheetProfile #profTitleChip,#sheetProfile #profLevelChip{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 1px 6px rgba(10,8,20,.6)!important}",
    "#sheetProfile #profName{font-size:21px!important;font-weight:900!important;overflow-wrap:anywhere!important;max-width:92vw!important;line-height:1.25!important}",
    "#sheetProfile #profTabs{position:absolute!important;bottom:0!important;right:0!important;left:0!important;z-index:4!important;display:flex!important;justify-content:center!important;gap:2px!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:0 6px 6px!important;margin:0!important;overflow-x:auto!important;scrollbar-width:none!important}",
    "#sheetProfile #profTabs>*{background:transparent!important;background-color:transparent!important;background-image:none!important;border:0!important;border-bottom:2px solid transparent!important;border-radius:0!important;box-shadow:none!important;color:rgba(255,255,255,.88)!important;-webkit-text-fill-color:rgba(255,255,255,.88)!important;font-weight:700!important;font-size:12.5px!important;padding:10px 12px!important;text-shadow:0 1px 4px rgba(10,8,20,.55)!important}",
    "#sheetProfile #profTabs>.on{color:#fff!important;-webkit-text-fill-color:#fff!important;border-bottom-color:#fff!important;background:transparent!important}",
    "#sheetProfile .adminsec{background:transparent!important;border:0!important;padding:0 0 8px!important;margin:0!important}",
    "#sheetProfile .kv{background:#fff!important;border:1px solid rgba(23,20,35,.08)!important;border-radius:16px!important;margin:10px 14px!important;padding:13px 15px!important;box-shadow:0 1px 2px rgba(23,20,35,.04)!important;color:#1a1330!important}",
    "#sheetProfile .kv span{color:#1a1330!important;-webkit-text-fill-color:#1a1330!important;text-shadow:none!important}",
    "#sheetProfile .kv span:first-child{color:#6b6480!important;-webkit-text-fill-color:#6b6480!important;font-weight:600!important;font-size:12.5px!important}",
    "#sheetProfile .sechead,#sheetProfile h4{color:#1a1330!important;-webkit-text-fill-color:#1a1330!important;text-shadow:none!important}"

  ].join("");
  function inject() {
    if (document.getElementById("mdCoverFix")) return;
    var st = document.createElement("style");
    st.id = "mdCoverFix";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  function normUrl(u) {
    u = String(u || "").trim().replace(/^url\(["']?/, "").replace(/["']?\)$/, "");
    if (!u || u === "none") return "";
    if (/^data:/i.test(u) || /^https?:/i.test(u) || u.charAt(0) === "/") return u;
    if (u.length > 200 && /^[A-Za-z0-9+\/=]+$/.test(u.slice(0, 80))) return "data:image/jpeg;base64," + u;
    return u;
  }
  function panelIsLight() {
    try {
      var el = document.querySelector("#sheetProfile .panel") || document.body;
      var m = String(getComputedStyle(el).backgroundColor || "").match(/[\d.]+/g);
      if (!m) return false;
      var a = m[3] === undefined ? 1 : parseFloat(m[3]);
      if (a < 0.5) return false;
      return (0.299 * +m[0] + 0.587 * +m[1] + 0.114 * +m[2]) / 255 > 0.55;
    } catch (e) { return false; }
  }
  /* نص الهيرو والتابات: أبيض فوق صورة الغلاف، ولون الثيم لو مفيش غلاف */
  function paintTheme() {
    try {
      var top = document.getElementById("profTop");
      if (!top) return;
      var pan = document.querySelector("#sheetProfile .panel");
      if (pan) pan.classList.toggle("md-light", panelIsLight() && !pan.classList.contains("md-c2bg"));
      var hasCover = top.classList.contains("md-hascover");
      var col = hasCover ? "#ffffff" : (panelIsLight() ? "#171423" : "#ffffff");
      var ids = ["profName", "profRoleBig", "profUser", "profXpLabel", "profStatusLine", "profLevelChip", "profTitleChip", "profVerify"];
      for (var i = 0; i < ids.length; i++) {
        var e = document.getElementById(ids[i]);
        if (!e) continue;
        e.style.setProperty("color", col, "important");
        e.style.setProperty("-webkit-text-fill-color", col, "important");
        e.style.setProperty("text-shadow", hasCover ? "0 1px 8px rgba(0,0,0,.7)" : "none", "important");
      }
      var btns = document.querySelectorAll("#profTop #profTabs button");
      for (var j = 0; j < btns.length; j++) {
        var b = btns[j];
        b.style.setProperty("color", col, "important");
        b.style.setProperty("-webkit-text-fill-color", col, "important");
        b.style.setProperty("text-shadow", hasCover ? "0 1px 6px rgba(0,0,0,.8)" : "none", "important");
        var sv = b.querySelector("svg");
        if (sv) { sv.style.setProperty("stroke", col, "important"); sv.style.setProperty("filter", hasCover ? "drop-shadow(0 1px 4px rgba(0,0,0,.8))" : "none", "important"); }
      }
      var bar = document.querySelector("#profTop .profbar");
      if (bar) bar.style.setProperty("background", hasCover ? "rgba(255,255,255,.28)" : (col === "#171423" ? "rgba(23,20,35,.16)" : "rgba(255,255,255,.28)"), "important");
    } catch (e) {}
  }
  function paintHead() {
    try {
      var light = panelIsLight();
      var col = light ? "#171423" : "#ffffff";
      var bd = light ? "rgba(23,20,35,.30)" : "rgba(255,255,255,.34)";
      var btns = document.querySelectorAll("#sheetProfile .phead .x");
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i], st = b.style;
        st.setProperty("background", "transparent", "important");
        st.setProperty("background-image", "none", "important");
        st.setProperty("box-shadow", "none", "important");
        st.setProperty("border", "1px solid " + bd, "important");
        st.setProperty("color", col, "important");
        st.setProperty("-webkit-text-fill-color", col, "important");
        st.setProperty("opacity", "1", "important");
        st.setProperty("-webkit-backdrop-filter", "none", "important");
        st.setProperty("backdrop-filter", "none", "important");
        var svg = b.querySelector("svg");
        if (svg) {
          svg.style.setProperty("stroke", col, "important");
          svg.style.setProperty("color", col, "important");
          svg.style.setProperty("filter", light ? "none" : "drop-shadow(0 1px 3px rgba(0,0,0,.7))", "important");
        }
      }
      var h3 = document.querySelector("#sheetProfile .phead h3");
      if (h3) {
        h3.style.setProperty("color", col, "important");
        h3.style.setProperty("-webkit-text-fill-color", col, "important");
      }
    } catch (e) {}
  }
  function sync() {
    try {
      paintHead();
      paintTheme();
      var top = document.getElementById("profTop"), cov = document.getElementById("profCover");
      if (!top || !cov) return;
      var raw = (top.style.backgroundImage || "").replace(/^url\(["']?/, "").replace(/["']?\)$/, "");
      var url = normUrl(raw);
      var img = document.getElementById("mdCoverImg");
      if (url) {
        if (top.style.getPropertyValue("background-image") !== "none") top.style.setProperty("background-image", "none", "important");
        if (!img) {
          img = document.createElement("img");
          img.id = "mdCoverImg";
          img.alt = "";
          img.onload = function () { top.classList.add("md-hascover"); top.classList.remove("md-nocover"); cov.classList.add("md-hascover"); };
          img.onerror = function () { top.classList.remove("md-hascover"); top.classList.add("md-nocover"); cov.classList.remove("md-hascover"); };
          cov.insertBefore(img, cov.firstChild);
        }
        if (img.getAttribute("src") !== url) img.setAttribute("src", url);
        else if (img.complete && img.naturalWidth > 0) { top.classList.add("md-hascover"); top.classList.remove("md-nocover"); }
      } else if (!img) {
        top.classList.add("md-nocover");
        cov.classList.add("md-nocover");
      }
      var tabs = document.getElementById("profTabs");
      if (tabs) {
        var tr = tabs.getBoundingClientRect(), cr = cov.getBoundingClientRect();
        var h = Math.round(tr.top - cr.top);
        if (h > 140 && h < 1400 && cov.style.getPropertyValue("height") !== h + "px") cov.style.setProperty("height", h + "px", "important");
      }
      cover2();
    } catch (e) {}
  }
  /* صورة المحتوى (cover2): كانت بتتحط في --pbg2 ومش بتظهر — بنعرضها تحت التابات */
  function cover2() {
    try {
      var pan = document.querySelector("#sheetProfile .panel");
      if (!pan) return;
      var v = String(getComputedStyle(pan).getPropertyValue("--pbg2") || "").trim();
      var url = normUrl(v);
      var tabs = document.getElementById("profTabs");
      if (!tabs) return;
      var sec = document.querySelector('#sheetProfile [data-psec="info"]');
      if (!sec) return;
      /* الصورة بقت خلفية للبلوك كله — مفيش صندوق في المسار ولا مساحة بيضا */
      var box = document.getElementById("mdCover2");
      if (box) box.style.setProperty("display", "none", "important");
      var have = !!url;
      pan.classList.toggle("md-c2bg", have);
      if (have) pan.classList.remove("md-light");   /* فوق صورة: النص أبيض دايمًا */
      sec.classList.toggle("md-c2bg", have);
      if (!have) {
        sec.style.removeProperty("background-image");
        sec.style.removeProperty("min-height");
        return;
      }
      var want = "linear-gradient(180deg, rgba(8,5,16,.30) 0%, rgba(8,5,16,.55) 35%, rgba(8,5,16,.82) 100%), url(\"" + url + "\")";
      if (sec.style.getPropertyValue("background-image") !== want) {
        sec.style.setProperty("background-image", want, "important");
        sec.style.setProperty("background-size", "cover, cover", "important");
        sec.style.setProperty("background-position", "center top, center top", "important");
        sec.style.setProperty("background-repeat", "no-repeat, no-repeat", "important");
      }
      /* الصورة تاخد باقي الشاشة من التابات لتحت */
      var tr = tabs.getBoundingClientRect();
      var need = Math.max(320, Math.round(window.innerHeight - tr.bottom));
      if (sec.style.getPropertyValue("min-height") !== need + "px") sec.style.setProperty("min-height", need + "px", "important");
    } catch (e) {}
  }


  /* v38: الكور بيحط inline !important على التابات وصفوف المعلومات — بنشيله كل لفة */
  function design() {
    try {
      var sh = document.getElementById("sheetProfile");
      if (!sh || !sh.classList.contains("open")) return;
      var tb = document.getElementById("profTabs");
      if (tb) {
        if (tb.getAttribute("style")) tb.removeAttribute("style");
        for (var i2 = 0; i2 < tb.children.length; i2++) {
          if (tb.children[i2].getAttribute("style")) tb.children[i2].removeAttribute("style");
        }
      }
      var kvs = sh.querySelectorAll(".kv");
      for (var j = 0; j < kvs.length; j++) { if (kvs[j].getAttribute("style")) kvs[j].removeAttribute("style"); }
    } catch (e) {}
  }
  function boot() {
    inject();
    sync();
    setInterval(sync, 350);
    setInterval(design, 350);
    design();
    document.addEventListener("click", function () { setTimeout(sync, 60); setTimeout(sync, 320); }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.__coverfix = { sync: sync, design: design };
})();
