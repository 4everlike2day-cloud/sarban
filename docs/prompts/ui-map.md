# Промты: интерфейс и карта — фон страницы, свиток, дневник, карты

Обновлено 8 декабря 2026. Общие куски промта (`CONTEXT`, `STYLE A/B/C`, `NEGATIVE`) и правила — в `README.md`. Список того, что осталось заказать по всем файлам, — там же.

**Что дозаказать:**
1. **Страница путевого дневника** (раздел 4д) — для записей о встречных караванах и находках.
2. **Карточки-свитки земель** для окна покупки карты (раздел 5.2) — по желанию, сейчас окно без картинки.
3. **Иллюстрированная карта главного экрана** (раздел 6) — по желанию: сейчас на главном экране панорама `home_pano`.

Готово и в игре: фон страницы, свиток для окон событий, общая карта 750 года.

## 2. Фон страницы — ✅ сделан (v0.20.1)

Стоит «Караван под серпом луны» (`assets/scene/bg/page_night.webp`). Сверху лёгкая вуаль, книзу — темнее, там текст. Если понадобятся варианты по землям:

**Замеры:** 2560 × 1440 (16:9); на телефоне видна центральная полоса ~900 px. Интересное — в верхней половине, нижняя половина спокойная и тёмная. До 400 КБ в webp.
```
Wide panoramic landscape painting, Silk Road at blue hour, 8th century Central Asia. [LANDSCAPE]. Far on the horizon
a tiny silhouette of a Bactrian two-humped camel caravan, very small, in the upper third of the image. Painterly
gouache, soft brush texture, limited palette: deep navy #0e1b33, indigo, muted teal #43bcae, warm sand #c9a46a only
as a faint glow on the crests. Calm, low contrast, lots of empty sky, the lower half almost uniform and dark.
No people in foreground, no buildings in foreground. 16:9, 2560x1440.
```
`[LANDSCAPE]` для земель: I — `loess hills and the Great Wall beacon line`; II — `oasis poplars at the edge of the Taklamakan dunes`; III — `orchards and irrigation canals of Sogdiana under the Zeravshan mountains`; IV — `flat Karakum desert with a distant oasis`; V — `bare mountain ranges of the Iranian plateau`.

## 4г. Свиток для окон событий, справок и записок — ✅ в игре (v0.48.1)

**Зачем.** Свиток теперь открывается чаще: все события с исторической справкой, справки из подсказок, путевые записки и истории. Сейчас он нарисован кодом (бумага и две палки). Хочется настоящую картинку. Игра растягивает среднюю часть по высоте, а верхний и нижний край ставит как есть, поэтому нужны три файла: **верх, низ и бумага**. Один промт на один холст, три полосы друг под другом.

```
One game UI asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, separated by 60 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern).
Strip 1 (scroll_top, 1536x200): the top end of an old parchment scroll seen straight from the front, flat orthographic view:
a dark carved wooden rod with rounded knobs on both ends, the paper rolled around it forming a thick curl, slightly darker aged edges.
Strip 2 (scroll_paper, 1536x300): plain aged parchment texture, warm cream with faint fibres and soft stains, darker toward the left and right
edges, no text, no pattern; seamless tileable vertically (top edge continues the bottom edge).
Strip 3 (scroll_bottom, 1536x200): the bottom end of the same scroll: wooden rod with rounded knobs, paper rolled around it, a small shadow of the curl onto the paper above.
Painterly gouache, soft brush texture, muted warm palette matching an 8th-century Silk Road storybook. All three strips share the same width
and the same paper edges, so they join without a seam. No text, no letters, no seal, no frame, no ornament on the paper, no people.
```

**Проверка до отправки:** края бумаги у трёх полос на одних и тех же позициях, палки симметричны, в середине бумаги нет пятен и рисунка (на нём будет лежать текст). Файлы: `assets/ui/scroll_top.webp`, `scroll_paper.webp`, `scroll_bottom.webp`. Подключу, когда придут.

## 4д. Страница путевого дневника (v0.55) — новый холст

**Зачем.** Свиток (4г) оставляем для исторических сводок и справок. А то, что купец узнаёт в пути сам (встречный караван, рассказы, слухи, заметки о спутниках), показываем как запись в дневнике: другая бумага, другая рамка. Сейчас это временно сделано тем же свитком со светлой сепией и курсивом.

**Холст:** лист путевого дневника, 1024 × 1280 (портрет), одна картинка. Середина — чистое поле под текст (около 70% площади), без линий и надписей. Края рваные, на фоне `#00ff00`, чтобы я вырезал по контуру.
```
One game UI asset, a single page of a merchant's travel diary seen straight on, portrait 1024x1280, on a flat pure #00ff00 background. Slightly yellowed handmade rag paper with a torn irregular edge, a stitched or leather-tied spine strip on the left side, a few faint ink stains and a small coffee-coloured water ring in one corner, tiny pressed dried herb or leaf in a corner, a dried wax drop. The centre is a large clean empty writing area of about 70 percent of the page, with NO lines, NO text, NO letters, NO drawings in it. Painterly gouache, warm cream and sepia palette, soft brush texture, gentle edge shading, flat orthographic front view, no cast shadow outside the page. 8th-century Silk Road feel. Avoid: no printed lined notebook, no modern spiral binding, no pen, no inkwell, no text, no frame.
```

**Дополнительно (по желанию):** набор мелких украшений на `#00ff00` для заголовков записи: чернильная печать-тамга купца, мелкий верблюд, маленькая дорожная карта, мешочек с монетами, перо, засушенный цветок. Холст 1536 × 512, шесть предметов в ряд, зазоры не меньше 60 px.
```
One game UI asset sheet 1536x512 on a flat pure #00ff00 background: SIX tiny separate ink-and-wash doodle icons for a travel diary in one row, about 150x150 each, at least 60 px of flat #00ff00 between them: a merchant's seal stamp in red ink, a small bactrian camel, a miniature rolled route map, a small coin pouch, a quill feather, a pressed dried flower. Sepia ink drawing with a light wash of colour, hand-drawn, flat orthographic view, no text, no letters, no frame, no cast shadows.
```

**Файлы:** `assets/source/ui/diary_page.png`, `assets/source/ui/diary_doodles.png`.

## 5. Карта

### 5.1 Общая карта-основа — ✅ в игре (`assets/map/map_750_full.webp`)

Генераторы не понимают градусы, поэтому рамку задаём **картинкой-образцом** `assets/map/layout_reference_27-115_29-47.jpg` (image-to-image, высокая сила образца; Midjourney `--iw 2`). Размер 4400 × 900; если не выходит — три куска с перекрытием.
```
Repaint the attached reference map. KEEP THE EXACT SAME COMPOSITION, FRAME, PROPORTIONS AND POSITIONS of every sea,
lake, river, mountain range and desert as in the reference image. Do not zoom out, do not add land or sea beyond the
reference edges, do not move or rotate anything. Only improve the painting quality and detail.
Style: hand-painted watercolor atlas map, strict top-down flat view (no perspective, no tilt, no horizon), warm
parchment and dusty earth palette, soft blue water, snow-capped painted relief with gentle shading, green oasis
patches along rivers and at mountain foothills, calm historical mood. Very wide panoramic image, 4400x900.
From left to right: the Bosphorus and Sea of Marmara; Asia Minor and the eastern Mediterranean corner; Mesopotamia
with the Tigris and Euphrates and the tip of the Persian Gulf at the bottom edge; the Zagros and the Iranian plateau;
the whole Caspian Sea and the Aral Sea; Karakum and Kyzylkum with the Amu Darya and Syr Darya; the Pamir and the
Tian Shan; the oval Taklamakan in the Tarim Basin with Lop Nur; the Kunlun and Qilian ranges and Qinghai Lake;
the Hexi Corridor; the Yellow River with its Ordos loop and the Wei River valley at the right edge.
Lop Nur as a shallow salt lake with pale grey-blue water, white salt crust and reed marshes; Lake Bosten smaller,
further north-west. No labels, no text, no cities, no roads, no borders, no frame, no compass rose, no grid.
No Egypt, no Red Sea, no Arabian Peninsula, no India.
```

**Известные расхождения рисунка с географией** (в игре поправлено сдвигом значков, расстояния считаются по настоящим координатам): горы Копетдаг нарисованы севернее — Мерв сдвинут к северо-востоку; хребет у Рея проходит прямо по городу — Рей сдвинут к северо-востоку; Амударья у Амуля нарисована на ~1° севернее. При перерисовке дописать:
```
Kopet Dag range as a narrow ridge along the southern edge of the Karakum, Merv oasis clearly in flat desert north
of it; the Alborz as a ridge along the southern shore of the Caspian with a flat plain south of it; the Amu Darya
flowing north-west from the Pamir to the Aral Sea
```

### 5.2 Карточка-свиток земли (окно покупки карты)
```
Decorative old hand-drawn map fragment on worn parchment for the region of [LAND], as a merchant would buy it in a
bazaar in 750 CE: torn uneven edges, faded ink, tiny drawn mountains, rivers and a few oasis symbols, a small drawn
camel caravan, only illegible decorative script marks, no readable text, no compass rose with letters,
solid flat background colour #00ff00 around the parchment, 1024x768.
```
`[LAND]`: I `the Gansu corridor and Chang'an`; II `the Tarim Basin oases`; III `Semirechye, Fergana and Sogdiana`; IV `Khorasan`; V `the Iranian plateau (Jibal)`; VI `Mesopotamia`; VII `Syria`; VIII `Anatolia and Constantinople`.


## 6. Иллюстрированная карта для главного экрана (до начала игры)

**Зачем:** пока партия не начата, вместо игровой карты показывается красивая карта, которую интересно разглядывать. Она **не обязана быть точной по эпохе и не обязана быть игровой**: это заставка ко всей серии. Позже будут версии для других эпох, поэтому на этой нет примет одного года: ни армий, ни границ, ни дат.

**Образцы, которые прислал владелец (3 декабря 2026):** турецкая настенная карта «İpek Yolu» (крупные рисунки городов и сцен по полю, красная дорога, роза ветров, корабли); книжная карта с подписями земель и маленькими значками-достопримечательностями; советская карта-схема с караваном в рамке сверху; книжный разворот с драконом, слоном и людьми по краям. Общее у них: **пергаментный фон, яркая красная дорога, много маленьких сцен, которые хочется разглядывать**. Берём это, но без надписей (их генератор пишет с ошибками).

**Размеры:** компьютер — **3600 × 1200** (3 : 1); телефон — отдельная картинка **1800 × 1200** (3 : 2), где путь нарисован крупнее и ужат по ширине. В игру — webp 300–500 КБ, исходники в `assets/source/map/`.

**Свободные места:** снизу по центру — под кнопку «Скрыть карту» (полоса ~8 % высоты); **левый верхний угол** — спокойное поле пергамента под название игры (его наложу сам, см. ниже).

**Почему переписан (6 декабря 2026).** В прошлой версии промта стояли животные, люди, корабли, морской змей, лошади, рынки и десятки мелких сцен. Генератор рисовал лишние ноги и головы и корявые мелочи. Новый вид — **«рельефная карта-пейзаж»**: только крупные формы (моря, хребты, пустыни, реки) и **8 крупных построек-достопримечательностей**, каждая занимает не меньше 6 % ширины. Ни животных, ни людей, ни кораблей, ни мелких сцен. Дорогу рисуем одной линией; караван и значки добавлю кодом поверх.

**Промт (компьютер, 3600 × 1200):**
```
Pictorial relief map of the Great Silk Road across Eurasia, seen from high above at a slight angle like an old atlas plate,
from the Mediterranean and Constantinople on the left to Chang'an and the Yellow River on the right.
Very wide panoramic composition, 3:1, 3600x1200.
Style: hand-painted watercolour on warm aged parchment, soft ink outlines, large simple shapes, very few details,
calm and clean, like a decorative wall map.
Draw only BIG landscape forms: soft turquoise seas (Mediterranean, Black Sea, Caspian, Aral) with a few smooth wave lines;
wide painted mountain ranges as large rounded peaks with snow tops (Taurus, Zagros, Alborz, Pamir, Tian Shan, Kunlun, Qilian);
big ochre deserts with smooth dune lines (Karakum, Kyzylkum, Taklamakan); green river valleys (Tigris, Euphrates, Amu Darya,
Syr Darya, Yellow River) as simple winding bands; green oasis patches.
One thin red dashed road winds from west to east through the whole map.
Eight large simple landmark buildings along the road, each drawn big and clear, one building per place, nothing around them:
a great Byzantine domed church without towers (west), a tall Sasanian brick arch (Mesopotamia), a walled Iranian oasis city
with a plain gate (Khorasan), a Sogdian walled city with a citadel on a mound (Samarkand), a white Buddhist stupa
(Tarim Basin), a cliff with a few cave entrances (Dunhuang), a rammed-earth beacon tower, a Chinese city gate tower with
a double roof (Chang'an, east).
Leave the upper-left corner as calm empty parchment for a title, and keep a calm empty strip at the bottom centre.
Thin plain border.
No animals, no people, no ships, no boats, no camels, no horses, no creatures, no tents, no small scenes, no market,
no text, no letters, no labels, no numbers, no compass rose, no modern borders, no modern cities, no minarets, no blue tiled domes.
```

**Телефон (1800 × 1200):** тот же промт, но первую часть заменить на:
```
Pictorial relief map of the Great Silk Road from the Caspian Sea on the left to Chang'an on the right, seen from high above
at a slight angle, composition 3:2, 1800x1200, the route drawn large across the middle of the map, only six large landmark
buildings, even fewer details.
```

**Если и так появляются артефакты:** второй заход — карта **совсем без построек** (убрать абзац «Eight large simple landmark buildings…»), а достопримечательности я вставлю отдельными готовыми значками. Тогда у генератора остаются только рельеф, моря и дорога, и ошибиться почти нечему.

**Проверка до отправки:** нет животных, людей, кораблей; на дороге нет подписей и букв; на каждую постройку приходится одна картинка без соседних мелочей; угол под название пустой; снизу по центру спокойно; море и горы читаются при уменьшении до ширины 400 px.

**Название игры на карте.** Название лучше наложить шрифтом в игре, а не просить у генератора: так буквы будут ровными, а для других языков название поменяется само. Владелец предложил шрифт **Asia AS**. **К проверке:** у этого шрифта не указана лицензия (на сайтах-каталогах значится «No License Available»), поэтому для сайта его нельзя использовать, пока не найдётся автор и условия. Если лицензия разрешает веб-использование, нужен файл шрифта (`.ttf` или `.otf`) — подключу его только для заголовка. Название будет еле видным: цвет коричневых чернил, прозрачность около 35 %.
