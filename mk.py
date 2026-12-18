BASE="https://mohamed-ali999.github.io/"
SITE="شات قروب العواطلية"
NAV=[("عن الموقع","about.html"),("إزاي تسجل","how-to-join.html"),("الأسئلة الشائعة","faq.html"),("قوانين الشات","rules.html"),("الغرف","rooms.html"),("مقالات","articles.html")]
FOOT=[("عن الموقع","about.html"),("إزاي تسجل وتدخل","how-to-join.html"),("الأسئلة الشائعة","faq.html"),("قوانين الشات","rules.html"),
      ("سياسة الخصوصية","privacy.html"),("الغرف العامة","rooms.html"),("مقالات ونصايح","articles.html")]
def layout(slug,title,desc,body,head=""):
    nav="".join('<a href="%s"%s>%s</a>'% (h,' class="hide-m"' if t in ("الغرف","مقالات") else "",t) for t,h in NAV)
    foot="".join('<li><a href="%s">%s</a></li>'%(h,t) for t,h in FOOT)
    url=BASE+slug
    return """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>%(title)s</title>
<meta name="description" content="%(desc)s">
<link rel="canonical" href="%(url)s">
<meta name="theme-color" content="#12101a">
<meta property="og:type" content="website">
<meta property="og:site_name" content="%(site)s">
<meta property="og:locale" content="ar_AR">
<meta property="og:title" content="%(title)s">
<meta property="og:description" content="%(desc)s">
<meta property="og:url" content="%(url)s">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="%(title)s">
<meta name="twitter:description" content="%(desc)s">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="stylesheet" href="content.css">
%(head)s
</head>
<body>
<header class="site"><div class="in">
  <a class="brand" href="./"><span class="dot">💬</span>%(site)s</a>
  <nav class="top">%(nav)s<a class="cta" href="./">ادخل الشات</a></nav>
</div></header>
<main class="wrap">
%(body)s
</main>
<footer class="site"><div class="in">
  <div><h4>%(site)s</h4><ul><li><a href="./">الصفحة الرئيسية</a></li>%(foot)s</ul></div>
  <div><h4>عن الموقع</h4><p style="color:#a79fc0;margin:0;font-size:13.5px">شات عربي مجاني يفتح من المتصفح على الموبايل والكمبيوتر من غير تحميل. غرف دردشة، مايك، هدايا، وألعاب.</p></div>
  <div><h4>ملاحظة</h4><p style="color:#a79fc0;margin:0;font-size:13.5px">الموقع مش مسؤول عن كلام الأعضاء في الغرف. اقرأ <a href="rules.html">قوانين الشات</a> قبل المشاركة.</p></div>
</div>
<div class="copy">© 2026 %(site)s — كل الحقوق محفوظة.</div>
</footer>
</body>
</html>
""" % dict(title=title,desc=desc,url=url,site=SITE,nav=nav,foot=foot,body=body,head=head)
def write(slug,html):
    open("/tmp/r140/"+slug,"w",encoding="utf-8").write(html)
    print("wrote",slug,len(html))
