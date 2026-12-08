# Промты: интерфейс и карта — фон страницы, свиток, дневник, карты

Обновлено 8 декабря 2026. Общие куски промта (`CONTEXT`, `STYLE A/B/C`, `NEGATIVE`) и правила — в `README.md`. Список того, что осталось заказать по всем файлам, — там же.

**Что дозаказать:**
1. **Страницы дневника по эпохе** (раздел 4д, v2): бумага, пергамент, папирус, кожа, по желанию деревянная дощечка — пять отдельных картинок.
2. **Иллюстрированная карта главного экрана** (раздел 6) — по желанию: сейчас на главном экране панорама `home_pano`.

Сделано 8 декабря: страница путевого дневника и украшения к ней (4д), карточки земель для окна покупки карты (5.2).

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

## 4д. Страница путевого дневника — v1 в игре (8 декабря), v2 по эпохе: заказать

**Зачем.** Свиток (4г) оставляем для исторических сводок и справок. А то, что купец узнаёт в пути сам (встречный караван, рассказы, слухи, заметки о спутниках), показываем как запись в дневнике.

**v1 (сейчас в игре, для тестов):** лист тряпичной бумаги с кожаным корешком — `assets/ui/diary_page.webp`, исходник `assets/source/ui/diary_page.png`. Украшения к записям (печать, верблюд, карта, мешочек, перо, цветок) — `assets/ui/doodle_*.webp`, остаются и в v2.

**v2 — по эпохе и по народу купца.** Дневник пишет сам игрок, поэтому материал зависит от его народа. Около 750 года писали так (источники — в `fact-registry.md`, раздел «На чём писали около 750 года»):

| Материал | Кому в игре | Почему |
|---|---|---|
| **Бумага** | ханец, согдиец, сак, тюрк, еврей | В Китае и Тариме пишут на бумаге; согдийские документы с горы Муг — в основном на бумаге, для согдийцев это «престижный» материал; хотанские документы — в основном на бумаге; еврейское письмо из Дандан-Уйлика (VIII в.) — на бумаге. Тюркские рукописи сохранились только с IX в., но тоже на бумаге — для тюрка это допущение. |
| **Пергамент** | ромей, арамей | У ромеев после арабского завоевания Египта папируса мало, пишут на пергаменте; греческие бумажные документы появляются только в XI в. Сирийские книги — на пергаменте. |
| **Папирус** | араб | Канцелярия Омейядов предпочитала папирус; бумага в Багдаде упоминается с 754–755 г., мельницы — с 794–795 г., то есть в 750 году у араба ещё папирус или пергамент. |
| **Кожа** | перс | Среднеперсидские письма и хозяйственные документы VII–VIII вв. — на коже, пергаменте и льне; бактрийские документы севернее — тоже в основном на коже, с глиняной печатью на шнуре. |
| **Деревянная дощечка** | кучанец (по желанию; иначе бумага) | В Куче писали и на бумаге, и на деревянных дощечках: на дощечках — договоры, хозяйственные записи, караванные пропуска. |

**Общее для всех листов v2 (чтобы подставлялись одним стилем):** холст 1024 × 1280, портрет. Поле под текст — в середине, около 76% ширины и 78% высоты, с ровными полями со всех сторон; в поле нет линий, букв, рисунков. Материал занимает почти весь холст; вокруг — плоский зелёный. В конец каждого промта добавьте хвост `BACKGROUND` из `README.md`.

**4д.1 Бумага (ханец, согдиец, сак, тюрк, еврей)**
```
One game UI asset, a single loose sheet of 8th-century Central Asian handmade paper seen straight on, portrait 1024x1280, on a flat pure #00FF00 background. Thin beige-cream hemp and mulberry-bark paper with visible fibres and very faint laid and chain lines from the paper mould, slightly uneven thickness, soft frayed and torn edges, two gentle fold creases where the sheet was once folded like a letter, a small faded red square seal impression in one corner, a few tiny ink spots near the edge. The centre is a large clean empty writing area of about 76 percent of the width and 78 percent of the height, with NO lines, NO text, NO letters, NO drawings in it. Painterly gouache, warm cream palette, soft brush texture, gentle edge shading, flat orthographic front view, no cast shadow outside the sheet. Avoid: no printed lines, no notebook, no spiral binding, no modern paper, no pen, no frame, no text.
```

**4д.2 Пергамент (ромей, арамей)**
```
One game UI asset, a single leaf of 8th-century Byzantine parchment seen straight on, portrait 1024x1280, on a flat pure #00FF00 background. Cream to pale ivory animal-skin parchment, slightly translucent, with faint hair-follicle dots on one side, uneven thickness, gently cockled wavy edges, a natural irregular edge on one side where the skin ended, a small round hole in the skin neatly sewn shut with fine thread, a row of tiny pricking holes down the outer margin. The centre is a large clean empty writing area of about 76 percent of the width and 78 percent of the height, with NO ruled lines, NO text, NO letters, NO drawings in it. Painterly gouache, warm ivory palette, soft brush texture, gentle edge shading, flat orthographic front view, no cast shadow outside the leaf. Avoid: no paper texture, no binding, no illuminated initials, no gold, no pen, no frame, no text.
```

**4д.3 Папирус (араб)**
```
One game UI asset, a single sheet of papyrus seen straight on, portrait 1024x1280, on a flat pure #00FF00 background. Light straw and honey coloured papyrus with clearly visible crossed plant fibres, horizontal strips laid over vertical strips, one slightly darker vertical seam where two sheets were glued together, frayed broken edges with a few small missing chips, a couple of tiny worm holes near the border. The centre is a large clean empty writing area of about 76 percent of the width and 78 percent of the height, with NO text, NO letters, NO drawings in it; the fibre texture there stays subtle and light so dark ink would read clearly. Painterly gouache, warm straw palette, soft brush texture, gentle edge shading, flat orthographic front view, no cast shadow outside the sheet. Avoid: no Egyptian hieroglyphs, no paintings, no scroll rods, no pen, no frame, no text.
```

**4д.4 Кожа (перс)**
```
One game UI asset, a single piece of thin tanned leather prepared for writing, seen straight on, portrait 1024x1280, on a flat pure #00FF00 background. Light ochre to pale tan smooth leather, slightly darker and rougher near the edges, irregular rounded outline following the shape of the hide rather than a perfect rectangle, a small slit near the bottom edge with a short twisted cord passing through it and a small round clay seal on the cord. The centre is a large clean empty writing area of about 76 percent of the width and 78 percent of the height, smooth and light enough for dark ink, with NO text, NO letters, NO drawings in it. Painterly gouache, warm tan palette, soft brush texture, gentle edge shading, flat orthographic front view, no cast shadow outside the leather. Avoid: no stitching around the border, no book cover, no tooled ornament, no fur, no pen, no frame, no text.
```

**4д.5 Деревянная дощечка (кучанец, по желанию)**
```
One game UI asset, a single thin wooden writing board seen straight on, portrait 1024x1280, on a flat pure #00FF00 background. Light pale poplar wood, smoothed and planed, subtle straight grain, slightly rounded corners, a short handle-like tongue at the top with a drilled string hole and a loop of old cord, a shallow square socket near the top edge for a clay seal, faint traces of earlier washed-off writing. The centre is a large clean empty writing area of about 76 percent of the width and 74 percent of the height, very light and even so dark ink would read clearly, with NO text, NO letters, NO drawings in it. Painterly gouache, pale warm wood palette, soft brush texture, gentle edge shading, flat orthographic front view, no cast shadow outside the board. Avoid: no carved patterns, no metal fittings, no slate, no chalk, no pen, no frame, no text.
```

**Файлы:** `assets/source/ui/diary_paper.png`, `diary_parchment.png`, `diary_papyrus.png`, `diary_leather.png`, `diary_wood.png`. Пока какого-то листа нет, у этого народа остаётся v1.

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

### 5.2 Карточка-свиток земли (окно покупки карты) — ✅ в игре (8 декабря)
```
Decorative old hand-drawn map fragment on worn parchment for the region of [LAND], as a merchant would buy it in a
bazaar in 750 CE: torn uneven edges, faded ink, tiny drawn mountains, rivers and a few oasis symbols, a small drawn
camel caravan, only illegible decorative script marks, no readable text, no compass rose with letters,
solid flat background colour #00ff00 around the parchment, 1024x768.
```
`[LAND]`: I `the Gansu corridor and Chang'an`; II `the Tarim Basin oases`; III `Semirechye, Fergana and Sogdiana`; IV `Khorasan`; V `the Iranian plateau (Jibal)`; VI `Mesopotamia`; VII `Syria`; VIII `Anatolia and Constantinople`.


### 5.3 Фрагменты земель, крупно — нужно (8 декабря)

**Зачем.** Цельная карта в игре нигде не видна, поэтому каждую землю показываем отдельным фрагментом хорошего качества: в окне покупки карты, в канцелярии и в путевых записках. Города, дороги и подписи я наложу сверху сам — на картинке их быть не должно.

**Один промт — одна земля — один файл.** Холст 1536 × 1024. Подставьте в шаблон строку земли из таблицы.

| № | Земля | Файл | Строка `[LAND]` |
|---|---|---|---|
| I | Врата Поднебесной | `land_big_1.png` | `the Gansu (Hexi) corridor: a long green strip of irrigated oases and fields between the snowy Qilian mountains in the south and the Gobi desert in the north, the loess hills and the Wei river valley in the east, the Great Wall line as a faint earthen rampart` |
| II | Ожерелье оазисов | `land_big_2.png` | `the Tarim basin: the vast yellow Taklamakan sand sea in the centre, a ring of small green oases along its northern and southern edges, the Tianshan range in the north, the Kunlun range in the south, dry river beds fading into the sand, the salt marsh of Lop Nur in the east` |
| III | Согдийские сады | `land_big_3.png` | `Sogdiana and Fergana: green river valleys of the Zarafshan and Syr Darya with orchards, vineyards and canals, the Fergana valley ringed by mountains, the steppe of Chach to the north, the Kyzylkum desert to the west` |
| IV | Хорасан | `land_big_4.png` | `Khorasan: the Amu Darya river with its crossing, the Karakum desert, the oasis of Merv on the Murghab river delta, dry foothills and the Kopet Dag range to the south` |
| V | Нагорье Джибаль | `land_big_5.png` | `the Iranian plateau (Jibal): the Alborz mountains, high brown plateau with salt deserts, the Zagros ranges in the west with green valleys and passes` |
| VI | Междуречье | `land_big_6.png` | `Mesopotamia: the Tigris and Euphrates rivers, a dense web of irrigation canals and palm groves, wide marshes in the south, the flat alluvial plain, the edge of the Syrian desert to the west` |
| VII | Шам | `land_big_7.png` | `Syria: the Euphrates bend, the steppe and the Syrian desert, the Orontes valley, olive groves, the Lebanon mountains and the blue coast of the Mediterranean in the west` |
| VIII | Рум | `land_big_8.png` | `Anatolia: the high central plateau with dry steppe and salt lake, the Taurus mountains in the south, green hills and forests in the north-west, the Sea of Marmara and the Bosphorus strait with the Black Sea beyond` |

```
One game asset: a single fragment of an old hand-painted map of [LAND], as a merchant would buy it in a bazaar in 750 CE, seen from straight above. Landscape canvas 1536x1024.

THE FRAGMENT: one piece of thick aged parchment that fills about 85 percent of the canvas. Its edges are torn, uneven and BURNT: charred dark-brown and black rims, small scorched holes and curled singed corners, a few soot stains near the edges. Inside, the parchment is warm and readable: soft cream and ochre with faint stains.

THE MAP ON IT: hand-painted terrain only, rich and detailed, in the style of a beautiful old travel map: painted mountain ranges with small shaded peaks, rivers and lakes in faded blue ink, deserts as stippled ochre sand with tiny dunes, green oases and fields as small painted patches, steppe as light olive washes. Keep plenty of calm open space for labels and routes that will be added later.

DO NOT DRAW: cities, towns, buildings, roads, routes, dotted lines, arrows, caravans, people, animals, compass rose, scale bar, borders between countries, legend, cartouche, letters, numbers, words, readable or fake writing, frame.

STYLE: painterly gouache and ink on parchment, soft brush texture, muted warm palette (cream, ochre, sienna, sage green, dusty blue), crisp detail that stays clear when shown at 800 px wide.

BACKGROUND: around the parchment one flat solid pure chroma-key green #00FF00, filling the canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green.
```

**Файлы:** `assets/source/map/land_big_1.png` … `land_big_8.png`. Пока какого-то нет, в игре остаётся нынешняя карточка-свиток (5.2).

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
