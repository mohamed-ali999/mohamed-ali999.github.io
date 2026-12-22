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
    'html[data-theme="light"] #sheetProfile,html[data-theme="light"] #sheetProfile .panel,html[data-theme="light"] #sheetProfile .panel.md-c2bg{background:linear-gradient(180deg,#161a26,#0f1115)!important;background-image:linear-gradient(180deg,#161a26,#0f1115)!important;color:#fff!important}',
    'html[data-theme="light"] #sheetProfile .kv,html[data-theme="light"] #sheetProfile .adminsec,html[data-theme="light"] #sheetProfile .prow{background:transparent!important;color:#fff!important;border-color:rgba(255,255,255,.14)!important}',
    'html[data-theme="light"] #sheetProfile .kv b,html[data-theme="light"] #sheetProfile .kv span,html[data-theme="light"] #sheetProfile .adminsec label,html[data-theme="light"] #sheetProfile .sec h4{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:none!important}',
    'html[data-theme="light"] #sheetProfile #profTabs{background:transparent!important;border-color:rgba(255,255,255,.12)!important}',
    'html[data-theme="light"] #sheetProfile #profTabs *{color:rgba(255,255,255,.78)!important;-webkit-text-fill-color:rgba(255,255,255,.78)!important;text-shadow:none!important}',
    'html[data-theme="light"] #sheetProfile #profTabs .ptab.on,html[data-theme="light"] #sheetProfile #profTabs .on{background:transparent!important;color:#fff!important;-webkit-text-fill-color:#fff!important}',
    'html[data-theme="light"] #sheetProfile .phead .x svg{stroke:#fff!important;color:#fff!important;filter:none!important}',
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
    "#sheetProfile #profDetails .kv>span,#sheetProfile #profStats .ptile span,#sheetProfile #profStats .ptile b{text-shadow:none!important}",
    "#sheetProfile #profDetails .kv>span:first-child{color:rgba(255,255,255,.72)!important;-webkit-text-fill-color:rgba(255,255,255,.72)!important;opacity:1!important}",
    "#sheetProfile #profDetails .kv>span:last-child{color:#f3f0ff!important;-webkit-text-fill-color:#f3f0ff!important}",
    "html[data-theme=\"light\"] #sheetProfile #profDetails .kv>span:first-child{color:rgba(23,20,35,.62)!important;-webkit-text-fill-color:rgba(23,20,35,.62)!important;opacity:1!important}",
    "html[data-theme=\"light\"] #sheetProfile #profDetails .kv>span:last-child{color:#171423!important;-webkit-text-fill-color:#171423!important}",
    "#sheetProfile .ptiles>*, #sheetProfile #profStats>div{background:rgba(255,255,255,.06)!important;border-color:rgba(255,255,255,.10)!important}",
    "#sheetProfile #profLevelBtn,#sheetProfile #profShopBtn{background:rgba(255,255,255,.12)!important;color:#fff!important;border:1px solid rgba(255,255,255,.18)!important}",
    "#sheetProfile #profDmClosed{background:rgba(255,255,255,.12)!important;color:#fff!important;border:1px solid rgba(255,255,255,.18)!important}",
    "#sheetProfile #profTop #profTabs{margin-top:-46px!important}"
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

  function boot() {
    inject();
    sync();
    setInterval(sync, 350);
    document.addEventListener("click", function () { setTimeout(sync, 60); setTimeout(sync, 320); }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.__coverfix = { sync: sync };
})();

/* ===== v44: profile design pass + avatar menu (light) ===== */
(function(){
  if(window.__cfV44) return; window.__cfV44=1;
  function imp(el,p,v){ try{ el.style.setProperty(p,v,'important'); }catch(e){} }
  function strip(el,keepBg){ if(!el) return; var bg=null;
    if(keepBg){ var bi=(el.style.backgroundImage||''); if(bi.indexOf('url(')===0) bg=bi; }
    el.removeAttribute('style'); if(bg) el.style.setProperty('background-image',bg,'important'); }
  var GRAD='linear-gradient(160deg,#241d38 0%,#322a4c 55%,#1d1830 100%)';
  function pinBg(top){ try{
      // الغلاف المتدرّج على طبقة لوحده — مش على #profTop نفسه
      // (التطبيق بيقرا background بتاع #profTop ويحطه في src الصورة، فده كان بيكسر الغلاف)
      if((top.style.backgroundImage||'') !== ''){ top.style.removeProperty('background-image'); }
      if((top.style.backgroundColor||'') !== ''){ top.style.removeProperty('background-color'); }
      var layer=top.querySelector('#__cfCoverBg');
      if(!layer){ layer=document.createElement('div'); layer.id='__cfCoverBg';
        layer.style.cssText='position:absolute;inset:0;z-index:0;pointer-events:none;border-radius:inherit';
        top.insertBefore(layer, top.firstChild); }
      layer.style.setProperty('background-image', top.classList.contains('has-photo') ? 'none' : GRAD, 'important');
    }catch(e){} }
  function detColors(){
    try{
      var det=document.getElementById('profDetails'); if(!det) return;
      var light=(document.documentElement.getAttribute('data-theme')==='light')||(document.documentElement.getAttribute('data-th')==='light');
      var lab=light?'rgba(23,20,35,.62)':'rgba(255,255,255,.72)', val=light?'#171423':'#f3f0ff';
      var rows=det.querySelectorAll('.kv');
      for(var i=0;i<rows.length;i++){
        var sp=rows[i].children;
        for(var j=0;j<sp.length;j++){
          var c=(j===0?lab:val);
          sp[j].style.setProperty('color',c,'important');
          sp[j].style.setProperty('-webkit-text-fill-color',c,'important');
          sp[j].style.setProperty('text-shadow','none','important');
          if(j===0) sp[j].style.setProperty('opacity','1','important');
        }
      }
      /* كروت الإحصائيات (#profStats .ptile): b = القيمة، span = العنوان */
      var tiles=document.querySelectorAll('#profStats .ptile');
      for(var k=0;k<tiles.length;k++){
        var t=tiles[k];
        var bs=t.querySelectorAll('b');
        for(var m=0;m<bs.length;m++){
          bs[m].style.setProperty('color',val,'important');
          bs[m].style.setProperty('-webkit-text-fill-color',val,'important');
          bs[m].style.setProperty('text-shadow','none','important');
        }
        var ls=t.querySelectorAll('span');
        for(var n=0;n<ls.length;n++){
          ls[n].style.setProperty('color',lab,'important');
          ls[n].style.setProperty('-webkit-text-fill-color',lab,'important');
          ls[n].style.setProperty('text-shadow','none','important');
          ls[n].style.setProperty('opacity','1','important');
        }
      }
    }catch(e){}
  }
  function design(){
    var top=document.getElementById('profTop'); if(!top) return;
    var sheet=document.getElementById('sheetProfile');
    if(sheet && getComputedStyle(sheet).display==='none') return;
    var cov=document.getElementById('profCover'), hero=top.querySelector('.profhero'),
        tabs=document.getElementById('profTabs'), head=document.querySelector('#sheetProfile .phead');
    strip(cov,true); strip(hero); strip(tabs); strip(head);
    var stats=document.getElementById('profStats'), det=document.getElementById('profDetails');
    if(stats){ strip(stats); Array.prototype.forEach.call(stats.querySelectorAll('.ptile'),function(k){strip(k);}); }
    if(det){ Array.prototype.forEach.call(det.querySelectorAll('.kv'),function(k){strip(k);}); }
    detColors();
    imp(top,'position','relative'); imp(top,'display','flex'); imp(top,'flex-direction','column');
    imp(top,'min-height','318px'); imp(top,'overflow','hidden'); imp(top,'border-radius','0 0 22px 22px');
    var imgEl=document.getElementById('mdCoverImg');
    var imgSrc=imgEl?(imgEl.getAttribute('src')||''):'';
    var hasPhoto = /^https?:|^data:image/.test(imgSrc) || !!(cov && /url\(["']?https?:/.test(cov.style.backgroundImage||''));
    try{ top.classList.toggle('has-photo', hasPhoto); }catch(e){}
    pinBg(top);
    if(!top.__cfBgObs){ top.__cfBgObs=1;
      try{ new MutationObserver(function(){ pinBg(top); }).observe(top,{attributes:true,attributeFilter:['style']}); }catch(e){} }
    if(cov){ imp(cov,'position','absolute'); imp(cov,'inset','0'); imp(cov,'width','100%'); imp(cov,'height','100%');
             imp(cov,'z-index','0'); if(!hasPhoto) imp(cov,'background-color','transparent'); }
    var sc=document.getElementById('__cfScrim');
    if(!sc){ sc=document.createElement('div'); sc.id='__cfScrim';
      sc.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:1;background:linear-gradient(180deg,rgba(10,8,20,0) 0%,rgba(10,8,20,.10) 40%,rgba(10,8,20,.62) 100%)';
      top.appendChild(sc); }
    if(hero){ imp(hero,'position','relative'); imp(hero,'z-index','2'); imp(hero,'margin-top','0');
              imp(hero,'padding-top','30px'); imp(hero,'background','transparent'); imp(hero,'background-image','none'); imp(hero,'order','1'); }
    var bio=document.getElementById('profBioBlock'); if(bio){ imp(bio,'position','relative'); imp(bio,'z-index','2'); }
    var ach=document.getElementById('profAchRow'); if(ach){ imp(ach,'position','relative'); imp(ach,'z-index','2'); }
    if(tabs){ imp(tabs,'position','relative'); imp(tabs,'z-index','2'); imp(tabs,'order','3');
      imp(tabs,'margin','auto 0 0 0'); imp(tabs,'background','transparent'); imp(tabs,'border','0');
      imp(tabs,'box-shadow','none'); imp(tabs,'display','flex'); imp(tabs,'justify-content','center');
      imp(tabs,'gap','6px'); imp(tabs,'padding','6px 8px');
      Array.prototype.forEach.call(tabs.children,function(t){
        imp(t,'background','transparent'); imp(t,'background-image','none'); imp(t,'border','0');
        imp(t,'border-bottom','2px solid transparent'); imp(t,'border-radius','0'); imp(t,'box-shadow','none');
        imp(t,'font-weight','700'); imp(t,'font-size','12.5px'); imp(t,'padding','9px 10px');
        var on=t.classList.contains('on');
        imp(t,'color',on?'#fff':'rgba(255,255,255,.72)');
        imp(t,'-webkit-text-fill-color',on?'#fff':'rgba(255,255,255,.72)');
        if(on) imp(t,'border-bottom-color','#fff');
      });
    }
    ['#profName','.profname','#profUser','.profuser','#profRole','.profrole','.profbadges'].forEach(function(s){
      Array.prototype.forEach.call(top.querySelectorAll(s),function(e){
        imp(e,'color','#fff'); imp(e,'-webkit-text-fill-color','#fff'); imp(e,'text-shadow','0 1px 3px rgba(0,0,0,.45)'); }); });
    if(det) Array.prototype.forEach.call(det.querySelectorAll('.kv'),function(k){
      imp(k,'background','#fff'); imp(k,'border','1px solid rgba(23,20,35,.08)'); imp(k,'border-radius','16px');
      imp(k,'margin','10px 14px'); imp(k,'padding','13px 15px');
      Array.prototype.forEach.call(k.children,function(c,i){
        imp(c,'color',i===0?'#6b6480':'#1a1330'); imp(c,'-webkit-text-fill-color',i===0?'#6b6480':'#1a1330');
        imp(c,'font-weight',i===0?'600':'800'); imp(c,'text-shadow','none'); });
    });
    if(stats) Array.prototype.forEach.call(stats.querySelectorAll('.ptile'),function(k){
      imp(k,'background','#fff'); imp(k,'border','1px solid rgba(23,20,35,.08)');
      imp(k,'border-radius','16px'); imp(k,'padding','12px 14px');
      var b=k.querySelector('b'), s=k.querySelector('span');
      if(b){ imp(b,'color','#1a1330'); imp(b,'-webkit-text-fill-color','#1a1330'); imp(b,'text-shadow','none'); }
      if(s){ imp(s,'color','#6b6480'); imp(s,'-webkit-text-fill-color','#6b6480'); imp(s,'text-shadow','none'); }
    });
    if(head){ imp(head,'padding-top','8px'); imp(head,'margin-bottom','0'); imp(head,'background','#161a26');
      Array.prototype.forEach.call(head.querySelectorAll('*'),function(e){
        imp(e,'color','#fff'); imp(e,'-webkit-text-fill-color','#fff'); imp(e,'text-shadow','none'); }); }
    /* v74: البروفايل الغامق — صفوف شفافة بخط فاصل، وأيقونات الهيدر بيضا */
    try{
      var _sh=document.getElementById('sheetProfile')||sheet;
      Array.prototype.forEach.call(_sh.querySelectorAll('.ptile,.kv,.prow,.adminsec'),function(e){
        imp(e,'background','transparent'); imp(e,'background-image','none'); imp(e,'box-shadow','none');
        imp(e,'border','0'); imp(e,'border-bottom','1px solid rgba(255,255,255,.14)');
      });
      Array.prototype.forEach.call(_sh.querySelectorAll('.phead button svg,.phead button svg *'),function(e){
        imp(e,'stroke','#fff'); imp(e,'fill','#fff'); imp(e,'color','#fff'); imp(e,'opacity','1');
      });
    }catch(e){}
    var b1=document.getElementById('coverBtn'), b2=document.getElementById('cover2Btn');
    [[b1,'right'],[b2,'left']].forEach(function(p){ var b=p[0]; if(!b) return;
      imp(b,'position','absolute'); imp(b,'top','10px'); imp(b,'z-index','6');
      imp(b,'background','rgba(255,255,255,.94)'); imp(b,'color','#1a1330'); imp(b,'border','0');
      imp(b,'border-radius','999px'); imp(b,'padding','7px 12px'); imp(b,'font-size','11.5px');
      imp(b,'font-weight','700'); imp(b,'line-height','1'); imp(b,'box-shadow','0 2px 8px rgba(10,8,20,.18)');
      imp(b,'max-width','46%'); imp(b,'overflow','hidden'); imp(b,'text-overflow','ellipsis'); imp(b,'white-space','nowrap');
      imp(b,p[1],'10px'); imp(b,p[1]==='right'?'left':'right','auto');
    });
    // gear removed from profile header (settings stays reachable from the avatar menu)
    var gear=document.getElementById('profSettingsBtn');
    if(gear){ imp(gear,'display','none'); }
  }
  try{
    var st=document.createElement('style'); st.id='__cfV44css';
    st.textContent='#profSettingsBtn{display:none!important}'+
      '#sheetProfile .profhero,#sheetProfile #profBioBlock,#sheetProfile #profAchRow,#sheetProfile #profTabs{position:relative!important;z-index:2!important}'+
      '#__cfMeMenu button:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}'+
      '@media (prefers-reduced-motion:reduce){#__cfMeMenu{transition:none!important}}';
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}
  window.__cfDesign=design;
  design(); setTimeout(design,400); setTimeout(design,1200);
  document.addEventListener('click',function(){ setTimeout(design,350); setTimeout(design,1100); },true);
  /* التطبيق بيكتب ألوان صفوف المعلومات inline بـ!important بعد رسم البروفايل،
     فبنعيد تلوينها وهي مفتوحة (مش observer — مؤقّت بسيط بيقف لوحده لما الشيت يتقفل) */
  setInterval(function(){
    try{
      var sh=document.getElementById('sheetProfile'); if(!sh) return;
      if(getComputedStyle(sh).display==='none') return;
      detColors();
    }catch(e){}
  },700);

  /* ===== avatar shortcut menu ===== */
  var menu=null;
  function closeMenu(){ if(menu&&menu.parentNode){ menu.parentNode.removeChild(menu); } menu=null; }
  function buildMenu(x,y){
    closeMenu();
    menu=document.createElement('div'); menu.id='__cfMeMenu';
    menu.style.cssText='position:fixed;z-index:99999;min-width:196px;background:#fff;border:1px solid rgba(23,20,35,.10);'+
      'border-radius:16px;box-shadow:0 12px 34px rgba(23,20,35,.20);padding:6px;'+
      'font-family:inherit;direction:rtl;opacity:0;transform:translateY(-6px);transition:opacity .2s ease,transform .2s ease';
    var items=[['عرض الملف الشخصي',function(){ goProfile(); }],['الإعدادات',function(){ goSettings(); }]];
    items.forEach(function(it,i){
      var b=document.createElement('button'); b.type='button'; b.textContent=it[0];
      b.style.cssText='display:block;width:100%;text-align:right;background:transparent;border:0;border-radius:11px;'+
        'padding:12px 14px;font:inherit;font-size:14px;font-weight:700;color:#1a1330;cursor:pointer;transition:background .2s ease';
      if(i===1) b.style.marginTop='2px';
      b.addEventListener('mouseenter',function(){ b.style.background='#f4f1fb'; });
      b.addEventListener('mouseleave',function(){ b.style.background='transparent'; });
      b.addEventListener('click',function(e){ e.stopPropagation(); closeMenu(); it[1](); });
      menu.appendChild(b);
    });
    document.body.appendChild(menu);
    var r=menu.getBoundingClientRect();
    var left=Math.max(8,Math.min(window.innerWidth-r.width-8, x-r.width/2));
    var tp=Math.max(8, y);
    menu.style.left=left+'px'; menu.style.top=tp+'px';
    requestAnimationFrame(function(){ menu.style.opacity='1'; menu.style.transform='translateY(0)'; });
  }
  var bypass=false;
  function myUid(){ try{ return (window.S&&S.prof&&S.prof.uid)||localStorage.getItem('md_authuid')||''; }catch(e){ return ''; } }
  function openProfileByExistingPath(){
    bypass=true;
    var done=false;
    try{ if(typeof window.openProfileCard==='function'){ window.openProfileCard(myUid()); done=true; } }catch(e){}
    if(!done){ try{ document.getElementById('meAv').click(); }catch(e){} }
    setTimeout(function(){ bypass=false; design(); },80);
    setTimeout(design,400);
  }
  function goProfile(){ openProfileByExistingPath(); }
  function goSettings(){ openProfileByExistingPath(); setTimeout(function(){
      var g=document.getElementById('profSettingsBtn'); if(g) g.click(); },320); }
  window.addEventListener('click',function(e){
    var t=e.target && e.target.closest ? (e.target.closest('#btnMe')||e.target.closest('#meAv')) : null;
    if(t && !bypass){ e.preventDefault(); e.stopPropagation(); try{e.stopImmediatePropagation();}catch(_e){}
      var r=t.getBoundingClientRect(); buildMenu(r.left+r.width/2, r.bottom+8); return; }
    if(menu && !(e.target.closest && e.target.closest('#__cfMeMenu'))) closeMenu();
  },true);
})();

/* ===== v46: الخاص — فقاعات ثابتة، مش بتتحرك، ومش بتتقص ===== */
(function(){
  if(window.__cfV46) return; window.__cfV46=1;
  try{
    var st=document.createElement('style'); st.id='__cfV46css';
    st.textContent = [
      '#dmList{box-sizing:border-box!important;overflow-x:hidden!important;overflow-y:auto!important;scrollbar-gutter:stable!important;padding:10px 12px!important;display:flex!important;flex-direction:column!important;gap:6px!important}',
      '#dmList .m{max-width:100%!important;min-width:0!important;box-sizing:border-box!important;margin:0!important;padding:0!important;transition:none!important;animation:none!important;transform:none!important}',
      '#dmList .m.mine .bub{margin-left:auto!important;margin-right:0!important}',
      '#dmList .m:not(.mine) .bub{margin-right:auto!important;margin-left:0!important}',
      '#dmList .m .bub{max-width:100%!important;min-width:0!important;box-sizing:border-box!important;word-break:break-word!important;overflow-wrap:anywhere!important;white-space:pre-wrap!important;transition:none!important;animation:none!important;transform:none!important}',
      '#dmList .m .bub .txt{display:block!important;overflow-wrap:anywhere!important;word-break:break-word!important;transition:none!important;animation:none!important}',
      '#dmList .m .bub .meta{display:block!important;white-space:nowrap!important;margin-top:3px!important;font-size:11px!important;opacity:.85!important;transition:none!important}',
      '#dmList .m .bub *{transition:none!important;animation:none!important}',
      '#profTop{background-image:linear-gradient(160deg,#241d38 0%,#322a4c 55%,#1d1830 100%)!important;background-color:transparent!important}',
      '#profTop.has-photo{background-image:none!important}',
      '#profDetails .kv,#profStats .ptile{background:#fff!important;border:1px solid rgba(23,20,35,.08)!important;border-radius:16px!important}',
      'html[data-theme="dark"] #profDetails .kv,html[data-theme="dark"] #profStats .ptile{background:rgba(255,255,255,.07)!important;border-color:rgba(255,255,255,.12)!important}',
      'html[data-theme="dark"] #profDetails .kv span,html[data-theme="dark"] #profStats .ptile span,html[data-theme="dark"] #profStats .ptile b{color:#f2eefb!important;-webkit-text-fill-color:#f2eefb!important}'
    ].join('');
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}
})();

/* ===== v53: البروفايل — بانل فاتح، صف تابات واحد، هيدر غامق، شريط XP كامل ===== */
(function(){
  if(window.__cfV53) return; window.__cfV53=1;
  function imp(el,p,v){ try{ el.style.setProperty(p,v,'important'); }catch(e){} }
  function styleProfile(){
    var sheet=document.getElementById('sheetProfile'); if(!sheet) return;
    var panel=sheet.querySelector('.panel'); if(!panel) return;
    var top=document.getElementById('profTop'); if(!top) return;
    var head=sheet.querySelector('.phead'), tabs=document.getElementById('profTabs');
    // 1) البانل فاتح بالكامل
    imp(panel,'background','#161a26'); imp(panel,'background-image','linear-gradient(180deg,#161a26,#0f1115)'); imp(panel,'color','#fff');
    // 3) الهيدر غامق
    if(head){
      imp(head,'background','#161a26'); imp(head,'border-bottom','1px solid rgba(255,255,255,.10)');
      Array.prototype.forEach.call(head.querySelectorAll('*'),function(e){
        imp(e,'color','#fff'); imp(e,'-webkit-text-fill-color','#fff'); imp(e,'opacity','1'); imp(e,'text-shadow','none');
        if(e.tagName==='SVG'||e.tagName==='svg'){ imp(e,'stroke','#fff'); imp(e,'color','#fff'); }
      });
      Array.prototype.forEach.call(head.querySelectorAll('svg,svg *'),function(e){ imp(e,'stroke','#1a1330'); imp(e,'opacity','1'); });
    }
    // 4) الغلاف: الارتفاع بيتحدد بالمحتوى، مش بقص
    imp(top,'overflow','visible'); imp(top,'min-height','0'); imp(top,'display','block');
    var cov=document.getElementById('profCover');
    if(cov){ imp(cov,'position','absolute'); imp(cov,'inset','0'); imp(cov,'width','100%'); imp(cov,'height','100%'); imp(cov,'z-index','0'); }
    var hero=top.querySelector('.profhero');
    if(hero){ imp(hero,'position','relative'); imp(hero,'z-index','2'); imp(hero,'margin-top','0'); imp(hero,'padding','34px 12px 16px');
      imp(hero,'pointer-events','none');
      Array.prototype.forEach.call(hero.children,function(c){ imp(c,'pointer-events','auto'); });
    }
    ['profBioBlock','profAchRow'].forEach(function(id){ var e=document.getElementById(id); if(e){ imp(e,'position','relative'); imp(e,'z-index','2'); } });
    // 2) التابات: صف واحد على الخلفية الفاتحة
    if(tabs){
      imp(tabs,'position','relative'); imp(tabs,'z-index','2'); imp(tabs,'display','flex');
      imp(tabs,'flex-wrap','nowrap'); imp(tabs,'justify-content','space-between');
      imp(tabs,'align-items','stretch'); imp(tabs,'gap','2px');
      imp(tabs,'background','transparent'); imp(tabs,'border-top','1px solid rgba(255,255,255,.12)');
      imp(tabs,'border-bottom','1px solid rgba(255,255,255,.12)'); imp(tabs,'box-shadow','none');
      imp(tabs,'padding','0 4px'); imp(tabs,'margin','0'); imp(tabs,'overflow-x','auto');
      Array.prototype.forEach.call(tabs.children,function(t){
        if(t.classList.contains('hidden')||t.style.display==='none'){ return; }
        imp(t,'flex','1 1 0'); imp(t,'min-width','0'); imp(t,'background','transparent');
        imp(t,'background-image','none'); imp(t,'border','0');
        imp(t,'border-bottom','2px solid transparent'); imp(t,'border-radius','0');
        imp(t,'box-shadow','none'); imp(t,'font-weight','700'); imp(t,'font-size','11.5px');
        imp(t,'padding','11px 2px'); imp(t,'white-space','nowrap'); imp(t,'text-align','center');
        var on=t.classList.contains('on');
        imp(t,'color',on?'#7c3aed':'#6b6480');
        imp(t,'-webkit-text-fill-color',on?'#7c3aed':'#6b6480');
        if(on) imp(t,'border-bottom-color','#7c3aed');
      });
    }
    // 4) شريط XP جوه الغلاف مش مقصوص
    var prog=top.querySelector('.profprog'); if(prog){ imp(prog,'position','relative'); imp(prog,'z-index','2');
      imp(prog,'background','transparent'); imp(prog,'background-color','transparent'); imp(prog,'border','0'); imp(prog,'box-shadow','none');
      Array.prototype.forEach.call(prog.querySelectorAll('*'),function(e){ imp(e,'background','transparent'); imp(e,'background-color','transparent'); imp(e,'border','0'); imp(e,'box-shadow','none'); imp(e,'color','#fff'); imp(e,'-webkit-text-fill-color','#fff'); });
      imp(prog,'color','#fff'); imp(prog,'-webkit-text-fill-color','#fff');
    }
    var bar=top.querySelector('.profbar'); if(bar){ imp(bar,'position','relative'); imp(bar,'z-index','2'); }
    var xpl=document.getElementById('profXpLabel'); if(xpl){ imp(xpl,'display','block'); imp(xpl,'position','relative'); imp(xpl,'z-index','2'); imp(xpl,'margin','6px 0 0'); }
  }
  function pinTabs(){
    try{var _s53=document.getElementById('__cfV53css'); if(_s53&&_s53.parentNode){_s53.parentNode.appendChild(_s53);} }catch(e){}
    var tabs=document.getElementById('profTabs'); if(!tabs) return;
    try{
      if((tabs.style.backgroundColor||'')!=='rgba(0, 0, 0, 0)'){ imp(tabs,'background-color','transparent'); }
      imp(tabs,'background-image','none'); imp(tabs,'border-radius','0');
      imp(tabs,'padding','0 4px'); imp(tabs,'margin','8px 0 0');
      Array.prototype.forEach.call(tabs.children,function(t){
        if(t.classList.contains('hidden')) return;
        var on=t.classList.contains('on');
        var want=on?'#ffffff':'rgba(255,255,255,.75)';
        if((t.style.color||'')!==want){ imp(t,'color',want); imp(t,'-webkit-text-fill-color',want); }
        imp(t,'background-color','transparent'); imp(t,'background-image','none');
      });
      if(!tabs.__cfPin){ tabs.__cfPin=1;
        try{ new MutationObserver(function(){ pinTabs(); }).observe(tabs,{attributes:true,attributeFilter:['style','class'],subtree:true}); }catch(e){} }
    }catch(e){}
  }
  window.__cfProfile=styleProfile;
  styleProfile(); pinTabs();
  [200,600,1400,2600].forEach(function(t){ setTimeout(function(){ styleProfile(); pinTabs(); },t); });
  window.addEventListener('click',function(){ setTimeout(styleProfile,400); },true);
  try{
    var st=document.createElement('style'); st.id='__cfV53css';
    st.textContent='#sheetProfile .panel.glass,#sheetProfile .panel{background:#161a26!important;background-image:linear-gradient(180deg,#161a26,#0f1115)!important}'+
      '#sheetProfile .phead h3{color:#fff!important;-webkit-text-fill-color:#fff!important}'+
      '#sheetProfile .phead .x svg,#sheetProfile .phead .x svg *{stroke:#fff!important;color:#fff!important;opacity:1!important}'+
      '#profTop{overflow:visible!important}'+
      '#profTabs{background:transparent!important}'+
      '#sheetProfile #profTabs button[data-ptab="gifts"],#sheetProfile #profTabs #thTabBtn{display:none!important}'+
      '#sheetProfile [data-psec="gifts"]{display:none!important}'+
      'html body #sheetProfile [data-psec="info"] .ptile,html body #sheetProfile [data-psec="info"] .kv,html body #sheetProfile .prow,html body #sheetProfile .adminsec{background:transparent!important;background-image:none!important;box-shadow:none!important;border:0!important;border-bottom:1px solid rgba(255,255,255,.14)!important}'+
      '#sheetProfile .ptiles > *, #sheetProfile #profStats > div, html[data-theme="dark"] #profDetails .kv, html[data-theme="dark"] #profStats .ptile, #profDetails .kv, #profStats .ptile, #sheetProfile .adminsec .ptile{background:transparent!important;background-image:none!important;box-shadow:none!important;border:0!important;border-bottom:1px solid rgba(255,255,255,.14)!important}'+
      'html body #sheetProfile [data-psec="info"] .ptile:last-child,html body #sheetProfile [data-psec="info"] .kv:last-child{border-bottom:0!important}'+
      'html body #sheetProfile .phead button svg,html body #sheetProfile .phead button svg *{stroke:#fff!important;color:#fff!important;fill:#fff!important;opacity:1!important}'+
      '#sheetProfile [data-psec="info"] .kv,#sheetProfile [data-psec="info"] .ptile,#sheetProfile .adminsec,#sheetProfile .prow{background:transparent!important;background-image:none!important;border-color:rgba(255,255,255,.14)!important;box-shadow:none!important}'+
      '#sheetProfile [data-psec="info"] .kv b,#sheetProfile [data-psec="info"] .kv span,#sheetProfile [data-psec="info"] .ptile b,#sheetProfile [data-psec="info"] .ptile span,#sheetProfile .sec h4,#sheetProfile .adminsec label{color:#fff!important;-webkit-text-fill-color:#fff!important}';
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}
})();

/* ===== v56: الخاص — مفيش zoom/scale وقت الفتح، ولا أي حركة على الصفوف ===== */
(function(){
  if(window.__cfV56) return; window.__cfV56=1;
  try{
    var st=document.createElement('style'); st.id='__cfV56css';
    st.textContent=[
      '#sheetDM,#sheetDM .panel,#sheetDM .dm-panel,#sheetDM .dm-head,#dmList,#dmList .m,#dmList .m .bub,#dmList .m .bub *{',
      'animation:none!important;transform:none!important;will-change:auto!important}',
      '#sheetDM,#sheetDM .panel,#sheetDM .dm-panel{transition:opacity .15s ease!important}',
      '#dmList,#dmList .m,#dmList .m .bub{transition:none!important}',
      '#sheetDM.dm-full .panel,#sheetDM .panel.dm-full{animation:none!important;transform:none!important}'
    ].join('');
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}
  // أي keyframes/transform inline بيتحط بعد الفتح يتشال فورًا
  function scrub(){
    var s=document.getElementById('sheetDM'); if(!s) return;
    [s, s.querySelector('.panel'), document.getElementById('dmList')].forEach(function(e){
      if(!e) return;
      try{ if(e.style.transform) e.style.setProperty('transform','none','important');
           if(e.style.animation) e.style.setProperty('animation','none','important'); }catch(_e){}
    });
    var rows=document.querySelectorAll('#dmList .m, #dmList .m .bub');
    for(var i=0;i<rows.length;i++){ try{
      if(rows[i].style.transform) rows[i].style.setProperty('transform','none','important');
      if(rows[i].style.animation) rows[i].style.setProperty('animation','none','important');
    }catch(_e){} }
  }
  window.__cfDmScrub=scrub;
  window.addEventListener('click',function(){ scrub(); setTimeout(scrub,40); setTimeout(scrub,160); setTimeout(scrub,400); },true);
  [100,300,800].forEach(function(t){ setTimeout(scrub,t); });
})();

/* ===== v64: صف التابات = المعلومات · الأصدقاء · الصور بس ===== */
(function(){
  if(window.__cfV64) return; window.__cfV64=1;
  var DROP=['ثيمات','هدايا'];
  function prune(){
    var tabs=document.getElementById('profTabs'); if(!tabs) return;
    Array.prototype.forEach.call(tabs.children,function(t){
      var txt=(t.textContent||'').trim();
      if(DROP.indexOf(txt)>=0){ t.style.setProperty('display','none','important'); t.setAttribute('data-cf-removed','1');
        var key=t.getAttribute('data-ptab')||t.getAttribute('data-psec')||t.getAttribute('data-tab')||'';
        if(key){ var p=document.querySelector('#sheetProfile .adminsec[data-psec="'+key+'"]'); if(p) p.style.setProperty('display','none','important'); }
      }
    });
    // لوحة الهدايا/الثيمات لو مش مربوطة بـdata-ptab
    Array.prototype.forEach.call(document.querySelectorAll('#sheetProfile .adminsec[data-psec]'),function(sec){
      var k=(sec.getAttribute('data-psec')||'').toLowerCase();
      if(k.indexOf('gift')>=0||k.indexOf('them')>=0||k.indexOf('هداي')>=0||k.indexOf('ثيم')>=0){ sec.style.setProperty('display','none','important'); }
    });
  }
  window.__cfPruneTabs=prune;
  prune(); [300,900,1800].forEach(function(t){ setTimeout(prune,t); });
  window.addEventListener('click',function(){ setTimeout(prune,400); },true);
})();
/* ===== DM motion: kill the panel's width/height transition =====
   #sheetDM .dm-panel carries `transition: width .18s ease, height .18s ease`
   (app.c9ae04aa.css). The panel's content sets its size after first paint, so the
   transition turns that into a 180ms grow/shrink. CSS only, no JS, no DOM changes. */
(function () {
  var CSS = [
    '#sheetDM .dm-panel{transition:none!important}',
    '#sheetDM .panel{transition:none!important}',
    '#dmList .bub,#dmList .m .bub,#dmList .m.mine .bub{transition:none!important}',
    '#dmList .m .bub .acts{transition:opacity .15s!important}'
  ].join('');
  function add() {
    if (document.getElementById('__cfNoMotion')) return;
    var s = document.createElement('style');
    s.id = '__cfNoMotion';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();

/* ===== v79: شريط المايك جوه التخطيط + أيقونة المايك الجديدة + زرار ترس الغرفة ===== */
(function(){
  if(window.__cfV79) return; window.__cfV79=1;
  var CSS=[
    /* 1) شريط أدوات المايك ينزل تحت المايكات جوه التخطيط، من غير بلور ولا تعويم فوق الرسايل */
    "#micSeatsWrap#micSeatsWrap#micSeatsWrap{position:relative!important;top:auto!important;left:auto!important;right:auto!important;z-index:auto!important;",
    "background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important;border:0!important}",
    "#micSeatsWrap .micctl{padding:2px 0 6px!important;gap:10px!important;justify-content:center!important;background:transparent!important}",
    "#micSeatsWrap .micctl .micico{width:32px!important;height:32px!important;min-width:32px!important;background:rgba(139,92,246,.16)!important;",
    "border:1px solid rgba(139,92,246,.35)!important;color:inherit!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important}",
    "#micSeatsWrap .micctl .micico svg{width:16px!important;height:16px!important}",
    "html[data-theme=\"light\"] #micSeatsWrap .micctl .micico{background:rgba(23,20,35,.06)!important;border-color:rgba(23,20,35,.18)!important;color:#171423!important}",
    /* 2) صورة المايك الجديدة */
    "#micSeats .seat .mic-ico .mic-art{width:50px!important;height:50px!important;object-fit:contain!important;display:block!important;pointer-events:none!important}",
    "#micSeats .seat .mic-ico.hasav .mic-art{display:none!important}",
    "#micSeats .seat.speaking .mic-ico .mic-art{filter:drop-shadow(0 0 6px rgba(52,211,153,.6))!important}",
    /* 3) علامات الصوت المتحركة: بتظهر بس للمايك اللي بيتكلم، والحركة من --lvl بتاع التطبيق */
    "#micSeats .seat .meq{display:flex!important;align-items:flex-end!important;justify-content:center!important;gap:2px!important;height:16px!important;margin-top:3px!important}",
    "#micSeats .seat .meq i{display:block!important;width:3px!important;border-radius:2px!important;background:var(--ok)!important;",
    "opacity:.32!important;height:4px!important;transition:height .12s linear,opacity .2s ease!important}",
    "#micSeats .seat.speaking .meq i{opacity:1!important}",
    "#micSeats .seat .meq i:nth-child(1){height:calc(3px + var(--lvl,0)*13px)!important}",
    "#micSeats .seat .meq i:nth-child(2){height:calc(3px + var(--lvl2,0)*13px)!important}",
    "#micSeats .seat .meq i:nth-child(3){height:calc(3px + var(--lvl3,0)*13px)!important}",
    "#micSeats .seat .meq i:nth-child(4){height:calc(3px + var(--lvl2,0)*11px)!important}",
    "#micSeats .seat .meq i:nth-child(5){height:calc(3px + var(--lvl,0)*9px)!important}",
    /* 4) ترس إعدادات الغرفة: ثابت جوه الصف مهما كان عرضه، ومش بيزحم الاسم */
    "#roomsList .roomitem{padding-inline-end:40px!important}",
    "#roomsList .roomitem .rset-gear{position:absolute!important;inset-inline-end:4px!important;top:50%!important;transform:translateY(-50%)!important;",
    "width:32px!important;height:32px!important;display:grid!important;place-items:center!important;border-radius:50%!important;",
    "background:rgba(139,92,246,.18)!important;border:1px solid rgba(139,92,246,.35)!important;color:inherit!important;cursor:pointer!important;z-index:3!important}",
    "#roomsList .roomitem .rset-gear svg{width:16px!important;height:16px!important;pointer-events:none!important}",
    "html[data-theme=\"light\"] #roomsList .roomitem .rset-gear{background:rgba(23,20,35,.06)!important;border-color:rgba(23,20,35,.16)!important}"
  ].join("");
  try{ var st=document.createElement("style"); st.id="__cfV79css"; st.textContent=CSS;
    (document.head||document.documentElement).appendChild(st); }catch(e){}
})();
