# Промты: мелкая графика — иконки, логотип, спрайты

Обновлено 4 декабря 2026. Общие куски (`CONTEXT`, `STYLE B/C`, `NEGATIVE`) — в `README.md`.

## 1. Иконки интерфейса и товаров (стиль C)

**Где живут:** панель состояния, караван-сарай, базар, путевые записки. На экране 16–32 px на тёмно-синем фоне `#152847`: крупный силуэт, мало деталей.
**Файлы:** исходник 512 px → `assets/source/icons/set/<имя>.png`, в игру — `assets/icons/set/<имя>.webp` 128 px.
**Проверка:** уменьшить до 24 px — силуэт узнаётся? Контур и палитра как у соседних иконок? Объект смотрит вправо (кроме монеты и свитка).

Сборка промта: `STYLE C` + строка объекта из таблицы + `NEGATIVE` + для SD: `photo, 3D render, glossy, drop shadow, thin hairline outline, cartoon face`.

| Файл | Объект | Строка объекта | Статус |
|---|---|---|---|
| `camel` | верблюд | `Bactrian camel with TWO humps, side view facing right, standing, small saddle blanket` | ✅ |
| `donkey` | осёл | `small donkey, long ears, side view facing right, two small packs on the back` | ✅ |
| `yak` | як | `domestic yak with long shaggy dark coat and curved horns, side view facing right` | ✅ |
| `horse` | конь | `slender tall Fergana horse, side view facing right, no saddle, lifted head` | ✅ |
| `map` | карта земли | `rolled paper scroll half-open between two wooden rods, dotted route, two small mountains and an X mark` | ✅ |
| `coin` | серебро | `round silver coin with a square hole in the center (Tang kaiyuan tongbao style), slight tilt` | ✅ |
| `guard` | охрана | `crossed spear and round shield` | ✅ |
| `bale` | груз | `wrapped cloth bale tied with rope, slightly squashed` | ✅ |
| `waterskin` | запас | `full leather waterskin` | ✅ |
| `herbs` | здоровье | `small bundle of medicinal herbs tied with string` | ✅ (пока ещё и шафран) |
| `lamp` | усталость | `oil lamp with low flame` | ✅ (не используется) |
| `campfire` | дух каравана | `campfire with small flame and two sticks` | ✅ (не используется) |
| `cave` | тайное место | `small cave entrance in a rock with a winding path leading to it` | ✅ (для тайных мест) |
| `scroll`, `pouch`, `chest`, `bags` | запас под ачивки и итоги | — | ✅ (не используются) |
| `turq` | **бирюза** | — | **нужна** → холст 1.1, №12 |
| `saff` | **шафран** | — | есть (`herbs`) |

Товары (все ✅): шёлк — рулон узорной ткани (`silk`); бумага — стопка листов (`paper`); хлопок — свёрток ткани (`cotton`); нашатырь — горшок с белыми кристаллами (`naosha`); нефрит — зелёный камень (`jade`); серебряная утварь — слиток (`silver`); стекло — синий кувшин (`glass`); ладан — курильница (`incense`); лазурит — синий камень (`lapis`).

### 1.1 Иконки товаров — одним холстом 5×5 (экономия лимитов)

Один промт — 25 иконок на одном изображении сеткой 5×5: все товары v0.28, у которых ещё нет иконки, и две пасхалки. Порядок важен: по нему я пойму, где какая, и вырежу сам. Уже есть иконки: шёлк, бумага, ткани (cotton), нашатырь, нефрит, кони, серебро, стекло, ладан, лазурит, шафран (herbs), медные светильники (lamp). Файл: `atlas_goods.png`. Статус: **нужен**.

Если генератор путает порядок или рисует меньше 25 — попросите ещё раз; если стабильно плохо, разобью на два холста 4×4.

| № | Товар | Имя в игре |
|---|---|---|
| 1 | Бронзовые зеркала | `mirror` |
| 2 | Танская керамика | `tceram` |
| 3 | Камфора | `camphor` |
| 4 | Агаровое дерево | `agar` |
| 5 | Красители | `dyes` |
| 6 | Вино | `wine` |
| 7 | Мускус | `musk` |
| 8 | Ковры | `carpet` |
| 9 | Меха | `fur` |
| 10 | Согдийский шёлк | `sogsilk` |
| 11 | Мульхам | `mulham` |
| 12 | Бирюза | `turq` |
| 13 | Диба (парча) | `dibaj` |
| 14 | Финики | `dates` |
| 15 | Жемчуг | `pearls` |
| 16 | Амбра | `amber` |
| 17 | Раккская керамика | `ceramics` |
| 18 | Мыло | `oil` |
| 19 | Папирус | `papyrus` |
| 20 | Кораллы | `coral` |
| 21 | Льняные ткани | `linen` |
| 22 | Мирра | `myrrh` |
| 23 | Ромейский шёлк | `bsilk` |
| 24 | Огненная ткань (пасхалка) | `firecloth` |
| 25 | Яйцо феникса (пасхалка) | `phoenix` |

```
ICON ATLAS for a browser game: ONE image that contains 25 DIFFERENT separate game icons, each one alone in its own cell. Not a scene, not a poster: I will cut the icons apart myself.

LAYOUT: a grid of 5 columns x 5 rows, read left to right, top to bottom. Each icon is centred in its own invisible square cell of equal size and fills about 75% of it, with clear empty space around; nothing touches or crosses into a neighbouring cell. Canvas 2048x2048 (square).

THE 25 ICONS, in this order:
1. round bronze mirror with a decorated back and a central knob
2. Tang sancai glazed jar with dripping green, amber and cream glaze
3. small heap of white camphor crystals in a little wooden box
4. two dark resinous agarwood chips with a thin curl of fragrant smoke
5. three small clay bowls with red, blue and yellow dye powder
6. clay wine amphora with a stopper and a small cup
7. small round musk pod next to a tiny closed lidded jar
8. rolled wool carpet with a simple geometric border, partly unrolled
9. bundle of dark brown furs (sable pelts) tied with a cord
10. folded bolt of golden-yellow silk with a pearl-roundel pattern (Sogdian style)
11. folded bolt of fabric with silk stripes on cotton, soft lilac and cream
12. a few raw sky-blue turquoise nuggets with dark matrix veins on a small cloth
13. folded bolt of heavy gold brocade with a woven pattern
14. bunch of brown dates on a small palm-leaf mat
15. a few white pearls in an open oyster shell
16. waxy grey-amber lump of ambergris on a scrap of cloth
17. turquoise-green glazed clay bowl
18. stack of three olive-green soap bars with stamped marks
19. tied bundle of papyrus sheets with a reed pen
20. branch of red coral
21. folded bolt of plain natural-beige linen cloth tied with a cord
22. small heap of reddish-brown myrrh resin drops in a little dish
23. folded bolt of purple silk with a small golden pattern (Byzantine style)
24. folded white cloth lying in small orange flames, unburnt
25. large cream-coloured egg on a small felt nest, faint golden glow

STYLE: flat vector game UI icons. Solid fills with 2-3 soft tones, one bold dark-brown outline (#2a1a10) of equal width (about 6% of an icon), rounded line ends. Warm earth palette: sand #c9a46a, ochre #d97f4b, terracotta #b5553c, dark brown #2a1a10, cream #f3e8d0, at most one accent colour per icon. Each icon must stay readable at 24 px. All 25 icons share one style, one outline width and one light direction.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere - no gradient, no texture, no checkerboard pattern.

Do NOT draw: numbers, captions, letters, text, grid lines, cell borders, a frame around the image, a watermark, shadows, photo or 3D render look, gloss.
```

### 1.2 Иконки дорожной сумки — одним холстом 3×3 — ✅ готово, в игре (v0.57)

Сумка в панели каравана. Уже есть: карты (`map`), огненная ткань, яйцо феникса, мешочек (`pouch`). Пока иконок ниже нет, вместо гуосо, писем, поручения и грамоты показывается свиток (`scroll`) или бумага (`paper`).

Слоты в сумке собраны в группы: все карты — один слот «Карты · N», все письма к общинам — один слот «Письма · N». Поэтому для писем две иконки: одно письмо и связка писем.

| № | Предмет | Имя файла | Где в игре |
|---|---|---|---|
| 1 | Гуосо — танский пропуск | `guosuo` | слот «Гуосо» |
| 2 | Письмо к общине (одно) | `letter` | слот «Письмо · город» |
| 3 | Связка писем | `letters` | слот «Письма · N» |
| 4 | Поручение канцелярии | `order` | слот «Поручение · 5/13» |
| 5 | Торговая грамота | `charter` | слот «Торговая грамота» |
| 6 | Путевой дневник | `diary` | запас: записи о встречных караванах |
| 7 | Глиняная табличка с надписью | `tablet` | запас |
| 8 | Бронзовая статуэтка | `statuette` | запас |
| 9 | Печать-тамга купца | `seal` | запас |

```
ICON ATLAS for a browser game: ONE image that contains 9 DIFFERENT separate game icons, each one alone in its own cell. Not a scene, not a poster: I will cut the icons apart myself.

LAYOUT: a grid of 3 columns x 3 rows, read left to right, top to bottom. Each icon is centred in its own invisible square cell of equal size and fills about 75% of it, with clear empty space around; nothing touches or crosses into a neighbouring cell. Canvas 1536x1536 (square).

THE 9 ICONS, in this order:
1. a Tang Chinese travel permit: a sheet of pale paper with vertical columns of tiny black brush marks (not readable letters) and a square red seal stamp
2. one folded letter tied with a thin cord and closed with a round dark-red wax seal
3. a bundle of four or five folded letters of slightly different sizes, stacked and tied together crosswise with one cord, two small wax seals visible
4. an official order: a rolled paper scroll half unrolled, tied with a red silk ribbon, a hanging square red seal on a cord
5. a trade charter: a flat rectangular sheet of thick cream paper with a gold-ochre border and a large round red seal in the lower corner, a small bronze tag on a cord
6. a travel diary: a small closed book bound in worn brown leather, tied with a leather strap, a few loose page edges sticking out, a dried leaf tucked in
7. a small rectangular clay tablet with rows of tiny incised marks (not readable letters), one corner chipped
8. a small bronze statuette of a seated figure with a green patina
9. a merchant's seal: a small square stone stamp with a carved knob handle, its face with a simple abstract mark in red ink

STYLE: flat vector game UI icons. Solid fills with 2-3 soft tones, one bold dark-brown outline (#2a1a10) of equal width (about 6% of an icon), rounded line ends. Warm earth palette: sand #c9a46a, ochre #d97f4b, terracotta #b5553c, dark brown #2a1a10, cream #f3e8d0, at most one accent colour per icon. Each icon must stay readable at 24 px. All 9 icons share one style, one outline width and one light direction, the same as the existing goods icons.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere - no gradient, no texture, no checkerboard pattern.

Do NOT draw: numbers, captions, readable letters, text, grid lines, cell borders, a frame around the image, a watermark, shadows, photo or 3D render look, gloss.
```

**Файл:** `assets/source/icons/bag_sheet.png`. Нарезку и подключение сделаю сам.

## 2. Логотип и иконка сайта

**Сейчас в игре:** эмблема «Караван-баши» (v0.20.2), исходник `assets/source/icons/logo_emblem.png`. Фавикон — верблюд на кремовой плашке (v0.16.1).
**К проверке:** на эмблеме за верблюдом минарет и голубые купола (Тимуриды, XV век). При перегенерации — силуэты глинобитных стен и простых куполов.

### 2.1 Эмблема с надписью — ✅ получена (без текста), лежит в `assets/source/icons/emblem_blank.png`, в игру не подключена
Надпись генераторы пишут с ошибками — лучше просить эмблему **без текста**, а надпись наложу шрифтом сам.
```
Game logo emblem for a historical Silk Road trading game, year 750. A Bactrian two-humped camel with cargo bales
in profile on a hill, behind it a low silhouette of a walled oasis town with mud-brick walls, flat roofs and a citadel,
a large warm sun disc. Ornamental frame in Sogdian style: lapis blue and gold, pearl-roundel border.
Clean shapes, readable at 64 px height, wide horizontal format with an empty ribbon for the title in the lower part.
Solid flat background colour #00ff00. No text, no letters, no minarets, no blue tiled domes.
```

### 2.2 Фавикон и иконка приложения
Только знак, без букв. Должен читаться в 16 × 16 px.
```
App icon: a single bold silhouette of a Bactrian two-humped camel in profile with one cargo bale, centered on a round
lapis-blue disc with a thin ochre rim, flat vector, 2-3 colours only, high contrast, no text, no letters,
no thin lines, readable at 16x16 pixels, solid flat background colour #00ff00 outside the disc.
```
Файлы, которые я из него сделаю: PNG 512, 192, 180 (Apple), 32, 16; `favicon.ico`.

## 3–7. Спрайты: караван, люди, животные, стоянка, всадники, статичные детали (стиль B)

**Что такое спрайт и что нужно от генератора.** Спрайт — это не картинка-сцена, а набор отдельных кадров одной фигуры. Игра показывает их по очереди, и фигура «идёт». Поэтому:
- **Один промт = одна анимация = один файл.** Исключение — раздел 7: все неподвижные мелочи заказываются одним общим холстом, чтобы не тратить лимиты.
- **Готовые** помечены ✅ — их генерировать не нужно.
- **Один промт = одна анимация = один файл.** Не смешивайте в одном файле разных животных или людей.
- **Все кадры — на одном изображении,** сеткой (обычно 4×2 = 8 кадров). Резать на кадры не нужно: **я вырежу их сам.**
- **Фон прозрачный.** Если генератор не умеет прозрачность — сплошной ярко-зелёный `#00FF00` (не клетка, не градиент). Его я тоже уберу сам.
- Фигура **смотрит вправо**, вид строго сбоку, без земли и тени. Во всех кадрах один размер и одна линия «пола».
- Копируйте промт **целиком**, от первой до последней строки. Генератору лучше давать английский текст.
- Если вышло меньше кадров или кадры разного размера — попросите ещё раз тем же промтом; лишний кадр не страшен, я отберу лучшие.

**Как называть файл:** `имя_файла.png` из заголовка (например, `donkey_walk.png`); удачный сид можно дописать: `donkey_walk_seed1234.png`. Размер кадра в таблице — какой будет в игре (×2), подгоню я сам.

**Почему верблюды «иноходью».** Верблюды ходят иноходью: обе ноги одной стороны шагают вместе. Обычная ходьба (как у коня) у верблюда выглядит неправильно.

### 3. Караван

#### `camel_walk.png` — Верблюд с грузом идёт
Кадр в игре: 160×120 · Статус: ✅ готов (v0.26.4)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME Bactrian TWO-HUMPED camel loaded with two cargo bales tied with ropes on its sides. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same load and ropes; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Camel PACE gait (how Bactrian camels walk): the two legs on the SAME side move forward together - first both left legs, then both right legs. One full stride that loops: frame 8 flows back into frame 1. Body rises and falls slightly, humps sway a little, head bobs gently. Slow, heavy, calm.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `drom_walk.png` — Дромадер (одногорбый верблюд) с грузом идёт
Кадр в игре: 150×152 · Статус: ✅ готов (v0.39)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME loaded DROMEDARY - a ONE-HUMPED camel (Camelus dromedarius). This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the animal; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

THE ANIMAL: tall, long-legged, short sandy coat, exactly ONE hump in the middle of the back, long curved neck, small head. A wooden pack saddle over the hump with two bundles of trade goods wrapped in striped cloth, one on each side, tied with ropes; a simple rope halter. Same proportions as a large Bactrian camel so both can walk in one caravan.

SAME IN EVERY FRAME: same size and scale, same colours, same load; the feet on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The animal moves on the spot, like on a treadmill.

MOTION: camel pacing gait - both legs on the same side move together; one full stride that loops (frame 8 flows back into frame 1). Neck sways gently forward and back, the load bounces slightly.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded, year 750 CE, Iraq and Syria.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a second hump, a rider, a scene, a landscape, frame numbers, labels, text, grid lines, cell borders, a frame around the image, a watermark, ground, shadows, modern objects.
```

#### `camel_walk_empty.png` — Верблюд без груза идёт
Кадр в игре: 160×120 · Статус: ✅ готов (v0.26.4)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME Bactrian TWO-HUMPED camel without load, only a plain saddle blanket. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same blanket; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Camel PACE gait (how Bactrian camels walk): the two legs on the SAME side move forward together - first both left legs, then both right legs. One full stride that loops: frame 8 flows back into frame 1. Body rises and falls slightly, humps sway a little, head bobs gently. Slow, heavy, calm.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `horse_walk.png` — Конь идёт
Кадр в игре: 140×110 · Статус: ✅ готов (v0.26.4)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME sturdy Central Asian horse, no rider, only a halter with a rope. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same halter; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Ordinary four-beat walk, one full stride that loops (frame 8 flows back into frame 1): left hind, left front, right hind, right front - always three hooves on the ground. Body rises and falls slightly, head nods with each step.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `camel_rest.png` — Верблюд лежит, отдыхает
Кадр в игре: 160×120 · Статус: ✅ готов (v0.26.4)

```
GAME SPRITE for a 2D side-scrolling browser game: ONE image with ONE Bactrian TWO-HUMPED camel lying down resting, legs folded under the body. Not a scene, not an illustration - a single cut-out object that I will place in the game myself.

VIEW: strict side view, facing RIGHT, whole object, nothing cropped, centred, filling about 80% of the canvas. Canvas 1024x1024.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `bale.png` — Вьюк (тюки груза)
Кадр в игре: 160×120 · Статус: ✅ готов (v0.26.4)

```
GAME SPRITE for a 2D side-scrolling browser game: ONE image with ONE pair of cargo bales for a camel, wrapped in plain cloth and tied with rope. Not a scene, not an illustration - a single cut-out object that I will place in the game myself.

VIEW: strict side view, facing RIGHT, whole object, nothing cropped, centred, filling about 80% of the canvas. Canvas 1024x1024.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

### 4. Люди и новые животные

#### `merchant_walk.png` — Согдийский купец идёт
Кадр в игре: 56×110 · Статус: ✅ готов (v0.26.4)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME Sogdian merchant: belted knee-length kaftan with lapels, soft leather boots, tall pointed felt cap (as on Tang tomb figurines), holding a lead rope in his front hand (the rope ends just outside the figure, no camel drawn). This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same clothes and cap; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Walk cycle, one full step of both legs that loops (frame 8 flows back into frame 1): contact, down, passing, up - for the right leg, then the same for the left leg. Arms swing opposite to the legs, head stays level, body bobs 2-3 px, the hem of the robe swings with the step.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `guard_walk.png` — Охранник каравана идёт
Кадр в игре: 56×110 · Статус: ✅ готов (v0.35, 8 кадров)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME caravan guard: padded knee-length coat, soft boots, a long spear resting on his shoulder. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same coat and spear; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Walk cycle, one full step of both legs that loops (frame 8 flows back into frame 1): contact, down, passing, up - for the right leg, then the same for the left leg. Arms swing opposite to the legs, head stays level, body bobs 2-3 px, the hem of the robe swings with the step. The spear stays on the shoulder and keeps the same angle.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `monk_walk.png` — Буддийский монах идёт
Кадр в игре: 56×110 · Статус: нужен (попутчик; сейчас в игре временный спрайт на 5 кадров)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME Buddhist pilgrim monk: plain dark ochre robe, shaved head, straw sandals, wooden backpack frame with sutra scrolls, tall wooden staff (khakkhara) with a small metal top with jingling rings - no blade, no spear point, unarmed. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same robe, backpack and staff; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Walk cycle, one full step of both legs that loops (frame 8 flows back into frame 1): contact, down, passing, up - for the right leg, then the same for the left leg. Arms swing opposite to the legs, head stays level, body bobs 2-3 px, the hem of the robe swings with the step. The staff moves forward with the front arm and touches the ground every second step.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `priest_walk.png` — Священник Церкви Востока идёт
Кадр в игре: 56×110 · Статус: ✅ готов (v0.39)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME travelling priest-monk of the Church of the East (Syriac Christian): long dark brown woollen robe, black cap, full dark beard, a small bronze cross with flared arm-ends on a cord on his chest, a leather satchel of books on a strap across the body, a plain wooden walking staff. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same clothes and the same things carried; the feet on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Walk cycle, one full step of both legs that loops (frame 8 flows back into frame 1): contact, down, passing, up - for the right leg, then the same for the left leg. Calm, unhurried pilgrim's pace. The staff moves forward with the front arm and touches the ground every second step; the other hand holds the satchel strap. Head stays level, body bobs 2-3 px, the hem of the robe swings with the step.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No weapons, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans. No Catholic or Western medieval monk look, no rosary, no large crucifix, no halo.
```

#### `elect_walk.png` — Манихейский «избранный» идёт
Кадр в игре: 56×110 · Статус: ✅ в игре (v0.45)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME Manichaean Elect: thin ascetic man dressed entirely in white - long white robe and a tall white cap, long dark hair and beard, barefoot or in simple sandals, holding a small bound book against his chest with both hands. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same clothes and the same things carried; the feet on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Walk cycle, one full step of both legs that loops (frame 8 flows back into frame 1): contact, down, passing, up - for the right leg, then the same for the left leg. Calm, unhurried pilgrim's pace. Both hands stay on the book in front of the chest, the arms do not swing; only the shoulders move slightly. Head stays level, body bobs 2-3 px, the hem of the robe swings with the step.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No weapons, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans. No colourful clothes, no staff, no jewellery, no halo.
```

#### `mobed_walk.png` — Мобед, зороастрийский жрец, идёт
Кадр в игре: 56×110 · Статус: ✅ в игре (v0.45)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME Zoroastrian priest (mobed): long white robe, white cap, a white cloth mask (padam) covering mouth and nose, a white cord girdle (kusti) tied three times around the waist, holding a small bundle of thin metal or tamarisk rods (barsom) in the front hand. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same clothes and the same things carried; the feet on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Walk cycle, one full step of both legs that loops (frame 8 flows back into frame 1): contact, down, passing, up - for the right leg, then the same for the left leg. Calm, unhurried pilgrim's pace. The hand with the barsom bundle is held slightly forward and moves little; the other arm swings gently. Head stays level, body bobs 2-3 px, the hem of the robe swings with the step.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No weapons, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans. No fire carried in the hands, no flames, no halo, no crown.
```

#### `scholar_walk.png` — Учёный, собирающий хадисы, идёт
Кадр в игре: 56×110 · Статус: нужен (попутчик, v0.36)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME young early Abbasid Muslim scholar travelling in search of knowledge: off-white long shirt (qamis) under a plain dark woollen cloak, a modest small white turban wound simply around a cap, short dark beard, leather sandals, a reed-pen case and a small inkwell hanging at the belt, a bundle of paper notebooks tied with cord under one arm, a plain walking stick. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same clothes and the same things carried; the feet on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Walk cycle, one full step of both legs that loops (frame 8 flows back into frame 1): contact, down, passing, up - for the right leg, then the same for the left leg. Calm, unhurried pilgrim's pace. The stick moves forward with the free arm and touches the ground every second step; the arm with the notebooks stays pressed to the body. Head stays level, body bobs 2-3 px, the hem of the robe swings with the step.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No weapons, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans. No large Ottoman or bulbous turban, no curved sword, no crescent, no halo.
```

#### `donkey_walk.png` — Осёл с поклажей идёт
Кадр в игре: 110×90 · Статус: ✅ готов (v0.39)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME small grey-brown donkey with long ears and two small cargo packs on its back. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same packs; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Ordinary four-beat walk, one full stride that loops (frame 8 flows back into frame 1): left hind, left front, right hind, right front - always three hooves on the ground. Body rises and falls slightly, head nods with each step. Quick short steps, ears move a little.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `yak_walk.png` — Як с грузом идёт
Кадр в игре: 160×120 · Статус: ✅ готов (v0.35)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME domestic yak: long shaggy dark coat almost to the ground, curved horns, one cargo bale on each side. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same bales and coat; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Ordinary four-beat walk, one full stride that loops (frame 8 flows back into frame 1): left hind, left front, right hind, right front - always three hooves on the ground. Body rises and falls slightly, head nods with each step. Slow, heavy gait; the long coat sways.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

### 5. Стоянка и ночлег

#### `fire.png` — Костёр горит (цикл)
Кадр в игре: 80×80 · Статус: ✅ готов (v0.35)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 6 animation frames of the SAME small campfire of dry brushwood. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 6 frames in a grid of 3 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same pile of brushwood; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The object stays in the same place in every cell.

MOTION: Flames flicker and change shape from frame to frame, a few sparks rise; the brushwood itself does not move. Frame 6 flows back into frame 1.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `guard_watch.png` — Караульный стоит у костра
Кадр в игре: 70×110 · Статус: ✅ в игре (v0.45)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 4 animation frames of the SAME caravan guard standing still, wrapped in a cloak, leaning on a spear. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 4 frames in a grid of 2 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same cloak and spear; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The object stays in the same place in every cell.

MOTION: Very small idle motion: slow breathing (chest and shoulders rise and fall), the cloak edge moves slightly in the wind. Frame 4 flows back into frame 1.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `people_sit.png` — Двое сидят у костра
Кадр в игре: 120×80 · Статус: нужен

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 2 animation frames of the SAME pair of travellers sitting cross-legged side by side, warming their hands (no fire drawn). This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 2 frames in a grid of 2 columns x 1 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same two people; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The object stays in the same place in every cell.

MOTION: Two frames: hands slightly closer, then slightly further; tiny movement.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

### 5б. Новые ночлеги по землям — одним холстом 3×2 (новое, v0.48)

Сейчас на стоянке стоят палатка и юрта (только в степи). Нужны ночлеги по землям, чтобы стоянка в пустыне, горах и на нагорье не выглядела одинаково. Один холст на все шесть, каждая фигурка отдельно в своей ячейке. Кадр в игре: около 150×130 · Статус: нужен · Файлы: `awning_tarim`, `windbreak_mtn`, `blacktent_iran`, `station_hexi`, `reedhut_iraq`, `stonefold_rum`. Подключу по землям, когда придут.

| Ячейка | Файл | Где в игре | Что нарисовать |
|---|---|---|---|
| 1 (верх слева) | `awning_tarim` | Тарим, пустыня | навес из серой кошмы на трёх жердях, под ним расстелены ковёр и подушки |
| 2 (верх по центру) | `windbreak_mtn` | горы, перевалы | маленькая палатка из шкур, позади неё низкая стенка из сложенных камней |
| 3 (верх справа) | `blacktent_iran` | Хорасан, Иран, Ирак | длинный низкий шатёр из чёрной козьей шерсти на кольях, один край поднят |
| 4 (низ слева) | `station_hexi` | коридор Хэси, земли Тан | низкая глинобитная почтовая станция, плоская крыша, навес с коновязью |
| 5 (низ по центру) | `reedhut_iraq` | Двуречье | шалаш из связанного тростника, рядом стопка мешков и кувшин |
| 6 (низ справа) | `stonefold_rum` | Анатолия | каменный загон с навесом из красной черепицы, у стены сложены вязанки хвороста |

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains SIX different standalone camp props, one per cell. This is not a scene and not an illustration: it is a set of separate sprites that I will cut apart myself.

LAYOUT: 6 props in a grid of 3 columns x 2 rows, read left to right, top to bottom. Each prop sits in its own invisible cell of equal size, with clear empty space around it; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).
Props: (1) a felt awning on three poles with a rug and cushions under it; (2) a small tent of animal hides with a low wall of stacked stones behind it; (3) a long low tent of black goat-hair cloth on stakes with one side lifted; (4) a low mud-brick post station with a flat roof and an awning with a hitching rail; (5) a hut of bound reeds with a stack of sacks and a jug beside it; (6) a stone sheepfold with a red clay-tile lean-to roof and bundles of brushwood stacked at the wall.

VIEW: strict side view, flat orthographic, full object, nothing cropped, no people, no animals.

SAME FOR ALL: similar scale (each prop about 150 px wide by 130 px high at game size), the base of each prop on the same invisible baseline near the bottom of its cell, horizontally centred in the cell.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the props - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows, fire. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

### 6. События: всадники и объекты

#### `bandit_ride.png` — Разбойник скачет
Кадр в игре: 150×130 · Статус: ✅ в игре (v0.45)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 6 animation frames of the SAME mounted raider with a bow, simple padded clothes, on a lean horse. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 6 frames in a grid of 3 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same rider, horse and bow; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Gallop cycle, 6 frames that loop: the horse gathers its legs under the body, pushes off, stretches out fully, has one moment with all hooves in the air, lands. The rider stays steady in the saddle, leaning slightly forward.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `tibet_ride.png` — Тибетский всадник скачет
Кадр в игре: 150×130 · Статус: нужен (облик к проверке)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 6 animation frames of the SAME Tibetan Empire cavalryman of the 8th century on horseback. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 6 frames in a grid of 3 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same rider and horse; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Gallop cycle, 6 frames that loop: the horse gathers its legs under the body, pushes off, stretches out fully, has one moment with all hooves in the air, lands. The rider stays steady in the saddle, leaning slightly forward.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `turk_ride.png` — Тюркский всадник скачет
Кадр в игре: 150×130 · Статус: нужен (облик к проверке)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 6 animation frames of the SAME Turkic nomad horseman of the 8th century, bow case at the saddle. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 6 frames in a grid of 3 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same rider, horse and bow case; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Gallop cycle, 6 frames that loop: the horse gathers its legs under the body, pushes off, stretches out fully, has one moment with all hooves in the air, lands. The rider stays steady in the saddle, leaning slightly forward.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `abbasid_rider.png` — Всадник Аббасидов скачет
Кадр в игре: 150×130 · Статус: нужен (облик к проверке)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 6 animation frames of the SAME Khorasani horseman of the Abbasid revolution of 749, black clothing, holding a small black banner. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 6 frames in a grid of 3 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same rider, horse and banner; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Gallop cycle, 6 frames that loop: the horse gathers its legs under the body, pushes off, stretches out fully, has one moment with all hooves in the air, lands. The rider stays steady in the saddle, leaning slightly forward. The banner flutters.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `tang_soldier.png` — Танский пехотинец идёт
Кадр в игре: 56×110 · Статус: нужен (облик к проверке)

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME Tang dynasty foot soldier in lamellar armour carrying a spear. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same armour and spear; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Walk cycle, one full step of both legs that loops (frame 8 flows back into frame 1): contact, down, passing, up - for the right leg, then the same for the left leg. Arms swing opposite to the legs, head stays level, body bobs 2-3 px, the hem of the robe swings with the step. The spear is held upright and moves with the arm.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

### 7. Все статичные детали — одним холстом (экономия лимитов)

Один промт — 9 разных неподвижных объектов на одном изображении сеткой 3×3. Порядок в промте важен: по нему я пойму, что где, и вырежу сам. Если генератор нарисовал 8 из 9 — не страшно, недостающее закажем следующим общим холстом.

Файл: `atlas_static.png` · Кадры в игре: осёл 110×90, як 160×120, палатка 140×110, шатёр 200×130, колодец 200×180, пост 140×200, башня 80×140, руины 400×160, паром 300×120 · Статус: ✅ готов (v0.35): разрезан на donkey_rest, yak_rest, tent, yurt, well, watchpost, beacon, ruins, ferry

```
SPRITE ATLAS for a 2D side-scrolling browser game: ONE image that contains 9 DIFFERENT separate game objects, each one alone in its own cell. This is not a scene: the objects do not interact, do not overlap and stand on no common ground. I will cut them apart myself.

LAYOUT: a grid of 3 columns x 3 rows, read left to right, top to bottom. Each object is centred in its own invisible cell of equal size, with clear empty space around it; nothing touches or crosses into a neighbouring cell. Canvas 1536x1536 (square).

THE 9 OBJECTS, in this order:
1. small grey-brown donkey with long ears, standing still and resting with lowered head, no packs
2. domestic yak lying down resting, long shaggy dark coat, curved horns, no load
3. small travellers' tent of felt and cloth on wooden poles, entrance flap half open
4. round felt nomad tent seen from the side, smoke hole on top, door flap closed, plain felt without ornament
5. desert well with a wooden well sweep (shadoof) and a low clay rim
6. rammed-earth watchtower checkpoint with a small tiled roof and a red pennant
7. plain tapered Tang beacon tower of pounded earth, no bricks, no battlements
8. short stretch of eroded mud-brick ruins half buried in a small heap of sand
9. flat wooden river ferry boat with a long pole, loaded with cargo bales, no water drawn

VIEW: strict side view, animals facing RIGHT, every object whole, nothing cropped. Keep a believable relative size inside each cell (each object may fill its cell; I will rescale them myself).

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: fully transparent (PNG with alpha). If transparency is impossible, use one flat solid pure green #00FF00 everywhere behind the figures - no gradient, no texture, no checkerboard pattern, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans. No numbers or captions next to the objects.
```

### Пояснения
- **Посох монаха** — сичжан (錫杖), деревянный посох с кольцами на навершии. Звон отпугивал зверей; это не оружие. Короб со свитками — по дуньхуанским картинам IX–X веков (детали к проверке).
- **Пропорции:** осёл примерно на треть ниже верблюда; як ниже верблюда, но массивнее. Порядок в караване: проводник → верблюды → яки → ослы → кони → охрана. Подгоню масштаб сам.
- **Ночью** люди уходят в палатки, у костра остаётся караульный. Рисовать днём: ночь код тонирует сам. Пыльную бурю и метель рисует код частицами.
- Облик всадников, пехотинца и укреплений — **к проверке** по источникам перед отрисовкой.
