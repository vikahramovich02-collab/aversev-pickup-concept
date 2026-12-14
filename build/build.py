import re,os
B=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(B)
rd=lambda f: open(os.path.join(B,f),encoding='utf8').read()
head=rd('_head.html'); header=rd('_header.html'); crumbs=rd('_crumbs.html'); side=rd('_side.html'); footer=rd('_footer.html'); content=rd('content.html')
header=re.sub(r'srcset="/(local|upload)',r'srcset="aversev/\1',header); footer=re.sub(r'srcset="/(local|upload)',r'srcset="aversev/\1',footer)
# хлебные крошки: Главная < Покупателю < Доставка < Самовывоз...
last=re.search(r'<li class="breadcrumbs__item" itemprop="itemListElement" itemscope="itemscope" itemtype="https://schema.org/ListItem"><span itemprop="name">Программа лояльности</span>.*?</li>',crumbs,re.S)
li_link='<li class="breadcrumbs__item"><a class="link" href="#partners"><span>Доставка</span></a></li><li class="breadcrumbs__item"><span itemprop="name">Самовывоз из магазинов партнёров</span></li>'
crumbs=crumbs.replace(last.group(0),li_link)
# сайдбар: активна «Доставка»
side=side.replace('<li class="account-page-menu__item active"><a aria-current="page">Программа лояльности</a></li>','<li class="account-page-menu__item "><a>Программа лояльности</a></li>')
side=side.replace('<li class="account-page-menu__item "><a href="/pokupatelyu/dostavka/">Доставка</a></li>','<li class="account-page-menu__item active"><a aria-current="page">Доставка</a></li>')
# ссылки на настоящий сайт — гасим, чтобы прототип не уводил
kill=lambda x: re.sub(r'href="/[^"]*"','href="javascript:void(0)"',x)
header,side,footer=kill(header),kill(side),kill(footer)
crumbs=re.sub(r'href="/[^"#]*"','href="javascript:void(0)"',crumbs)
html=f'''<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Концепт: самовывоз из магазинов партнёров · тестовое задание</title>
{head}
<link rel="stylesheet" href="css/ext.css">
<script>if(location.hash.includes('figmacapture')){{const s=document.createElement('script');s.src='https://mcp.figma.com/mcp/html-to-design/capture.js';s.async=true;document.head.appendChild(s);}}</script>
</head>
<body>
<div class="concept-bar">Тестовое UX/UI · не официальный сайт<span class="cb-long"> · данные тестовые</span> · <a href="deck.html">Презентация</a> · <a href="https://www.figma.com/design/SIuxbOGS3jtoNVznhxbRhZ" target="_blank" rel="noopener">Figma</a></div>
<div class="overlay js-overlay"></div><div class="main-body">
{header}
<main class="main-content account info-page delivery-page">{crumbs}{side}<div class="col-9">{content}</div></div></div></main>
{footer}
</div>
<script src="js/data.js"></script>
<script src="js/app.js"></script>
</body>
</html>'''
open(os.path.join(R,'index.html'),'w',encoding='utf8').write(html)
print('ok',len(html))
