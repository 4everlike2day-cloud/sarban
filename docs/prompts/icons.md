# Промты: иконки интерфейса, животных, предметов, логотип

Обновлено 8 декабря 2026. Общие куски промта (`CONTEXT`, `STYLE A/B/C`, `NEGATIVE`) и правила — в `README.md`. Список того, что осталось заказать по всем файлам, — там же. Иконки товаров — в `goods.md`.

**Что дозаказать:** ничего — дромадер и иконки достижений в игре (15 декабря 2026).

## 1. Иконки интерфейса и животных (стиль C) — ✅ в игре

**Где живут:** панель состояния, караван-сарай, базар, путевые записки. На экране 16–32 px на тёмно-синем фоне `#152847`: крупный силуэт, мало деталей.
**Файлы:** исходник 512 px → `assets/source/icons/set/<имя>.png`, в игру — `assets/icons/set/<имя>.webp` 128 px.
**Проверка:** уменьшить до 24 px — силуэт узнаётся? Контур и палитра как у соседних иконок? Объект смотрит вправо (кроме монеты и свитка).

Сборка промта: `STYLE C` + строка объекта из таблицы + `NEGATIVE` + для SD: `photo, 3D render, glossy, drop shadow, thin hairline outline, cartoon face`.

| Файл | Объект | Строка объекта | Статус |
|---|---|---|---|
| `camel` | верблюд | `Bactrian camel with TWO humps, side view facing right, standing, small saddle blanket` | ✅ |
| `drom` | **дромадер** | `dromedary camel with ONE hump, side view facing right, standing, small saddle blanket, slimmer and lighter sandy coat than the Bactrian` | ✅ (15 декабря, лист `assets/source/icons/goods3.png`) |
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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green.

Do NOT draw: numbers, captions, readable letters, text, grid lines, cell borders, a frame around the image, a watermark, shadows, photo or 3D render look, gloss.
```

**Файл:** `assets/source/icons/bag_sheet.png`. Нарезку и подключение сделаю сам.

### 1.4 Иконки вкладок города — одним холстом 4×3 — ✅ в игре (v0.61.1)

Вкладки сверху в городе и подвкладки внутри них. На экране 20–24 px рядом с названием, поэтому силуэт должен читаться с первого взгляда.

| № | Вкладка | Имя файла | Что нарисовано |
|---|---|---|---|
| 1 | Город | `tab_city` | городские ворота с башенками |
| 2 | Базар | `tab_bazaar` | навес лавки с корзиной товара |
| 3 | Караван-сарай | `tab_inn` | двор караван-сарая с арочным входом |
| 4 | Ростовщик | `tab_lend` | весы и столбик монет |
| 5 | Заработок | `tab_work` | тюк на коромысле носильщика |
| 6 | Канцелярия | `tab_docs` | кисть и тушечница с печатью |
| 7 | Люди и языки | `tab_people` | двое беседуют |
| 8 | Постоялый двор | `tab_yard` | котёл на огне |
| 9 | Рынок животных | `tab_animals` | голова верблюда с поводом |
| 10 | Фрахт | `tab_freight` | тюк с печатью и биркой |
| 11 | Подработка | `tab_job` | мотыга и корзина |
| 12 | Долгая служба | `tab_serve` | ключ на шнуре у двери |

```
ICON ATLAS for a browser game: ONE image that contains 12 DIFFERENT separate game icons, each one alone in its own cell. Not a scene, not a poster: I will cut the icons apart myself.

LAYOUT: a grid of 4 columns x 3 rows, read left to right, top to bottom. Each icon is centred in its own invisible square cell of equal size and fills about 75% of it, with clear empty space around; nothing touches or crosses into a neighbouring cell. Canvas 2048x1536 (landscape).

THE 12 ICONS, in this order:
1. a city gate of rammed earth with two small flat-roofed towers and an arched opening, front view
2. a market stall: a striped cloth awning on two poles over a wide woven basket heaped with goods
3. a caravanserai seen from the front: a square walled courtyard building with one tall arched gateway in the middle
4. a simple balance scale with two pans, a short stack of round coins beside it
5. a cloth bale tied with rope, hanging from one end of a wooden carrying pole
6. a calligraphy brush resting on a small black ink stone, a square red seal stamp next to them
7. two people in long robes facing each other in profile, one raising a hand as if speaking, simple shapes without faces
8. a round copper cooking pot hanging over a small fire with two crossed logs
9. the head and long neck of a Bactrian camel in profile facing right, with a rope halter and a short lead
10. a wrapped bale with a hanging wooden tag on a cord and a round red seal on the cloth
11. a farmer's hoe leaning against a woven basket
12. a large iron key hanging on a cord from a peg on a wooden door

STYLE: flat vector game UI icons. Solid fills with 2-3 soft tones, one bold dark-brown outline (#2a1a10) of equal width (about 6% of an icon), rounded line ends. Warm earth palette: sand #c9a46a, ochre #d97f4b, terracotta #b5553c, dark brown #2a1a10, cream #f3e8d0, at most one accent colour per icon. Each icon must stay readable at 20 px. All 12 icons share one style, one outline width and one light direction, the same as the existing goods icons.

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green.

Do NOT draw: numbers, captions, readable letters, text, grid lines, cell borders, a frame around the image, a watermark, shadows, photo or 3D render look, gloss.
```

**Файл:** `assets/source/icons/tabs_sheet.png`. Нарезку и подключение сделаю сам.

### 1.5 Иконки достижений — три холста (4×3, 4×3, 2×2) — ✅ в игре (15 декабря 2026)

28 иконок, по одной на каждое достижение из `ACH`, файлы `assets/icons/set/ach_<ключ>.webp`, исходные листы `assets/source/icons/ach_1.png` (1–12), `ach_2.png` (13–24), `ach_3.png` (25–28). Показываются в путевых записках, вкладки «Достижения» и «Все открытые»; неполученные — серыми. Промты — как у листа 1.4 (стиль, фон #00FF00, запреты), состав по порядку:

- лист 1: кисть на тушечнице со свитком; кисть в стакане и красная печать; посох паломника с фонарём; ступа с узелком-даром; два связанных посоха; пять масляных светильников; свиток-карта с дорогой от красных ворот к стене; согдийские ворота; танская надвратная башня; три свитка с волнистыми знаками; кусок белого нефрита на гальке; снежный перевал с каменной пирамидкой;
- лист 2: голова бактриана с недоуздком; три стопки монет; рулон шёлка и четыре монеты; щит со скрещёнными копьём и мечом; письмо в шёлковом мешочке; войлочная шапка на посохе; три тюка пирамидкой; документ с красной печатью и бирка; уравновешенные весы; чёрное знамя над стеной; семь цветных стен (Экбатаны у Геродота — к проверке); скала с рельефом без надписей;
- лист 3: арка Ктесифона; колоннада с аркой; стена с башнями на горе; тройные стены с воротами, без купола.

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

### 2.2 Фавикон и иконка приложения — ✅ в игре
Только знак, без букв. Должен читаться в 16 × 16 px.
```
App icon: a single bold silhouette of a Bactrian two-humped camel in profile with one cargo bale, centered on a round
lapis-blue disc with a thin ochre rim, flat vector, 2-3 colours only, high contrast, no text, no letters,
no thin lines, readable at 16x16 pixels, solid flat background colour #00ff00 outside the disc.
```
Файлы, которые я из него сделаю: PNG 512, 192, 180 (Apple), 32, 16; `favicon.ico`.
