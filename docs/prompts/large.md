# Промты: крупная графика — фоны, обложки городов, карта

Обновлено 3 декабря 2026. Общие куски (`CONTEXT`, `STYLE A`, `NEGATIVE`) — в `README.md`.


## 1. Фоны полосы пути — один промт = один холст

**Где живут:** узкая полоса над картой, вид сбоку; фон медленно прокручивается. Небо, солнце, луну и звёзды рисует код; день и ночь код тонирует сам.

**Как устроен холст.** Генераторы дают до 1536 × 1024, поэтому на **одном холсте — одна местность, три полосы друг под другом**: дальний план, средний план (в нём же постройки), земля. Между полосами пустой зазор. Так три слоя стоят три картинки лимита, а не девять. Нарезаю и растягиваю до 2400 × 340 сам; стык по горизонтали подгоняю сам (перекрёстное смешение краёв).

| Полоса на холсте | Что в ней | Скорость в игре |
|---|---|---|
| верхняя `far` | дальний план: горы, дюны, ряд деревьев; всё в нижней половине полосы | 0,1 |
| средняя `mid` | предметы и **фоновые постройки**, основания на одной линии у нижнего края полосы | 0,55 |
| нижняя `ground` | земля и светлая тропа посередине высоты полосы | 1,0 |

**Общий хвост для любого холста** (в промтах ниже он уже вписан, этот блок — для своих вариантов):
```
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220,
separated by 90 px of empty transparent gap (if transparency is impossible use flat #00ff00 in the gaps).
Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally
(left edge continues the right edge), content fills the strip width evenly, no sky, no sun, no moon, no cast shadows.
Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

**Состояние (6 декабря 2026):**

| Холст | Состояние | Файлы в игре |
|---|---|---|
| Пустыня A и B | ✅ готово | `desertA_*`, `desertB_*` |
| Коридор Хэси | ✅ готово | `corridor_*` |
| Горы (лето, зима) | ✅ готово | `mountain_far`, `mountain_mid_summer/winter` |
| Оазис | ✅ готово (земля общая с пустыней) | `oasis_far`, `oasis_near` |
| Степь | ✅ в игре (v0.45) | `steppe_far/mid/ground` |
| Хорасан | ✅ в игре (v0.45) | `khorasan` |
| Иранское нагорье | ✅ в игре (v0.45) | `plateau_far/mid/ground` |
| Река (переправа) | ✅ нарезана, в код не подключена | `river_water/bank/pier` |

### 1.1 Пустыня — ✅ готово (для справки и новых вариантов)
```
Desert, three strips. TOP strip FAR: distant low sand dunes, soft ochre ridges, gentle repeating rhythm, content only in the
lower half of the strip. MIDDLE strip MID: scattered dry tamarisk shrubs, small rocks, rare camel bones half buried in sand,
sparse, all standing on one baseline near the bottom of the strip. BOTTOM strip GROUND: flat sand ground with small ripples
and a lighter packed caravan track along the middle of the strip.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of empty transparent gap (if transparency is impossible use flat #00ff00 in the gaps). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky, no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.2 Коридор Хэси — ✅ готово
```
Gansu corridor, three strips. TOP FAR: distant snow-capped Qilian mountain range, bluish-grey, long horizontal ridge.
MIDDLE MID: one plain Tang rammed-earth beacon tower (tapered block of pounded earth, no bricks, no battlements), low shrubs,
pebbles, on one baseline. BOTTOM GROUND: gravelly yellow-grey plain with a beaten caravan road through the middle.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of empty transparent gap (if transparency is impossible use flat #00ff00 in the gaps). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky, no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.3 Горы — ✅ готово (лето и зима — два холста)
```
Mountains in SUMMER (second canvas: same but WINTER, heavy snow cover on peaks, slopes and path). TOP FAR: high jagged Tian Shan
and Pamir peaks, grey-violet rock with small snow caps. MIDDLE MID: boulders, scree, juniper bushes, on one baseline.
BOTTOM GROUND: rocky mountain path with stones and a narrow trail through the middle.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of empty transparent gap (if transparency is impossible use flat #00ff00 in the gaps). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky, no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.4 Оазис — ✅ перерисовано и в игре (v0.57)

**Почему.** В нынешних слоях оазиса тополя слишком высокие: верхушки упираются в край сцены и обрезаются, а город на горизонте (он теперь стоит за средним планом) почти целиком прячется за деревьями. Нужно: деревья ниже и реже, с просветами, верх полосы пустой.
```
Oasis, three strips. TOP FAR: distant low line of small trees and low mud-brick farmhouses, irrigated fields; everything
in the lower half of the strip, flat and calm, the upper half of the strip completely empty.
MIDDLE MID: a few medium poplars and mulberry trees in small groups with wide gaps of open ground between them (at least
200 px), low mud-brick field walls, irrigation ditch with water, on one baseline; the TALLEST tree reaches at most 60 percent
of the strip height, the upper 40 percent of the strip is empty; no tree is cut by the top edge.
BOTTOM GROUND: packed earth with grass edges and a trodden track through the middle.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of empty transparent gap (if transparency is impossible use flat #00ff00 in the gaps). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky, no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.5 Степь — ✅ готово
```
Steppe, three strips. TOP FAR: rolling green-gold steppe hills, a few distant plain felt tents of Turkic nomads without ornament,
very small. MIDDLE MID: feather grass tufts, wildflowers, a lone standing stone, a low stack of firewood, on one baseline.
BOTTOM GROUND: grassy steppe ground with a trodden track through the middle.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of empty transparent gap (if transparency is impossible use flat #00ff00 in the gaps). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky, no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.6 Хорасан — ✅ в inbox, нарезать (при желании перегенерировать — промт ниже)
```
Khorasan, three strips. TOP FAR: flat Karakum desert horizon with low grey-yellow dunes, a distant green line of an oasis and
the Kopet Dag mountains faintly visible. MIDDLE MID: saxaul trees, a low mud-brick caravanserai wall with a plain arched gate,
an irrigation canal, on one baseline. BOTTOM GROUND: dry cracked clay and sand with a beaten track through the middle.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of empty transparent gap (if transparency is impossible use flat #00ff00 in the gaps). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky, no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.7 Иранское нагорье — ✅ перерисовано и в игре (v0.57)

**Новое (v0.55):** присланный MID разрезан и лежит как `plateau_mid_new.webp`, но в нём есть брусчатая полоса дороги, при наложении на GROUND получается «двойная дорога». В MID дороги быть не должно вообще: только склоны, кусты, валуны, сухая трава. Убрана строка про «stone-paved stretch of road edge» из промта ниже.

**Почему:** арка нарисована прямо в тайле и повторяется каждые ~340 px. Постройки и руины теперь идут отдельными вставками (раздел 4в), в самом тайле их быть не должно. Перерисуйте только полосу MID; FAR и GROUND остаются. Для остальных земель проверьте то же самое: если в MID повторяются постройки, руины или камни-«достопримечательности», их тоже уберите (пустыня A и B смотреть первыми).
```
Iranian plateau, three strips. TOP FAR: bare brown and violet mountain ranges of the Iranian plateau (Alborz, Zagros) with snow on
the highest ridges, a wide dry valley in front. MIDDLE MID: rocky slopes, thorny shrubs, small boulders, dry grass, on one baseline, NO road, NO path, NO paving.
NO buildings, NO ruins, NO arches, NO towers, NO walls: only natural landscape, so nothing stands out and repeats. BOTTOM GROUND: stony brown ground with a stone-paved road through
the middle.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of empty transparent gap (if transparency is impossible use flat #00ff00 in the gaps). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky, no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.8 Река (переправа через Джейхун) и дорисовка — ✅ готово
```
Utility sheet, three strips. TOP: shallow muddy brown river water band with gentle current and small ripples, seen from the side
at ground level, 1536x220. MIDDLE: the same river with a low reed-covered bank at its upper edge. BOTTOM: a plain wooden pier edge
and a few mooring posts standing on one baseline. No boats, no people.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of empty transparent gap (if transparency is impossible use flat #00ff00 in the gaps). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky, no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```
Реку код кладёт поверх земли от нижней трети полосы.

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

## 3. Обложки городов

**Где живут:** экран создания купца (карточка города справа), «Путевые записки» и окно города. **Замеры:** 2:1, лучше 1792 × 896. Главное — в средней горизонтальной полосе, нижняя треть спокойная и темнее (туда ложится подпись).

**Состояние (6 декабря 2026, вечер, v0.45):** все 28 обложек в игре. У Кучи, Дамаска и Хамадана была нарисована клетка вместо прозрачности, я вырезал её автоматически: если на каком-то краю заметна кайма, перегенерируйте с фоном `#00ff00`. Один промт = одна картинка.

Перегенерировать: сейчас нечего (Чач и Константинополь заменены в v0.58.2). Дуньхуан, Турфан и Ляньчжоу заменены в v0.55; кайма у Кучи, Дамаска, Хамадана — по желанию.

| Код | Город | Земля | Статус |
|---|---|---|---|
| CA | Чанъань | I | ✅ |
| DH | Дуньхуан | I | 🔁 перегенерировать (другой ИИ) |
| TF | Турфан | II | 🔁 перегенерировать (другой ИИ) |
| LZ | Ляньчжоу | I | 🔁 перегенерировать (похож на Чанъань) |
| KU | Куча | II | ✅ (клетку вырезал автоматически, проверить) |
| HT | Хотан | II | ✅ |
| KS | Кашгар | II | ✅ |
| SY | Суяб | III | ✅ |
| OS | Фергана | III | ✅ |
| CH | Чач | III | ✅ |
| SM | Самарканд | III | ✅ |
| BK | Бухара | III | ✅ |
| AM | Амуль | IV | ✅ |
| MV | Мерв | IV | ✅ (зелёный фон, вырежу) |
| NS | Нишапур | IV | ✅ |
| RY | Рей | V | ✅ (зелёный фон, вырежу) |
| HM | Хамадан | V | ✅ |
| KR | Керманшах | V | ✅ (зелёный фон, вырежу) |
| CT | Ктесифон | VI | ✅ (зелёный фон, вырежу) |
| KF | Куфа | VI | ✅ (зелёный фон, вырежу) |
| AN | Анбар | VI | ✅ (зелёный фон, вырежу) |
| RQ | Ракка | VII | ✅ (зелёный фон, вырежу) |
| AL | Халеб | VII | ✅ (зелёный фон, вырежу) |
| AT | Антиохия | VII | ✅ |
| DM | Дамаск | VII | ✅ |
| AMR | Аморий | VIII | ✅ |
| NIC | Никея | VIII | ✅ |
| CP | Константинополь | VIII | ✅ |

### CA — Чанъань (земля I) — ✅ в игре; промт для сравнения с Ляньчжоу (столица — величие, а не застава)
```
Painterly gouache vignette of Chang'an, the grand imperial capital of Tang China: a monumental symmetrical view of the city's huge rammed-earth wall with a brick facing and a vast multi-bay gate tower with a double tiled roof, behind it the tall seven-storey brick Big Wild Goose Pagoda and rows of grey-tiled roofs, a broad straight avenue leading to the gate, willows along a canal, Sogdian merchants' stalls by the wall. Silk Road, year 750. Soft brush texture, warm sand and ochre palette with one accent colour, calm warm afternoon light, detailed realistic gouache like a classic adventure game. Wide 2:1 composition, main subject in the middle horizontal band, lower third a simple darker strip of ground. Solid flat pure green #00ff00 background instead of sky. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### DH — Дуньхуан (земля I) — ✅ заменено (v0.55)
```
Painterly gouache vignette of the desert oasis town of Dunhuang: low whitewashed-clay town walls with a small gate, a plain rammed-earth beacon tower on the edge, a row of poplars along a stream, and behind the town a long cliff of the Mogao caves with many small cave entrances and a tall wooden temple facade built against the rock, sand dunes of the Singing Sands behind the cliff. Silk Road, year 750. Soft brush texture, warm sand and ochre palette with one accent colour, calm warm afternoon light, detailed realistic gouache like a classic adventure game. Wide 2:1 composition, main subject in the middle horizontal band, lower third a simple darker strip of ground. Solid flat pure green #00ff00 background instead of sky. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### TF — Турфан (земля II) — ✅ заменено (v0.55)
```
Painterly gouache vignette of the oasis town of Turfan (Gaochang): mud-brick town walls with square towers and a plain arched gate, flat roofs, drying houses with latticed walls for grapes, green vineyards in front, an irrigation channel, and behind the town the red-brown Flaming Mountains with wind-carved furrows. Silk Road, year 750. Soft brush texture, warm sand and ochre palette with one accent colour, calm warm afternoon light, detailed realistic gouache like a classic adventure game. Wide 2:1 composition, main subject in the middle horizontal band, lower third a simple darker strip of ground. Solid flat pure green #00ff00 background instead of sky. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### LZ — Ляньчжоу (земля I) — ✅ заменено (v0.55)
Отличия от Чанъани: **заставный город**, а не столица: низкие глинобитные стены, без большой башни с двойной крышей, без красных знамён; рядом с городом буддийская ступа и загон для верблюдов и лошадей; горы Цилянь стоят близко.
```
Painterly gouache vignette of the rammed-earth frontier garrison town of Liangzhou at the foot of the snowy Qilian mountains: low plain rammed-earth walls with square corner bastions and a small flat-roofed gate house without banners, a white Buddhist stupa and a small temple outside the walls, a wooden corral with Bactrian two-humped camels and horses, a few felt tents of travellers, poplars along an irrigation ditch, the snowy mountains rising very close behind the town. Silk Road, year 750. Soft brush texture, warm sand and ochre palette with one accent colour, calm warm afternoon light, detailed realistic gouache like a classic adventure game. Wide 2:1 composition, main subject in the middle horizontal band, lower third a simple darker strip of ground. Solid flat pure green #00ff00 background instead of sky. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### KU — Куча (земля II)
```
Painterly gouache vignette of the oasis kingdom of Kucha: a Buddhist monastery with stupas by a river, cave temples cut into a red cliff, the Tian Shan mountains in the distance. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### HT — Хотан (земля II)
```
Painterly gouache vignette of the oasis of Khotan: a wide shallow river with white and green jade pebbles, people wading to collect stones far away, orchards and mulberry trees, the snowy Kunlun mountains. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### KS — Кашгар (земля II)
```
Painterly gouache vignette of the oasis town of Kashgar: mud-brick walls, a busy market at the gate with Bactrian camels and bales, the Pamir mountains on the horizon. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### SY — Суяб (земля III) — ✅ заменено (v0.57); было: похож на Чач (одинаковая стена с воротами в центре, те же тополя и юрты); сменить ракурс. В 748 г. город разрушен танским войском — можно сделать полуразрушенные стены
```
Painterly gouache vignette of the ruined town of Suyab in the Chu valley seen from a high ridge, three-quarter view from above and to the left, NOT a frontal wall with a central gate: broken mud-brick walls partly collapsed after the Tang campaign of 748, a roofless citadel on a mound, felt tents of Turkic nomads and grazing horses among the ruins, the winding Chu river and the Tian Shan far behind. Pale cold morning light, grey-green steppe, few trees. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### OS — Фергана (земля III)
```
Painterly gouache vignette of the green Fergana valley: a herd of strong horses in a meadow, vineyards, a mud-brick town under a lone rocky mountain (Sulaiman-Too). Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### CH — Чач (земля III) — ✅ заменено (v0.58.2); было: похож на Суяб, сменить ракурс. Вид с воды, из лодки или с берега напротив, без фронтальной стены с воротами
```
Painterly gouache vignette of the town of Chach (Tashkent oasis) seen from the opposite river bank at water level, low side view along the shore, NOT a frontal wall with a central gate: a cluster of mud-brick houses and a small citadel climbing a bank above the Syr Darya, blossoming orchards, smoke from silver workshops, a wooden landing with a small boat, steppe haze on the horizon. Warm late-afternoon side light, lots of green and water in the foreground. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Mud-brick and rammed-earth architecture, flat roofs, simple unglazed domes at most.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### SM — Самарканд (земля III)
```
Painterly gouache vignette of Sogdian Samarkand on the Afrasiab plateau: mud-brick walls and a citadel on a hill, flat-roofed houses with carved wooden columns, a Zoroastrian fire temple, irrigation canals, a market by the gate. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Mud-brick and rammed-earth architecture, flat roofs, simple unglazed domes at most.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### BK — Бухара (земля III) — Арк Бухары в 750 г. — к проверке
```
Painterly gouache vignette of the oasis town of Bukhara: mud-brick walls, the citadel on a mound, gardens and canals of the Zeravshan, coppersmiths' smoke over the bazaar. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Mud-brick and rammed-earth architecture, flat roofs, simple unglazed domes at most.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### AM — Амуль (земля IV)
```
Painterly gouache vignette of the broad Amu Darya (Oxus) river crossing: flat ferry boats loaded with bales and Bactrian camels, a small mud-brick town on the bank, desert beyond. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Mud-brick and rammed-earth architecture, flat roofs, simple unglazed domes at most.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### MV — Мерв (земля IV) — знамёна Аббасидов — с 747–748 гг.
```
Painterly gouache vignette of the vast walled oasis city of Merv: massive mud-brick walls and a citadel, canals, gardens, black Abbasid banners on the walls. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Mud-brick and rammed-earth architecture, flat roofs, simple unglazed domes at most.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### NS — Нишапур (земля IV) — кяризы — к проверке
```
Painterly gouache vignette of the town of Nishapur at the foot of the Binalud mountains: turquoise miners with baskets on a distant slope, orchards, a line of underground-canal shafts (qanats) across the plain. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Mud-brick and rammed-earth architecture, flat roofs, simple unglazed domes at most.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### RY — Рей (земля V)
```
Painterly gouache vignette of the ancient city of Rayy at the foot of the Alborz mountains: a fortress on a rocky hill, flat-roofed bazaars and caravan yards on the plain, carpets drying on the walls. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Mud-brick and rammed-earth architecture, flat roofs, simple unglazed domes at most.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### HM — Хамадан (земля V)
```
Painterly gouache vignette of old Ecbatana (Hamadan) at the foot of snowy Mount Alvand: mud-brick walls, purple crocus fields of saffron in the foreground in autumn. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Mud-brick and rammed-earth architecture, flat roofs, simple unglazed domes at most.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### KR — Керманшах (земля V)
```
Painterly gouache vignette of the carved arches of the Sasanian rock reliefs of Taq-e Bostan above a spring-fed pool, the Zagros mountains, a caravan road leading west to Iraq. Silk Road, year 750, Tang era. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Mud-brick and rammed-earth architecture, flat roofs, simple unglazed domes at most.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Japanese-style pagodas, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### CT — Ктесифон (земля VI) — арка Таки-Кисра в 750 г. стояла
```
Painterly gouache vignette of the ruined Sasanian palace of Ctesiphon: the colossal brick arch of Taq Kasra standing by the Tigris, a living town of flat roofs and date palms around it, river boats. year 750, early Abbasid caliphate. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no crescent finials, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### KF — Куфа (земля VI) — мечеть Куфы перестроена в 670 г.; минарета не было
```
Painterly gouache vignette of the garrison city of Kufa on the Euphrates: a large square courtyard mosque with a flat-roofed colonnaded hall and no minaret, mud-brick houses, dense date palm groves, a river landing. year 750, early Abbasid caliphate. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no crescent finials, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### AN — Анбар (земля VI)
```
Painterly gouache vignette of the fortress town of Anbar at a ford of the Euphrates: double mud-brick walls, long granary storehouses, river boats and grain sacks, flat green fields of the Sawad. year 750, early Abbasid caliphate. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no crescent finials, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### RQ — Ракка (земля VII) — гончарные мастерские — с 770-х, условность
```
Painterly gouache vignette of the river town of Raqqa (Callinicum) where the Balikh meets the Euphrates: mud-brick walls, smoke from pottery kilns, poplars and fields along the river. year 750, early Abbasid caliphate. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no crescent finials, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### AL — Халеб (земля VII)
```
Painterly gouache vignette of the city of Aleppo: a fortified citadel on a high round mound above the town, stone houses with flat roofs, olive groves around, soap makers' stacked bars drying in a yard. year 750, early Abbasid caliphate. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no crescent finials, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### AT — Антиохия (земля VII)
```
Painterly gouache vignette of the city of Antioch on the Orontes: old Roman walls climbing the steep Mount Silpius, a colonnaded street, church domes, the river with a stone bridge. year 750, early Abbasid caliphate. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no crescent finials, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### DM — Дамаск (земля VII) — ✅ готово; минареты Омейядской мечети не рисуем (поздние надстройки)
```
Painterly gouache vignette of the city of Damascus: the great Umayyad mosque with a gabled prayer hall and a central dome in a walled courtyard, the Barada river, green orchards of the Ghouta, glassblowers' furnaces. year 750, early Abbasid caliphate. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no crescent finials, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### AMR — Аморий (земля VIII)
```
Painterly gouache vignette of the Byzantine fortress city of Amorium on the bare Anatolian plateau: strong stone walls with square towers, a church dome inside, vineyards and wine jars on the slopes. year 750, Byzantine Empire. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Ottoman minarets, no crescent, no mosques, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### NIC — Никея (земля VIII)
```
Painterly gouache vignette of the Byzantine city of Nicaea on the shore of a calm lake: Roman walls with round towers and a grand gate, the domed church of Hagia Sophia of Nicaea, hills behind. year 750, Byzantine Empire. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Ottoman minarets, no crescent, no mosques, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

### CP — Константинополь (земля VIII) — ✅ заменено (v0.58.2) — у Святой Софии в 750 г. нет минаретов — обязательно
```
Painterly gouache vignette of Constantinople from the Golden Horn, in the same style as the other city covers (warm gouache, soft sky at the top, no flat #00ff00 needed if the sky is painted): the great dome of Hagia Sophia without any minarets, sea walls, merchant ships and boats, the Bosporus in evening light. year 750, Byzantine Empire. Soft brush texture, warm sand and ochre palette with one accent colour, calm light. Wide 2:1 composition, main subject in the middle horizontal band, lower third simple and darker (ground or shadow). Historically plausible 8th-century architecture. No people in close-up, no text, no frame. 1792x896.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Ottoman turbans, no Ottoman minarets, no crescent, no mosques, no gunpowder weapons, no modern objects, no text, no watermark, no frame.
```

Пояснения к сюжетам — по `fact-registry.md`. Что помечено «к проверке» или «условность», рисуем как игровое допущение.


## 4. Силуэты городов для полосы пути — листы по землям

Появляются при выходе, прибытии и стоянке. **Один промт = один лист = одна земля** (до 4 городов, каждый в своей полосе). Лист 1536 × 1024, каждая полоса около 1536 × 230; нарезаю и довожу до 1280 × 300, основание стены на y = 292, ворота по центру. Пока в игре не используются. Внешний вид — по обложкам города (раздел 3), без людей.

Заготовка листа (подставить строки городов):
```
Game asset sheet 1536x1024 with N separate horizontal strips stacked top to bottom (N = number of cities below), each strip
about 1536x230, separated by 60 px of empty transparent gap (if transparency is impossible use flat #00ff00).
Each strip is a side-view silhouette of one walled city in 750 CE, gate in the center of the strip, wall base on a straight
horizontal line at the bottom of the strip, flat orthographic side view, no ground, no sky, no people, no cast shadows,
painterly gouache with soft brush texture, muted warm palette, same style in all strips.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture, no text, no frame.
```

### Силуэты городов, версия 2 (v0.56) — только постройки

**Как теперь в игре.** Город стоит на горизонте **между дальним слоем (горы, дюны) и средним планом**, высотой около 35% сцены. Кусты, деревья и холмы среднего плана частично закрывают его основание, так город выглядит далёким. Горы, скалы и пещеры, нарисованные в самом силуэте, спорят с горами дальнего слоя (особенно у Кашгара, Дуньхуана, Кучи, Керманшаха, Турфана). Поэтому во второй версии рисуем **только сам город**.

**Что можно:** городские стены, ворота (по центру), башни, крыши и купола зданий за стеной, цитадель на невысоком искусственном холме, деревья внутри и у стен, дорога к воротам, несколько животных у ворот (верблюды, лошади, ослы), небольшие лодки у причала, если город стоит на реке.
**Чего нельзя:** горы, скалы, утёсы, пещеры, большие холмы, дальний пейзаж, небо, облака, море и широкая река на весь кадр, люди крупным планом.

Силуэт видят мелко, поэтому контур должен читаться: крупные ворота, 2–3 заметные башни, ясный верх. Края полосы спокойные (просто стена или деревья).

Заготовка листа (вместо прежней, подставить строки городов):
```
Game asset sheet 1536x1024 with N separate horizontal strips stacked top to bottom (N = number of cities below), each strip
about 1536x230, separated by 60 px of flat pure #00ff00. Each strip is a side-view of ONE walled city in 750 CE seen from
the road: ONLY man-made structures and what stands right by them: the city wall, the main gate in the centre of the strip,
towers, roofs and domes of buildings behind the wall, a citadel on a low artificial mound, trees inside and along the
walls, a short road leading to the gate, two or three pack animals by the gate. Wall base on a straight horizontal line at
the bottom of the strip, flat orthographic side view. Strong readable outline: a large gate and two or three prominent
towers. Calm simple left and right ends (plain wall or trees).
NO mountains, NO cliffs, NO rock faces, NO caves, NO big hills, NO distant landscape, NO sky, NO clouds, NO sea, NO wide
river across the strip, no people in close-up, no cast shadows. Everything outside the city is flat pure #00ff00.
Painterly gouache with soft brush texture, muted warm palette, same style in all strips.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture, no text, no frame.
```

Особые города: **Дуньхуан** — без скал Могао, вместо них сторожевая башня и ступа за стеной; **Куча** — без красной скалы с пещерами, две белые ступы над стеной; **Керманшах** — без скальных рельефов, каменные ворота и тополя; **Турфан** — без Огненных гор, виноградные навесы над стеной; **Константинополь** и **Никея** — без моря и кораблей, стена с кирпичными полосами и купол церкви за ней; **Ктесифон** — арка Таки-Кисра как главный силуэт, без реки.

Строки городов в листах ниже остаются прежними, но в каждой полосе убрать горы и скалы из описания.

### Лист: земля I — Чанъань, Ляньчжоу, Дуньхуан
```
Game asset sheet 1536x1024 with 3 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of empty transparent gap (if transparency is impossible use flat #00ff00). Each strip is a side-view silhouette of one walled city in 750 CE, gate in the center of the strip, wall base on a straight horizontal line at the bottom of the strip, flat orthographic side view, no ground, no sky, no people, no cast shadows, painterly gouache, soft brush texture, muted warm palette, same style in all strips.
TOP strip: the Tang capital Chang'an: huge rammed-earth walls with a double-roofed timber gate tower and a few tiled roofs behind.
MIDDLE strip: the rammed-earth fortress town of Liangzhou at the foot of the snowy Qilian mountains, a caravan of Bactrian two-humped camels at the gate, Tang banners on the wall.
BOTTOM strip: the desert oasis town of Dunhuang: mud-brick walls, a plain beacon tower, a cliff with cave temples at the side.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture, no text, no frame.
```

### Лист: земля II — Турфан, Куча, Хотан, Кашгар
```
Game asset sheet 1536x1024 with 4 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of empty transparent gap (if transparency is impossible use flat #00ff00). Each strip is a side-view silhouette of one walled city in 750 CE, gate in the center of the strip, wall base on a straight horizontal line at the bottom of the strip, flat orthographic side view, no ground, no sky, no people, no cast shadows, painterly gouache, soft brush texture, muted warm palette, same style in all strips.
TOP strip: the oasis town of Turfan: mud-brick walls and flat roofs, vine drying houses, red Flaming Mountains behind.
SECOND strip: the oasis kingdom of Kucha: a Buddhist monastery with stupas by a river, cave temples cut into a red cliff, the Tian Shan mountains in the distance.
THIRD strip: the oasis of Khotan: a wide shallow river with white and green jade pebbles, people wading to collect stones far away, orchards and mulberry trees, the snowy Kunlun mountains.
BOTTOM strip: the oasis town of Kashgar: mud-brick walls, a busy market at the gate with Bactrian camels and bales, the Pamir mountains on the horizon.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture, no text, no frame.
```

### Лист: земля III-а — Суяб, Фергана, Чач
```
Game asset sheet 1536x1024 with 3 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of empty transparent gap (if transparency is impossible use flat #00ff00). Each strip is a side-view silhouette of one walled city in 750 CE, gate in the center of the strip, wall base on a straight horizontal line at the bottom of the strip, flat orthographic side view, no ground, no sky, no people, no cast shadows, painterly gouache, soft brush texture, muted warm palette, same style in all strips.
TOP strip: the town of Suyab in the Chu valley: mud-brick walls and a citadel in green steppe, plain felt tents of Turkic nomads and grazing horses nearby, the Tian Shan behind.
MIDDLE strip: the green Fergana valley: a herd of strong horses in a meadow, vineyards, a mud-brick town under a lone rocky mountain (Sulaiman-Too).
BOTTOM strip: the town of Chach (Tashkent oasis): mud-brick walls and a small citadel by a river, orchards and silver workshops, steppe on the horizon.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture, no text, no frame.
```

### Лист: земля III-б — Самарканд, Бухара
```
Game asset sheet 1536x1024 with 2 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of empty transparent gap (if transparency is impossible use flat #00ff00). Each strip is a side-view silhouette of one walled city in 750 CE, gate in the center of the strip, wall base on a straight horizontal line at the bottom of the strip, flat orthographic side view, no ground, no sky, no people, no cast shadows, painterly gouache, soft brush texture, muted warm palette, same style in all strips.
TOP strip: Sogdian Samarkand on the Afrasiab plateau: mud-brick walls and a citadel on a hill, flat-roofed houses with carved wooden columns, a Zoroastrian fire temple, irrigation canals, a market by the gate.
BOTTOM strip: the oasis town of Bukhara: mud-brick walls, the citadel on a mound, gardens and canals of the Zeravshan, coppersmiths' smoke over the bazaar.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture, no text, no frame.
```

### Лист: земля IV — Амуль, Мерв, Нишапур
```
Game asset sheet 1536x1024 with 3 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of empty transparent gap (if transparency is impossible use flat #00ff00). Each strip is a side-view silhouette of one walled city in 750 CE, gate in the center of the strip, wall base on a straight horizontal line at the bottom of the strip, flat orthographic side view, no ground, no sky, no people, no cast shadows, painterly gouache, soft brush texture, muted warm palette, same style in all strips.
TOP strip: the broad Amu Darya (Oxus) river crossing: flat ferry boats loaded with bales and Bactrian camels, a small mud-brick town on the bank, desert beyond.
MIDDLE strip: the vast walled oasis city of Merv: massive mud-brick walls and a citadel, canals, gardens, black Abbasid banners on the walls.
BOTTOM strip: the town of Nishapur at the foot of the Binalud mountains: turquoise miners with baskets on a distant slope, orchards, a line of underground-canal shafts (qanats) across the plain.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture, no text, no frame.
```

### Лист: земля V — Рей, Хамадан, Керманшах
```
Game asset sheet 1536x1024 with 3 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of empty transparent gap (if transparency is impossible use flat #00ff00). Each strip is a side-view silhouette of one walled city in 750 CE, gate in the center of the strip, wall base on a straight horizontal line at the bottom of the strip, flat orthographic side view, no ground, no sky, no people, no cast shadows, painterly gouache, soft brush texture, muted warm palette, same style in all strips.
TOP strip: the ancient city of Rayy at the foot of the Alborz mountains: a fortress on a rocky hill, flat-roofed bazaars and caravan yards on the plain, carpets drying on the walls.
MIDDLE strip: old Ecbatana (Hamadan) at the foot of snowy Mount Alvand: mud-brick walls, purple crocus fields of saffron in the foreground in autumn.
BOTTOM strip: the carved arches of the Sasanian rock reliefs of Taq-e Bostan above a spring-fed pool, the Zagros mountains, a caravan road leading west to Iraq.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture, no text, no frame.
```

### Лист: земля VI — Ктесифон, Куфа, Анбар
```
Game asset sheet 1536x1024 with 3 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of empty transparent gap (if transparency is impossible use flat #00ff00). Each strip is a side-view silhouette of one walled city in 750 CE, gate in the center of the strip, wall base on a straight horizontal line at the bottom of the strip, flat orthographic side view, no ground, no sky, no people, no cast shadows, painterly gouache, soft brush texture, muted warm palette, same style in all strips.
TOP strip: the ruined Sasanian palace of Ctesiphon: the colossal brick arch of Taq Kasra standing by the Tigris, a living town of flat roofs and date palms around it, river boats.
MIDDLE strip: the garrison city of Kufa on the Euphrates: a large square courtyard mosque with a flat-roofed colonnaded hall and no minaret, mud-brick houses, dense date palm groves, a river landing.
BOTTOM strip: the fortress town of Anbar at a ford of the Euphrates: double mud-brick walls, long granary storehouses, river boats and grain sacks, flat green fields of the Sawad.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture, no text, no frame.
```

### Лист: земля VII — Ракка, Халеб, Антиохия, Дамаск
```
Game asset sheet 1536x1024 with 4 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of empty transparent gap (if transparency is impossible use flat #00ff00). Each strip is a side-view silhouette of one walled city in 750 CE, gate in the center of the strip, wall base on a straight horizontal line at the bottom of the strip, flat orthographic side view, no ground, no sky, no people, no cast shadows, painterly gouache, soft brush texture, muted warm palette, same style in all strips.
TOP strip: the river town of Raqqa (Callinicum) where the Balikh meets the Euphrates: mud-brick walls, smoke from pottery kilns, poplars and fields along the river.
SECOND strip: the city of Aleppo: a fortified citadel on a high round mound above the town, stone houses with flat roofs, olive groves around, soap makers' stacked bars drying in a yard.
THIRD strip: the city of Antioch on the Orontes: old Roman walls climbing the steep Mount Silpius, a colonnaded street, church domes, the river with a stone bridge.
BOTTOM strip: the city of Damascus: the great Umayyad mosque with a gabled prayer hall and a central dome in a walled courtyard, the Barada river, green orchards of the Ghouta, glassblowers' furnaces.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture, no text, no frame.
```

### Лист: земля VIII — Аморий, Никея, Константинополь
```
Game asset sheet 1536x1024 with 3 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of empty transparent gap (if transparency is impossible use flat #00ff00). Each strip is a side-view silhouette of one walled city in 750 CE, gate in the center of the strip, wall base on a straight horizontal line at the bottom of the strip, flat orthographic side view, no ground, no sky, no people, no cast shadows, painterly gouache, soft brush texture, muted warm palette, same style in all strips.
TOP strip: the Byzantine fortress city of Amorium on the bare Anatolian plateau: strong stone walls with square towers, a church dome inside, vineyards and wine jars on the slopes.
MIDDLE strip: the Byzantine city of Nicaea on the shore of a calm lake: Roman walls with round towers and a grand gate, the domed church of Hagia Sophia of Nicaea, hills behind.
BOTTOM strip: Constantinople from the Golden Horn: the great dome of Hagia Sophia without any minarets, sea walls, merchant ships and boats, the Bosporus in evening light.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture, no text, no frame.
```

Для Константинополя (лист VIII) и Дамаска (лист VII) — без минаретов: купол Святой Софии без башен, Омейядская мечеть с двускатным залом и куполом.

## 4б. Фоны входа в город — «внутри» и «у города» (новое, v0.46)

**Зачем.** Сейчас в городе над карточками висит та же полоса пути, и не всегда понятно, где ты. Нужны полосы, которые игра подставит по ситуации: пока ты в городе — внутренние виды (двор караван-сарая, базар, площадь, улица с воротами); на выходе и при прибытии — виды «у города» (стена с башнями, ворота с дорогой, руины, окраина). Рисуйте по очереди; игра подхватит, как только файлы появятся (имена см. ниже), код ещё не подключён.

**Один промт — один холст**, на холсте несколько полос друг под другом, как в разделе 1. Каждая полоса самостоятельна, повторяется по горизонтали без шва. Людей и животных не рисовать: караван на сцене рисует игра.

**Общий хвост для холстов 4б.1–4б.2** (вписан в промты):
```
One game asset sheet 1536x1024 with FOUR separate horizontal strips stacked top to bottom, each strip about 1536x230,
separated by 40 px of empty transparent gap (if transparency is impossible use flat #00ff00 in the gaps).
Each strip is a 2D side-view game background, flat orthographic side view, seamless tileable horizontally
(left edge continues the right edge), content fills the strip width evenly, buildings stand on one common ground line
near the bottom of the strip, a pale dirt road runs along the bottom third, no sky, no sun, no moon, no cast shadows,
no people, no animals, no text, no letters, no frame. Painterly gouache, soft brush texture, muted warm palette.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 4б.1 Холст «внутри города» → `in_caravanserai`, `in_bazaar`, `in_square`, `in_street`
```
Four strips, top to bottom:
1. in_caravanserai: inner courtyard of a Silk Road caravanserai, 8th century. Long two-storey arcade of mud brick
   with round arches along the back, wooden gallery, empty stone water trough, a few stacked empty bales and wooden
   hitching posts, a well with a low stone rim.
2. in_bazaar: covered market street, 8th century. Rows of wooden stalls with striped cloth awnings in faded red, ochre
   and indigo, empty counters with baskets, pots and cloth rolls, hanging lamps, mud brick walls behind.
3. in_square: town square in front of a congregational hall, 8th century. Low wide hall with a flat roof and a tall
   arched entrance, a few trees, a stone basin with water, packed earth floor.
4. in_street: narrow city street with a gate arch, 8th century. Mud brick walls with wooden doors, a large arch in the
   middle of the strip, wooden lattice windows, climbing vine, small lanterns.
Common tail: (вставить общий хвост выше).
```

### 4б.2 Холст «у города» → `out_wall`, `out_gate`, `out_ruins`, `out_outskirts`
```
Four strips, top to bottom:
1. out_wall: long city wall of rammed earth and brick, 8th century, square towers every few hundred px, crenellations,
   weathered, a few dry shrubs at the foot.
2. out_gate: one large city gate in the wall, 8th century, tall arched passage with a double wooden door half open,
   two flanking towers, a pale road leading into the opening. Gate centred; left and right edges only plain wall so it tiles.
3. out_ruins: ruined ancient town, collapsed mud brick walls, broken arch, half-buried columns, sand drifts, dry weeds.
4. out_outskirts: outskirts of an oasis city, mud brick farm walls, small watchtower, irrigation channel, poplars and
   orchards, haystacks, low fences.
Common tail: (вставить общий хвост выше).
```

### 4б.3 Виды «в городе» и «у города» по землям — 8 холстов (v0.56, делать в первую очередь)

**Почему.** Первые листы 4б.1–4б.2 нарисованы в одном среднеазиатском стиле. В Чанъане стоят руины с колоннами, а у ворот круглые иранские арки — так нельзя. Пока новых листов нет, в Китае и Византии показывается прежний фон, а руины с колоннами только в Ираке и Сирии.

**Как устроено в игре сейчас.** Вид выбирается при входе в город и стоит одной картинкой по центру сцены, без повторения и зеркала. Значит, полоса **не обязана быть бесшовной**, но у неё должен быть ясный центр, а края спокойные (плоская стена, деревья, пустая земля), чтобы картинка не обрывалась на середине здания.

**Один промт — один холст на землю**, на холсте 4 полосы: две «в городе» и две «у города». Людей и животных не рисовать: караван рисует игра.

**Общий хвост для всех 8 холстов:**
```
One game asset sheet 1536x1024 with FOUR separate horizontal strips stacked top to bottom, each strip about 1536x230,
separated by 40 px of flat pure #00ff00 (or transparent). Each strip is a 2D side-view game background, flat orthographic
side view, buildings stand on one common ground line near the bottom of the strip, a pale packed-earth ground along the
bottom fifth. Each strip has a clear centre of interest and calm, simple left and right ends (plain wall, trees or empty
ground), NOT cut through a building. No sky, no sun, no moon, no cast shadows, no people, no animals, no text, no letters,
no readable signs, no frame. Painterly gouache, soft brush texture, muted warm palette, the same style as a calm
background layer. 8th century, year 750.
```

Полосы на каждом холсте всегда в этом порядке (так я нарежу):
1. `in_market_<N>` — рынок или торговая улица;
2. `in_yard_<N>` — двор караван-сарая, подворья или городская площадь;
3. `out_gate_<N>` — городские ворота и стена;
4. `out_edge_<N>` — окраина: сады, поля, вода, дорога к городу.

`<N>` — номер земли: I…VIII. Файл холста: `assets/source/scene/city_<N>.png`.

#### I. Врата Поднебесной — Чанъань, Ляньчжоу, Дуньхуан (империя Тан)
```
Tang dynasty Chinese city, northwest China, year 750. Four strips, top to bottom:
1. in_market: the West Market of a Tang city: a straight market lane between rows of single-storey timber shop fronts
   with grey clay-tile roofs and slightly upturned eaves, wooden lattice shutters, red-lacquered posts, cloth awnings,
   empty counters with silk bolts, lacquer boxes and ceramic jars, a drum tower with a tiled hip roof in the centre.
2. in_yard: courtyard of a Tang inn for foreign merchants: a timber gallery with red posts and grey tile roofs on three
   sides, white plastered walls, a stone well in the centre, empty wooden racks for bales, a willow tree.
3. out_gate: a Tang city gate: a long rammed-earth city wall, light ochre, with a multi-storey timber gate tower with grey
   tiled hip roofs on top; the passage below is a TRAPEZOIDAL timber-framed opening with heavy wooden doors, NOT a round
   arch; red-lacquered timber, plain wall at both ends.
4. out_edge: loess farmland outside the walls: millet fields, rows of willows and elms along a canal, low rammed-earth
   farmyard walls with tiled gate roofs, a distant beacon tower on a loess hill.
Avoid: no round arches, no domes, no minarets, no Islamic or Persian architecture, no Greek or Roman columns,
no Japanese-style pagodas, no pagodas with more than seven roofs, no Ming or Qing details, no brick-faced Ming wall,
no lanterns with characters, no dromedary.
```

#### II. Ожерелье оазисов — Турфан, Куча, Хотан, Кашгар (оазисы Таримской впадины)
```
Tarim basin oasis town (Kucha, Khotan, Turfan), year 750, Buddhist kingdoms under the Tang Protectorate of Anxi. Four strips:
1. in_market: an oasis bazaar street: flat-roofed mud-brick houses with wooden posts and beams, felt and cotton awnings,
   stalls with jade pieces, carpets, felt, dried fruit, melons and grapes, a small whitewashed Buddhist stupa behind.
2. in_yard: courtyard of a mud-brick caravan inn under poplars: a wooden verandah on carved posts, a grape trellis
   over the yard, a clay water basin, stacked empty bales.
3. out_gate: a rammed-earth town wall with square towers and a modest gate with a small timber gatehouse and a grey tiled
   roof (Tang garrison style); simple rectangular wooden-lintel passage.
4. out_edge: oasis edge: irrigation canals, tall poplar rows, vineyards on trellises, mulberry trees, mud-brick farmhouses,
   the desert beginning at one end.
Avoid: no round Persian arches, no domes, no minarets, no Islamic architecture, no Greek or Roman columns, no blue tiles,
no dromedary.
```

#### III. Согдийские сады — Самарканд, Бухара, Чач, Фергана, Суяб (Согд и Мавераннахр)
```
Sogdian city (Samarkand, Bukhara, Panjikent), year 750. Four strips:
1. in_market: a Sogdian bazaar street: two-storey houses of mud brick with flat roofs, open wooden halls on carved wooden
   columns, rows of shops with cloth awnings, silver and glass vessels, silk bolts, carpets.
2. in_yard: courtyard of a rich Sogdian merchant house: a reception hall with carved wooden columns and a flat timber
   roof, a raised platform with rugs, walls with faded painted friezes (abstract, no readable figures), vines and a
   small pool.
3. out_gate: the city wall of Afrasiab type: thick mud-brick wall with rounded towers, a gate with a flat-topped or
   slightly pointed passage under a mud-brick gatehouse, a moat with a small bridge.
4. out_edge: Zeravshan valley: orchards of apricot and pomegranate, irrigation ditches, vineyards, mud-brick farm
   walls, a small fire temple with a flat roof.
Avoid: no blue tiled domes, no minarets, no madrasas, no Timurid or Registan architecture, no Greek or Roman columns,
no Chinese roofs, no dromedary.
```

#### IV. Земля восхода — Амуль, Мерв, Нишапур (Хорасан)
```
Khorasan city (Merv, Nishapur), early Abbasid time, year 750. Four strips:
1. in_market: a covered bazaar street of unbaked brick with small unglazed brick domes and round light openings,
   shops with cotton cloth, turquoise, ceramics, dried fruit, cloth awnings.
2. in_yard: inner courtyard of a Khorasan caravanserai: one-storey brick arcade with pointed arches, a large iwan
   (vaulted open hall) in the centre, a cistern with a small dome, stacked bales.
3. out_gate: a huge mud-brick city wall with closely set round towers and a strong gate with a pointed arch passage,
   black cloth banners on poles above the gate (Abbasid black), dry moat.
4. out_edge: oasis edge in the Karakum: canals, cotton and melon fields, a fortified mud-brick manor (koshk) with
   corrugated walls, mulberry trees, sand dunes at one end.
Avoid: no blue tiled domes, no minarets, no madrasas, no Timurid or Seljuk architecture, no Greek or Roman columns,
no Chinese roofs, no dromedary.
```

#### V. Семь стен — Рей, Хамадан, Керманшах (Джибаль, древняя Мидия)
```
Iranian plateau town (Rey, Hamadan, Kermanshah), year 750. Four strips:
1. in_market: a bazaar street climbing a slope: stone and mud-brick houses with flat roofs and wooden balconies,
   shops with woollen cloth, leather, copper vessels, cloth awnings, poplars.
2. in_yard: courtyard of a stone caravanserai: rubble-stone walls, round Sasanian barrel vaults, a large vaulted iwan,
   a spring-fed stone basin, a plane tree.
3. out_gate: a stone and mud-brick wall on a rocky slope with a gate of a round Sasanian arch between two massive towers.
4. out_edge: high valley farmland: poplars and walnut trees, stone field walls, a qanat line of mounds, a water mill,
   bare mountain slopes at one end.
Avoid: no blue tiled domes, no minarets, no Timurid or Seljuk architecture, no Greek or Roman columns, no Chinese roofs,
no dromedary.
```

#### VI. Две великие реки — Ктесифон, Куфа, Анбар (Ирак, Савад)
```
Mesopotamian city (Kufa, Anbar, Ctesiphon), early Abbasid time, year 750. Four strips:
1. in_market: a riverside market: fired-brick and mud-brick houses with flat roofs on palm-trunk beams, shade roofs of
   palm fronds and reed mats over the stalls, dates, grain sacks, pottery jars, reed baskets.
2. in_yard: a large town square in front of a congregational mosque of the early type: a long low hall with a flat roof
   on many columns (hypostyle), plain brick walls, NO minaret, a palm grove beside.
3. out_gate: a fired-brick city wall with round towers and a plain arched gate, a canal with a brick bridge in front.
4. out_edge: canal country: date palm groves, irrigation canals with wooden water-lifting sweeps, reed huts, small
   river boats moored at a bank.
Avoid: no minarets, no blue tiled domes, no Ottoman architecture, no Greek or Roman columns, no Chinese roofs.
```

#### VII. Пальмовые земли — Ракка, Халеб, Антиохия, Дамаск (Сирия, аш-Шам)
```
Syrian city (Damascus, Aleppo, Antioch), year 750. Four strips:
1. in_market: a long colonnaded street of the late Roman type turned into a market: limestone columns with simple
   capitals, small shops built between the columns, cloth awnings, glass vessels, olive oil jars, soap, textiles.
2. in_yard: courtyard of an Umayyad-period house or khan: limestone arcades with round arches, a fountain basin,
   cypress and citrus trees, wooden doors.
3. out_gate: a limestone city wall of Roman-Byzantine masonry with square towers and a round-arched gate with three
   openings (a large central arch and two small side ones).
4. out_edge: Ghouta-like orchards: olive and fig groves, cypresses, stone field walls, a water channel, a ruined Roman
   column or two in a field.
Avoid: no minarets, no blue tiled domes, no Ottoman architecture, no Gothic or Crusader castles, no Chinese roofs.
```

#### VIII. Золотой Рог — Аморий, Никея, Константинополь (земли ромеев, Византия)
```
Byzantine city (Constantinople, Nicaea, Amorium), year 750. Four strips:
1. in_market: a Byzantine market street (embolos): a stone portico with round arches and columns, shops with wooden
   shutters under it, two-storey houses of brick and stone in alternating courses with wooden balconies and red clay
   tile roofs, silk and spices on the counters.
2. in_yard: a small forum or square in front of a domed church: brick and stone church with a shallow dome and arched
   windows, NO minarets, NO crescent, a marble column with a cross on top, plane trees.
3. out_gate: a land wall of the Theodosian type: limestone with red brick bands, a tall square tower on each side of a
   round-arched gate, a moat and a low outer wall in front.
4. out_edge: suburbs: vineyards and gardens behind stone walls, cypresses, a small monastery with a red-tile roof, a road
   paved with stone.
Avoid: no minarets, no crescent, no mosques, no Ottoman architecture, no Gothic churches, no onion domes, no Chinese roofs.
```

**Проверка до отправки:** нет людей, животных, подписей; четыре полосы в нужном порядке; здания на одной линии у низа; у каждой полосы ясный центр и спокойные края; в землях I–II нет круглых арок и куполов, в VI–VIII нет минаретов.

## 4в. Вставки на пути — редкие объекты (новое, v0.46.2)

**Зачем.** Руины, дальние селения, колодцы и кладбища больше не нарисованы в тайлах фона (там они повторялись каждые 340 px). Игра будет ставить их отдельно: **1–3 вставки за путь**, в случайных местах, на среднем плане, с обычной прокруткой. Для коротких путей (до 5 дней) одна. Один и тот же объект подряд не повторяется.

**Как рисовать.** Один холст на землю: **8 объектов в ряд на одной линии земли, 1536 × 512** (ячейка около 190 × 300), между объектами пустой зазор не меньше 40 px (прозрачный; если нельзя, плоский #00ff00). Объекты разные, без людей и животных, вид сбоку, без теней на землю, без неба. Основание каждого объекта чёткое, на общей линии у нижнего края. Нарезаю по ячейкам сам.

**Общий хвост для всех земель:**
```
One game asset sheet 1536x512: EIGHT separate small standalone landscape objects in one row, evenly spaced, each about 190x300,
all standing on one common ground line near the bottom, separated by at least 40 px of empty transparent gap (if transparency
is impossible use flat #00ff00). Flat orthographic side view, 2D game prop, painterly gouache, soft brush texture, muted warm
palette, background layer style (slightly desaturated, calm), no cast shadows, no sky, no people, no animals, no text, no letters, no frame.
Avoid: no blue tiled domes, no minarets, no Timurid or Registan architecture, no modern objects.
```

Объекты по землям (в промте перечислить 8 пунктов, в порядке слева направо):

| Земля | 8 объектов |
|---|---|
| I Китай и Хэси | 1) глиняный маяк-фэнсуй на холме; 2) обломок утрамбованной стены с бойницами; 3) заброшенная сторожевая башня; 4) колодец с журавлём; 5) курган с каменной стелой; 6) разорённый хутор из глиняных стен; 7) ряд ив у арыка с каменным мостиком; 8) дорожный столб-веха с навесом |
| II Таримские оазисы | 1) занесённая песком ступа; 2) руины глиняного дома с торчащими балками; 3) дальнее селение за тополями, плоские крыши; 4) колодец с воротом; 5) полуразрушенная сторожевая башня; 6) кладбище с низкими глиняными надгробиями; 7) засохшее дерево с тряпичными лентами; 8) разбитый каменный арык с мостом |
| III Семиречье, Фергана, Согд | 1) круглые каменные могилы-курганы с каменными стелами; 2) дальняя глиняная крепость на холме; 3) колодец с каменным срубом; 4) кладбище с глиняными мавзолеями-куполками; 5) руины сторожевой башни; 6) селение с плоскими крышами среди тополей; 7) каменная баба на кургане, вид сбоку; 8) арычный мостик под деревьями |
| IV Хорасан | 1) руины сасанидского глиняного дома с аркой; 2) колодец-кяриз с ветровой башней-бадгиром; 3) дальняя ферма с садом и стеной; 4) кладбище с глиняными надгробиями; 5) заброшенный караван-сарай без крыши; 6) глиняная башня-голубятня; 7) ряд тополей и канал; 8) разрушенная плотина с водяным колесом |
| V Иранское нагорье | 1) руины сасанидской каменной арки без украшений; 2) каменный колодец с навесом; 3) дальняя деревня из глиняных домов на склоне; 4) кладбище с плоскими каменными плитами; 5) ступенчатая каменная башня огнепоклонников на скале; 6) разбитая каменная мостовая со столбиками; 7) пастушья загородка из камней; 8) одинокий старый чинар у родника |
| VI Месопотамия | 1) остатки кирпичной арки на равнине; 2) колодец с воротом у финиковых пальм; 3) селение из тростниковых и кирпичных хижин; 4) кладбище с низкими кирпичными надгробиями; 5) заброшенная ирригационная башня; 6) руины зиккурата, ступенчатый холм; 7) пальмовая роща у канала; 8) разбитая кирпичная дамба |
| VII Сирия | 1) римская колоннада, три колонны с обломками; 2) каменный колодец с желобом; 3) дальнее селение из плоских каменных домов; 4) кладбище с каменными плитами среди олив; 5) заброшенная византийская церковь без крыши; 6) ряд мёртвых городов-«каменных ульев»; 7) пастушья башня-мандра; 8) рощица олив и каменная ограда |
| VIII Анатолия | 1) византийская сторожевая башня на скале; 2) каменный колодец под деревом; 3) селение из каменных домов с красными черепичными крышами; 4) кладбище с каменными крестами; 5) руины церкви с полукруглой апсидой; 6) каменный римский мост; 7) виноградник с каменной оградой; 8) пещерные жилища в скале, вид сбоку |

**Пустыня** (общая для всех земель) — добавляйте отдельным холстом: 1) полузанесённая песком башня; 2) колодец с воротом и деревом; 3) кости верблюда и каменная вешка; 4) руины глиняной хижины; 5) кладка камней-ориентиров; 6) остатки глиняной стены; 7) одинокий высохший тополь; 8) курган из камней.

**Проверка до отправки:** объекты стоят на общей линии и не слипаются, без людей и животных, нет подписей, объекты разные по силуэту.

**Файлы:** листы в `assets/source/scene/ins_<земля>.png` (`ins_I.png`… `ins_VIII.png`, `ins_desert.png`). Нарезку и подключение сделаю сам: появятся «вставки» в коде, на путь выпадает 1–3 штуки.


### 4в-2. Дозаказ вставок (v0.55) — что уже есть и чего не хватает

**Уже принято** (присланная партия, нарезано в `assets/scene/inserts/inserts_atlas.webp`, 29 объектов, координаты в `inserts_atlas.json`): часть объектов для земель I–VIII и пустыни. Остальное нужно дорисовать по спискам ниже.

**Что не так с присланными листами:** на многих листах объекты стоят на сплошной полосе земли, поэтому пришлось резать по просветам. **Правило для всех дозаказов:** каждый объект на собственном маленьком пятачке земли, между объектами **не меньше 60 px** ровного #00ff00 без земли, дыма и теней.

Шаблон холста тот же (1536 × 512, 8 объектов в ряд), хвост промта из 4в без изменений, плюс строка:
```
Each object stands on its own small separate ground patch; between objects at least 60 px of flat pure #00ff00 with no ground strip, no smoke, no shadow.
```

| Холст | 8 объектов (слева направо) |
|---|---|
| Месопотамия (дозаказ) | 1) кирпичная арка-руина; 2) колодец с пальмами; 3) хижины из тростника и кирпича; 4) плоские могилы; 5) руины несторианской часовни; 6) шадуф у канала; 7) тель (холм-городище); 8) гончарная печь |
| Сирия (дозаказ) | 1) римская колоннада; 2) колодец с поилкой; 3) каменная деревня; 4) гробница; 5) оливковая роща; 6) римский верстовой столб; 7) руины апсиды; 8) овчарня из камней |
| Анатолия (дозаказ) | 1) византийская башня; 2) колодец под деревом; 3) деревня с красной черепицей; 4) придорожная часовня; 5) кладбище с крестами; 6) цистерна; 7) каменный мост; 8) стена монастыря |
| Пустыня (дозаказ) | 1) башня, наполовину занесённая песком; 2) колодец с воротом; 3) кости верблюда и вешка; 4) руины хижины; 5) пирамидка из камней; 6) остаток глиняной стены; 7) сухой тополь; 8) курган из камней |
| Кладбища по верам | 1) китайские холмики с каменными фигурами вдоль дорожки; 2) группа ступ; 3) мусульманские могилы с плоскими плитами; 4) зороастрийская дахма на скале; 5) христианские кресты; 6) еврейские камни на могилах; 7) тюркский круг балбалов; 8) могила святого с шестом и лентами |
| Горы и Тибет | 1) стена мани из камней; 2) чортен; 3) шест с молитвенными флагами; 4) каирн; 5) верёвочный мост; 6) хижина-пещера; 7) тропа с камнями-вехами; 8) ряд молитвенных барабанов |
| Степь | 1) лагерь из юрт (3 юрты); 2) загон для скота; 3) коновязь; 4) каменная баба; 5) курган; 6) одинокая юрта; 7) очаг с треногой; 8) телега без колёс |

**Файлы:** `assets/source/scene/ins2_<название>.png`.

### 4в-3. Особые места на пути (v0.59.3) — один объект на холст

**Зачем.** У некоторых событий есть своё место на дороге. Пока игрок решает, что делать, объект стоит на среднем плане сцены, потом уходит из кадра вместе с дорогой. Подключу, когда появится картинка. Первое такое место — **форт Эндере** на южной дороге Дуньхуан — Хотан.

**Что известно по Стейну** (источники в `docs/fact-registry.md`, раздел «Форт Эндере»): массивный глиняный вал, почти круглый в плане; ворота с деревянными балками и столбами из тополя и джиды; внутри — высокие кирпичные стены храма и глиняные постройки с торчащими столбами; поодаль — большая старая ступа; вокруг низкие барханы. Вид сбоку: вал читается как длинная низкая стена с покатым верхом, без зубцов и без башен с черепичными крышами.

#### Форт Эндере → `assets/source/scene/place_endere.png`
```
One standalone game prop on a flat pure #00ff00 background, canvas 1536x640, the object about 1300x420, centred,
standing on one ground line near the bottom edge. Flat orthographic side view, 2D game prop, painterly gouache,
soft brush texture, muted warm sand-and-clay palette, slightly desaturated like a calm middle background layer.
Subject: a small Tang dynasty frontier fort in the Taklamakan desert, year 750. A long low massive rammed clay rampart
seen from the side, gently sloping top, weathered and eroded in places, no crenellations, no towers with tiled roofs.
In the middle of the rampart a plain gate passage framed by rough poplar wood posts and beams. Behind the rampart rise
the tall plain mud-brick walls of a small square Buddhist temple and a few flat-roofed clay houses with wooden posts
sticking up. Far to the left, smaller and paler, an old weathered round Buddhist stupa of sun-dried brick on a square
base, partly eroded. Low sand dunes lap against the foot of the rampart, a few dry tamarisk bushes. 
No sky, no sun, no cast shadows, no people, no animals, no flags, no text, no letters, no frame.
Avoid: no Great Wall, no pagoda, no curved Chinese roof tiles, no stone castle, no blue domes, no minarets.
```

**Проверка до отправки:** вал глиняный и без зубцов; нет китайских крыш с загнутыми углами; ступа круглая и простая, не пагода; фон ровный #00ff00 без теней.

## 4г. Свиток для окон событий, справок и записок — ✅ в игре (v0.48.1)

**Зачем.** Свиток теперь открывается чаще: все события с исторической справкой, справки из подсказок, путевые записки и истории. Сейчас он нарисован кодом (бумага и две палки). Хочется настоящую картинку. Игра растягивает среднюю часть по высоте, а верхний и нижний край ставит как есть, поэтому нужны три файла: **верх, низ и бумага**. Один промт на один холст, три полосы друг под другом.

```
One game UI asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, separated by 60 px of empty transparent gap
(if transparency is impossible use flat #00ff00 in the gaps).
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

