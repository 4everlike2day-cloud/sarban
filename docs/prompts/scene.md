# Промты: сцена — фоны пути, силуэты городов, виды городов, вставки, спрайты

Обновлено 8 декабря 2026. Общие куски промта (`CONTEXT`, `STYLE A/B/C`, `NEGATIVE`) и правила — в `README.md`. Список того, что осталось заказать по всем файлам, — там же.

**Что дозаказать:**
1. ~~Виды «в городе» и «у города» по землям~~ — ✅ все 8 земель в игре (v0.62.3).
2. ~~Силуэты городов, версия 2~~ — ✅ все листы в игре (v0.61.1).
3. ~~Форт Эндере~~ — ✅ в игре (v0.62.3).
4. **Вставки на пути, дозаказ** (раздел 4в-2) — по желанию: вставки сейчас выключены, пока не решим, нравятся ли они.

Готово и в игре: все фоны пути (раздел 1), все спрайты каравана, людей, животных, стоянок и всадников (разделы 3–7), общие виды «в городе» и «у города» (4б.1–4б.2).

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
separated by 90 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern).
Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally
(left edge continues the right edge), content fills the strip width evenly, no sky (where the sky would be: the same flat pure green #00FF00), no sun, no moon, no cast shadows.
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
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky (where the sky would be: the same flat pure green #00FF00), no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.2 Коридор Хэси — ✅ готово
```
Gansu corridor, three strips. TOP FAR: distant snow-capped Qilian mountain range, bluish-grey, long horizontal ridge.
MIDDLE MID: one plain Tang rammed-earth beacon tower (tapered block of pounded earth, no bricks, no battlements), low shrubs,
pebbles, on one baseline. BOTTOM GROUND: gravelly yellow-grey plain with a beaten caravan road through the middle.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky (where the sky would be: the same flat pure green #00FF00), no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.3 Горы — ✅ готово (лето и зима — два холста)
```
Mountains in SUMMER (second canvas: same but WINTER, heavy snow cover on peaks, slopes and path). TOP FAR: high jagged Tian Shan
and Pamir peaks, grey-violet rock with small snow caps. MIDDLE MID: boulders, scree, juniper bushes, on one baseline.
BOTTOM GROUND: rocky mountain path with stones and a narrow trail through the middle.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky (where the sky would be: the same flat pure green #00FF00), no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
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
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky (where the sky would be: the same flat pure green #00FF00), no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.5 Степь — ✅ готово
```
Steppe, three strips. TOP FAR: rolling green-gold steppe hills, a few distant plain felt tents of Turkic nomads without ornament,
very small. MIDDLE MID: feather grass tufts, wildflowers, a lone standing stone, a low stack of firewood, on one baseline.
BOTTOM GROUND: grassy steppe ground with a trodden track through the middle.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky (where the sky would be: the same flat pure green #00FF00), no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.6 Хорасан — ✅ в inbox, нарезать (при желании перегенерировать — промт ниже)
```
Khorasan, three strips. TOP FAR: flat Karakum desert horizon with low grey-yellow dunes, a distant green line of an oasis and
the Kopet Dag mountains faintly visible. MIDDLE MID: saxaul trees, a low mud-brick caravanserai wall with a plain arched gate,
an irrigation canal, on one baseline. BOTTOM GROUND: dry cracked clay and sand with a beaten track through the middle.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky (where the sky would be: the same flat pure green #00FF00), no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.7 Иранское нагорье — ✅ перерисовано и в игре (v0.57)

**Новое (v0.55):** присланный MID разрезан и лежит как `plateau_mid_new.webp`, но в нём есть брусчатая полоса дороги, при наложении на GROUND получается «двойная дорога». В MID дороги быть не должно вообще: только склоны, кусты, валуны, сухая трава. Убрана строка про «stone-paved stretch of road edge» из промта ниже.

**Почему:** арка нарисована прямо в тайле и повторяется каждые ~340 px. Постройки и руины теперь идут отдельными вставками (раздел 4в), в самом тайле их быть не должно. Перерисуйте только полосу MID; FAR и GROUND остаются. Для остальных земель проверьте то же самое: если в MID повторяются постройки, руины или камни-«достопримечательности», их тоже уберите (пустыня A и B смотреть первыми).
```
Iranian plateau, three strips. TOP FAR: bare brown and violet mountain ranges of the Iranian plateau (Alborz, Zagros) with snow on
the highest ridges, a wide dry valley in front. MIDDLE MID: rocky slopes, thorny shrubs, small boulders, dry grass, on one baseline, NO road, NO path, NO paving.
NO buildings, NO ruins, NO arches, NO towers, NO walls: only natural landscape, so nothing stands out and repeats. BOTTOM GROUND: stony brown ground with a stone-paved road through
the middle.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky (where the sky would be: the same flat pure green #00FF00), no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 1.8 Река (переправа через Джейхун) и дорисовка — ✅ готово
```
Utility sheet, three strips. TOP: shallow muddy brown river water band with gentle current and small ripples, seen from the side
at ground level, 1536x220. MIDDLE: the same river with a low reed-covered bank at its upper edge. BOTTOM: a plain wooden pier edge
and a few mooring posts standing on one baseline. No boats, no people.
One game asset sheet 1536x1024 with THREE separate horizontal strips stacked top to bottom, each strip about 1536x220, separated by 90 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern). Each strip is a 2D side-view game background layer, flat orthographic side view, seamless tileable horizontally (left edge continues the right edge), content fills the strip width evenly, no sky (where the sky would be: the same flat pure green #00FF00), no sun, no moon, no cast shadows. Painterly gouache, soft brush texture, muted warm palette, no text, no letters, no frame. Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```
Реку код кладёт поверх земли от нижней трети полосы.

## 4. Силуэты городов для полосы пути — листы по землям

Появляются при выходе, прибытии и стоянке. **Один промт = один лист = одна земля** (до 4 городов, каждый в своей полосе). Лист 1536 × 1024, каждая полоса около 1536 × 230; нарезаю и довожу до 1280 × 300, основание стены на y = 292, ворота по центру. Пока в игре не используются. Внешний вид — по обложкам города (раздел 3), без людей.

Заготовка листа (подставить строки городов):
```
Game asset sheet 1536x1024 with N separate horizontal strips stacked top to bottom (N = number of cities below), each strip
about 1536x230, separated by 60 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern).
Each strip is a side-view silhouette of one walled city in 750 CE, gate in the center of the strip, wall base on a straight
horizontal line at the bottom of the strip, flat orthographic side view, no ground, no sky, no people, no cast shadows,
painterly gouache with soft brush texture, muted warm palette, same style in all strips.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture, no text, no frame.
```

### Силуэты городов, версия 2 (v0.56) — только постройки — ✅ все 9 листов в игре (v0.61.1)

**Как теперь в игре.** Город стоит на горизонте **между дальним слоем (горы, дюны) и средним планом**, высотой около 35% сцены. Кусты, деревья и холмы среднего плана частично закрывают его основание, так город выглядит далёким. Горы, скалы и пещеры, нарисованные в самом силуэте, спорят с горами дальнего слоя (особенно у Кашгара, Дуньхуана, Кучи, Керманшаха, Турфана). Поэтому во второй версии рисуем **только сам город**.

**Что можно:** городские стены, ворота (по центру), башни, крыши и купола зданий за стеной, цитадель на невысоком искусственном холме, деревья внутри и у стен, дорога к воротам, несколько животных у ворот (верблюды, лошади, ослы), небольшие лодки у причала, если город стоит на реке.
**Чего нельзя:** горы, скалы, утёсы, пещеры, большие холмы, дальний пейзаж, небо, облака, море и широкая река на весь кадр, люди крупным планом.

Силуэт видят мелко, поэтому контур должен читаться: крупные ворота, 2–3 заметные башни, ясный верх. Края полосы спокойные (просто стена или деревья).

**Почему прежние листы снова дают горы (8 декабря 2026).** В листах по землям ниже остались строки городов из первой версии: «у подножия снежного Алванда», «на фоне Памира», «скала с пещерами». Генератор слушается этих слов сильнее, чем общего запрета. Поэтому листы переписаны целиком: в строках городов теперь только постройки, а запрет на горы стоит в самом начале промта. Копируйте лист целиком, ничего не дописывая.

**Чем мешают горы в силуэте.** Город в игре стоит отдельным слоем перед дальними горами сцены и движется с другой скоростью. Свои горы в силуэте дают двойные хребты, ползут не в такт с дальним слоем, а на краях полосы обрываются «картонкой». И город на полосе получается мелким: высоту съедают вершины.

**Проверка присланного листа:** над крышами и башнями — только зелёный фон; нет скал, холмов выше стены, воды на всю ширину; ворота по центру каждой полосы.

### Лист v2: земля I — Чанъань, Ляньчжоу, Дуньхуан — ✅ в игре (v0.61.1)
```
Game asset sheet 1536x1024 with 3 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of flat pure #00ff00.
IMPORTANT: draw ONLY the city itself. NO mountains, NO hills, NO cliffs, NO rocks, NO caves, NO distant landscape, NO sky, NO water across the strip. Everything above the rooftops and towers and everything around the city is flat pure #00ff00.
Each strip: a side view of ONE walled city in 750 CE seen from the road, flat orthographic side view. The city wall runs along the whole strip, the main gate in the centre, two or three prominent towers, roofs and domes of buildings visible behind the wall, trees inside and along the wall, a short road to the gate, two or three pack animals by the gate. Wall base on one straight horizontal line at the bottom of the strip. Calm simple left and right ends (plain wall or trees). Strong readable outline, it will be seen small.
Painterly gouache with soft brush texture, muted warm palette, the same style in all strips. No people in close-up, no cast shadows, no text, no letters, no frame.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture.
TOP strip: Chang'an, the Tang capital: very long high rammed-earth walls, a huge double-roofed timber gate tower in the centre, rows of grey tiled roofs behind the wall.
MIDDLE strip: Liangzhou, a Tang frontier fortress town: thick rammed-earth walls, a single-roofed timber gate tower, red Tang banners on the wall, Bactrian two-humped camels at the gate.
BOTTOM strip: Dunhuang, a desert oasis town: mud-brick walls, a plain square beacon tower by the gate, a small white stupa and poplars behind the wall.
```

### Лист v2: земля II — Турфан, Куча, Хотан, Кашгар — ✅ в игре (v0.61.1)
```
Game asset sheet 1536x1024 with 4 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of flat pure #00ff00.
IMPORTANT: draw ONLY the city itself. NO mountains, NO hills, NO cliffs, NO rocks, NO caves, NO distant landscape, NO sky, NO water across the strip. Everything above the rooftops and towers and everything around the city is flat pure #00ff00.
Each strip: a side view of ONE walled city in 750 CE seen from the road, flat orthographic side view. The city wall runs along the whole strip, the main gate in the centre, two or three prominent towers, roofs and domes of buildings visible behind the wall, trees inside and along the wall, a short road to the gate, two or three pack animals by the gate. Wall base on one straight horizontal line at the bottom of the strip. Calm simple left and right ends (plain wall or trees). Strong readable outline, it will be seen small.
Painterly gouache with soft brush texture, muted warm palette, the same style in all strips. No people in close-up, no cast shadows, no text, no letters, no frame.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture.
TOP strip: Turfan, an oasis town: mud-brick walls and flat roofs, vine trellises over the wall, brick grape-drying houses with lattice walls behind.
SECOND strip: Kucha, an oasis kingdom: mud-brick walls, two white Buddhist stupas rising above the wall, a monastery roof behind.
THIRD strip: Khotan, an oasis kingdom: mud-brick walls, mulberry and walnut trees over the wall, a tall stupa and a palace roof behind.
BOTTOM strip: Kashgar, an oasis trade town: mud-brick walls, a crowded caravan yard by the gate with Bactrian camels and bales, flat roofs behind.
```

### Лист v2: земля III-а — Суяб, Фергана, Чач — ✅ в игре (8 декабря)
```
Game asset sheet 1536x1024 with 3 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of flat pure #00ff00.
IMPORTANT: draw ONLY the city itself. NO mountains, NO hills, NO cliffs, NO rocks, NO caves, NO distant landscape, NO sky, NO water across the strip. Everything above the rooftops and towers and everything around the city is flat pure #00ff00.
Each strip: a side view of ONE walled city in 750 CE seen from the road, flat orthographic side view. The city wall runs along the whole strip, the main gate in the centre, two or three prominent towers, roofs and domes of buildings visible behind the wall, trees inside and along the wall, a short road to the gate, two or three pack animals by the gate. Wall base on one straight horizontal line at the bottom of the strip. Calm simple left and right ends (plain wall or trees). Strong readable outline, it will be seen small.
Painterly gouache with soft brush texture, muted warm palette, the same style in all strips. No people in close-up, no cast shadows, no text, no letters, no frame.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture.
TOP strip: Suyab, a town in the Chu valley: mud-brick walls and a small citadel, three white felt tents of Turkic nomads and a few horses beside the wall.
MIDDLE strip: a town of the Fergana valley: mud-brick walls, vineyards and poplars along the wall, a few strong horses in a paddock by the gate.
BOTTOM strip: Chach, a town of the Tashkent oasis: mud-brick walls, a small citadel on a low mound, orchards over the wall.
```

### Лист v2: земля III-б — Самарканд, Бухара — ✅ в игре (8 декабря)
```
Game asset sheet 1536x1024 with 2 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of flat pure #00ff00.
IMPORTANT: draw ONLY the city itself. NO mountains, NO hills, NO cliffs, NO rocks, NO caves, NO distant landscape, NO sky, NO water across the strip. Everything above the rooftops and towers and everything around the city is flat pure #00ff00.
Each strip: a side view of ONE walled city in 750 CE seen from the road, flat orthographic side view. The city wall runs along the whole strip, the main gate in the centre, two or three prominent towers, roofs and domes of buildings visible behind the wall, trees inside and along the wall, a short road to the gate, two or three pack animals by the gate. Wall base on one straight horizontal line at the bottom of the strip. Calm simple left and right ends (plain wall or trees). Strong readable outline, it will be seen small.
Painterly gouache with soft brush texture, muted warm palette, the same style in all strips. No people in close-up, no cast shadows, no text, no letters, no frame.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture.
TOP strip: Sogdian Samarkand: thick mud-brick walls, a citadel on a low mound behind, flat-roofed houses with carved wooden columns, a small Zoroastrian fire temple, a market by the gate.
BOTTOM strip: Bukhara, an oasis town: mud-brick walls, the citadel on an artificial mound, garden trees and a thin smoke of coppersmiths over the roofs.
```

### Лист v2: земля IV — Амуль, Мерв, Нишапур — ✅ в игре (v0.61.1)
```
Game asset sheet 1536x1024 with 3 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of flat pure #00ff00.
IMPORTANT: draw ONLY the city itself. NO mountains, NO hills, NO cliffs, NO rocks, NO caves, NO distant landscape, NO sky, NO water across the strip. Everything above the rooftops and towers and everything around the city is flat pure #00ff00.
Each strip: a side view of ONE walled city in 750 CE seen from the road, flat orthographic side view. The city wall runs along the whole strip, the main gate in the centre, two or three prominent towers, roofs and domes of buildings visible behind the wall, trees inside and along the wall, a short road to the gate, two or three pack animals by the gate. Wall base on one straight horizontal line at the bottom of the strip. Calm simple left and right ends (plain wall or trees). Strong readable outline, it will be seen small.
Painterly gouache with soft brush texture, muted warm palette, the same style in all strips. No people in close-up, no cast shadows, no text, no letters, no frame.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture.
TOP strip: Amul, a small mud-brick town on a river bank: low walls, a landing with two flat ferry boats loaded with bales, Bactrian camels waiting on the bank.
MIDDLE strip: Merv, a vast oasis city: massive mud-brick walls with many round towers, a citadel behind, black Abbasid banners on the walls.
BOTTOM strip: Nishapur, a Khorasan town: mud-brick walls, orchards over the wall, a row of round qanat shaft mounds along the road to the gate.
```

### Лист v2: земля V — Рей, Хамадан, Керманшах — ✅ в игре (v0.61.1)
```
Game asset sheet 1536x1024 with 3 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of flat pure #00ff00.
IMPORTANT: draw ONLY the city itself. NO mountains, NO hills, NO cliffs, NO rocks, NO caves, NO distant landscape, NO sky, NO water across the strip. Everything above the rooftops and towers and everything around the city is flat pure #00ff00.
Each strip: a side view of ONE walled city in 750 CE seen from the road, flat orthographic side view. The city wall runs along the whole strip, the main gate in the centre, two or three prominent towers, roofs and domes of buildings visible behind the wall, trees inside and along the wall, a short road to the gate, two or three pack animals by the gate. Wall base on one straight horizontal line at the bottom of the strip. Calm simple left and right ends (plain wall or trees). Strong readable outline, it will be seen small.
Painterly gouache with soft brush texture, muted warm palette, the same style in all strips. No people in close-up, no cast shadows, no text, no letters, no frame.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture.
TOP strip: Rayy, an old Iranian city: long mud-brick walls, a citadel on a low artificial mound behind, flat-roofed bazaars, carpets hung to dry on the wall.
MIDDLE strip: Hamadan (old Ecbatana): mud-brick walls with round towers, a large arcaded building behind the wall, poplars.
BOTTOM strip: Kermanshah, a town on the road to Iraq: mud-brick walls, a stone gate with an arch, tall poplars and a caravan yard by the gate.
```

### Лист v2: земля VI — Ктесифон, Куфа, Анбар — ✅ в игре (v0.61.1)
```
Game asset sheet 1536x1024 with 3 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of flat pure #00ff00.
IMPORTANT: draw ONLY the city itself. NO mountains, NO hills, NO cliffs, NO rocks, NO caves, NO distant landscape, NO sky, NO water across the strip. Everything above the rooftops and towers and everything around the city is flat pure #00ff00.
Each strip: a side view of ONE walled city in 750 CE seen from the road, flat orthographic side view. The city wall runs along the whole strip, the main gate in the centre, two or three prominent towers, roofs and domes of buildings visible behind the wall, trees inside and along the wall, a short road to the gate, two or three pack animals by the gate. Wall base on one straight horizontal line at the bottom of the strip. Calm simple left and right ends (plain wall or trees). Strong readable outline, it will be seen small.
Painterly gouache with soft brush texture, muted warm palette, the same style in all strips. No people in close-up, no cast shadows, no text, no letters, no frame.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture.
TOP strip: Ctesiphon (al-Mada'in): the colossal brick arch of the Sasanian palace Taq Kasra as the main silhouette, a town of flat roofs and date palms around it, a low town wall in front.
MIDDLE strip: Kufa, an Arab garrison city: mud-brick walls, behind them a large square courtyard mosque with a flat-roofed colonnaded hall and no minaret, dense date palms.
BOTTOM strip: Anbar, a fortress town: double mud-brick walls, long granary storehouses behind, grain sacks by the gate.
```

### Лист v2: земля VII — Ракка, Халеб, Антиохия, Дамаск — ✅ в игре (v0.61.1)
```
Game asset sheet 1536x1024 with 4 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of flat pure #00ff00.
IMPORTANT: draw ONLY the city itself. NO mountains, NO hills, NO cliffs, NO rocks, NO caves, NO distant landscape, NO sky, NO water across the strip. Everything above the rooftops and towers and everything around the city is flat pure #00ff00.
Each strip: a side view of ONE walled city in 750 CE seen from the road, flat orthographic side view. The city wall runs along the whole strip, the main gate in the centre, two or three prominent towers, roofs and domes of buildings visible behind the wall, trees inside and along the wall, a short road to the gate, two or three pack animals by the gate. Wall base on one straight horizontal line at the bottom of the strip. Calm simple left and right ends (plain wall or trees). Strong readable outline, it will be seen small.
Painterly gouache with soft brush texture, muted warm palette, the same style in all strips. No people in close-up, no cast shadows, no text, no letters, no frame.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture.
TOP strip: Raqqa (Callinicum), a river town: mud-brick walls, smoke from pottery kilns behind, poplars along the wall.
SECOND strip: Aleppo: a stone-walled town, a fortified citadel on a high artificial mound behind the walls, flat stone roofs, olive trees.
THIRD strip: Antioch: old Roman stone walls with square towers, a colonnaded street and church domes behind the wall.
BOTTOM strip: Damascus: stone walls, behind them the great Umayyad mosque with a gabled prayer hall and a central dome and no minarets, green orchards.
```

### Лист v2: земля VIII — Аморий, Никея, Константинополь — ✅ в игре (v0.61.1)
```
Game asset sheet 1536x1024 with 3 separate horizontal strips stacked top to bottom, each strip about 1536x230, separated by 60 px of flat pure #00ff00.
IMPORTANT: draw ONLY the city itself. NO mountains, NO hills, NO cliffs, NO rocks, NO caves, NO distant landscape, NO sky, NO water across the strip. Everything above the rooftops and towers and everything around the city is flat pure #00ff00.
Each strip: a side view of ONE walled city in 750 CE seen from the road, flat orthographic side view. The city wall runs along the whole strip, the main gate in the centre, two or three prominent towers, roofs and domes of buildings visible behind the wall, trees inside and along the wall, a short road to the gate, two or three pack animals by the gate. Wall base on one straight horizontal line at the bottom of the strip. Calm simple left and right ends (plain wall or trees). Strong readable outline, it will be seen small.
Painterly gouache with soft brush texture, muted warm palette, the same style in all strips. No people in close-up, no cast shadows, no text, no letters, no frame.
Avoid: no dromedary, no blue tiled domes, no minarets, no Timurid or Registan architecture.
TOP strip: Amorium, a Byzantine fortress city: strong stone walls with square towers, a church dome behind.
MIDDLE strip: Nicaea, a Byzantine city: Roman walls with round towers, alternating stone and red brick bands, a grand gate, the dome of a church behind.
BOTTOM strip: Constantinople: the land walls with brick bands and towers, behind them the great dome of Hagia Sophia without any minarets, red tiled roofs.
```

Файлы: `assets/source/scene/cityline2_<земля>.png` (например, `cityline2_V.png`). Нарежу и подменю старые силуэты сам.

## 4б. Фоны входа в город — «внутри» и «у города» (новое, v0.46)

**Зачем.** Сейчас в городе над карточками висит та же полоса пути, и не всегда понятно, где ты. Нужны полосы, которые игра подставит по ситуации: пока ты в городе — внутренние виды (двор караван-сарая, базар, площадь, улица с воротами); на выходе и при прибытии — виды «у города» (стена с башнями, ворота с дорогой, руины, окраина). Рисуйте по очереди; игра подхватит, как только файлы появятся (имена см. ниже), код ещё не подключён.

**Один промт — один холст**, на холсте несколько полос друг под другом, как в разделе 1. Каждая полоса самостоятельна, повторяется по горизонтали без шва. Людей и животных не рисовать: караван на сцене рисует игра.

**Общий хвост для холстов 4б.1–4б.2** (вписан в промты):
```
One game asset sheet 1536x1024 with FOUR separate horizontal strips stacked top to bottom, each strip about 1536x230,
separated by 40 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern).
Each strip is a 2D side-view game background, flat orthographic side view, seamless tileable horizontally
(left edge continues the right edge), content fills the strip width evenly, buildings stand on one common ground line
near the bottom of the strip, a pale dirt road runs along the bottom third, no sky (where the sky would be: the same flat pure green #00FF00), no sun, no moon, no cast shadows,
no people, no animals, no text, no letters, no frame. Painterly gouache, soft brush texture, muted warm palette.
Avoid: no dromedary, no one-humped camel, no blue tiled domes, no minarets, no Timurid or Registan architecture.
```

### 4б.1 Холст «внутри города» → `in_caravanserai`, `in_bazaar`, `in_square`, `in_street` — ✅ версия 2 в игре (v0.62.0)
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

### 4б.2 Холст «у города» → `out_wall`, `out_gate`, `out_ruins`, `out_outskirts` — ✅ версия 2 в игре (v0.62.0)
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

### 4б.3 Виды «в городе» и «у города» по землям — ✅ все 8 холстов в игре (v0.62.3)

**Почему.** Первые листы 4б.1–4б.2 нарисованы в одном среднеазиатском стиле. В Чанъане стоят руины с колоннами, а у ворот круглые иранские арки — так нельзя. Пока новых листов нет, в Китае и Византии показывается прежний фон, а руины с колоннами только в Ираке и Сирии.

**Как устроено в игре сейчас.** Вид выбирается при входе в город и стоит одной картинкой по центру сцены, без повторения и зеркала. Значит, полоса **не обязана быть бесшовной**, но у неё должен быть ясный центр, а края спокойные (плоская стена, деревья, пустая земля), чтобы картинка не обрывалась на середине здания.

**Один промт — один холст на землю**, на холсте 4 полосы: две «в городе» и две «у города». Людей и животных не рисовать: караван рисует игра.

**Общий хвост для всех 8 холстов:**
```
One game asset sheet 1536x1024 with FOUR separate horizontal strips stacked top to bottom, each strip about 1536x230,
separated by 40 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern). Each strip is a 2D side-view game background, flat orthographic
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

#### I. Врата Поднебесной — Чанъань, Ляньчжоу, Дуньхуан (империя Тан) — ✅ в игре (v0.62.0)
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

#### II. Ожерелье оазисов — Турфан, Куча, Хотан, Кашгар (оазисы Таримской впадины) — ✅ в игре (v0.62.0)
```
Tarim basin oasis town (Kucha, Khotan, Turfan), year 750, Buddhist oasis kingdoms under Tang rule. Four strips:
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

#### III. Согдийские сады — Самарканд, Бухара, Чач, Фергана, Суяб (Согд и Мавераннахр) — ✅ в игре (v0.62.0)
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

#### IV. Земля восхода — Амуль, Мерв, Нишапур (Хорасан) — ✅ в игре (v0.62.3)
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

#### V. Семь стен — Рей, Хамадан, Керманшах (Джибаль, древняя Мидия) — ✅ в игре (v0.62.3)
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

#### VI. Две великие реки — Ктесифон, Куфа, Анбар (Ирак, Савад) — ✅ в игре (v0.62.3)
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

#### VII. Пальмовые земли — Ракка, Халеб, Антиохия, Дамаск (Сирия, аш-Шам) — ✅ в игре (v0.62.3)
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

#### VIII. Золотой Рог — Аморий, Никея, Константинополь (земли ромеев, Византия) — ✅ в игре (v0.62.3)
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

**Как рисовать.** Один холст на землю: **8 объектов в ряд на одной линии земли, 1536 × 512** (ячейка около 190 × 300), между объектами зазор не меньше 40 px сплошного зелёного #00ff00. Объекты разные, без людей и животных, вид сбоку, без теней на землю, без неба. Основание каждого объекта чёткое, на общей линии у нижнего края. Нарезаю по ячейкам сам.

**Общий хвост для всех земель:**
```
One game asset sheet 1536x512: EIGHT separate small standalone landscape objects in one row, evenly spaced, each about 190x300,
all standing on one common ground line near the bottom, separated by at least 40 px of flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern). Flat orthographic side view, 2D game prop, painterly gouache, soft brush texture, muted warm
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
| Месопотамия (дозаказ) — ✅ получено, нарезано в `assets/scene/inserts/iraq2/` (вставки пока выключены) | 1) кирпичная арка-руина; 2) колодец с пальмами; 3) хижины из тростника и кирпича; 4) плоские могилы; 5) руины несторианской часовни; 6) шадуф у канала; 7) тель (холм-городище); 8) гончарная печь |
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

#### Форт Эндере → `assets/source/scene/place_endere.png` — ✅ в игре (v0.62.3)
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

## 3–7. Спрайты: караван, люди, животные, стоянка, всадники, статичные детали (стиль B)

**Что такое спрайт и что нужно от генератора.** Спрайт — это не картинка-сцена, а набор отдельных кадров одной фигуры. Игра показывает их по очереди, и фигура «идёт». Поэтому:
- **Один промт = одна анимация = один файл.** Исключение — раздел 7: все неподвижные мелочи заказываются одним общим холстом, чтобы не тратить лимиты.
- **Готовые** помечены ✅ — их генерировать не нужно.
- **Один промт = одна анимация = один файл.** Не смешивайте в одном файле разных животных или людей.
- **Все кадры — на одном изображении,** сеткой (обычно 4×2 = 8 кадров). Резать на кадры не нужно: **я вырежу их сам.**
- **Фон — сплошной ярко-зелёный `#00FF00`**, а не прозрачный: генераторы часто рисуют вместо прозрачности серо-белую клетку, и она плохо вырезается. Зелёный я уберу сам.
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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `camel_rest.png` — Верблюд лежит, отдыхает
Кадр в игре: 160×120 · Статус: ✅ готов (v0.26.4)

```
GAME SPRITE for a 2D side-scrolling browser game: ONE image with ONE Bactrian TWO-HUMPED camel lying down resting, legs folded under the body. Not a scene, not an illustration - a single cut-out object that I will place in the game myself.

VIEW: strict side view, facing RIGHT, whole object, nothing cropped, centred, filling about 80% of the canvas. Canvas 1024x1024.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `bale.png` — Вьюк (тюки груза)
Кадр в игре: 160×120 · Статус: ✅ готов (v0.26.4)

```
GAME SPRITE for a 2D side-scrolling browser game: ONE image with ONE pair of cargo bales for a camel, wrapped in plain cloth and tied with rope. Not a scene, not an illustration - a single cut-out object that I will place in the game myself.

VIEW: strict side view, facing RIGHT, whole object, nothing cropped, centred, filling about 80% of the canvas. Canvas 1024x1024.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `monk_walk.png` — Буддийский монах идёт
Кадр в игре: 56×110 · Статус: ✅ в игре

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME Buddhist pilgrim monk: plain dark ochre robe, shaved head, straw sandals, wooden backpack frame with sutra scrolls, tall wooden staff (khakkhara) with a small metal top with jingling rings - no blade, no spear point, unarmed. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same robe, backpack and staff; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Walk cycle, one full step of both legs that loops (frame 8 flows back into frame 1): contact, down, passing, up - for the right leg, then the same for the left leg. Arms swing opposite to the legs, head stays level, body bobs 2-3 px, the hem of the robe swings with the step. The staff moves forward with the front arm and touches the ground every second step.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No weapons, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans. No fire carried in the hands, no flames, no halo, no crown.
```

#### `scholar_walk.png` — Учёный, собирающий хадисы, идёт
Кадр в игре: 56×110 · Статус: ✅ в игре

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME young early Abbasid Muslim scholar travelling in search of knowledge: off-white long shirt (qamis) under a plain dark woollen cloak, a modest small white turban wound simply around a cap, short dark beard, leather sandals, a reed-pen case and a small inkwell hanging at the belt, a bundle of paper notebooks tied with cord under one arm, a plain walking stick. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same clothes and the same things carried; the feet on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Walk cycle, one full step of both legs that loops (frame 8 flows back into frame 1): contact, down, passing, up - for the right leg, then the same for the left leg. Calm, unhurried pilgrim's pace. The stick moves forward with the free arm and touches the ground every second step; the arm with the notebooks stays pressed to the body. Head stays level, body bobs 2-3 px, the hem of the robe swings with the step.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `people_sit.png` — Двое сидят у костра
Кадр в игре: 120×80 · Статус: ✅ в игре

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 2 animation frames of the SAME pair of travellers sitting cross-legged side by side, warming their hands (no fire drawn). This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 2 frames in a grid of 2 columns x 1 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same two people; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The object stays in the same place in every cell.

MOTION: Two frames: hands slightly closer, then slightly further; tiny movement.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

### 5б. Новые ночлеги по землям — одним холстом 3×2 (новое, v0.48) — ✅ в игре (v0.62.3): навес — пустыня и оазисы, войлок — горы, чёрный шатёр — Хорасан, Джибаль, Шам, глинобитная станция — коридор Хэси, тростниковый шалаш — Ирак, каменный навес — Рум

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the props, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `tibet_ride.png` — Тибетский всадник скачет
Кадр в игре: 150×130 · Статус: ✅ в игре

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 6 animation frames of the SAME Tibetan Empire cavalryman of the 8th century on horseback. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 6 frames in a grid of 3 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same rider and horse; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Gallop cycle, 6 frames that loop: the horse gathers its legs under the body, pushes off, stretches out fully, has one moment with all hooves in the air, lands. The rider stays steady in the saddle, leaning slightly forward.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `turk_ride.png` — Тюркский всадник скачет
Кадр в игре: 150×130 · Статус: ✅ в игре

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 6 animation frames of the SAME Turkic nomad horseman of the 8th century, bow case at the saddle. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 6 frames in a grid of 3 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same rider, horse and bow case; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Gallop cycle, 6 frames that loop: the horse gathers its legs under the body, pushes off, stretches out fully, has one moment with all hooves in the air, lands. The rider stays steady in the saddle, leaning slightly forward.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `abbasid_rider.png` — Всадник Аббасидов скачет
Кадр в игре: 150×130 · Статус: ✅ в игре

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 6 animation frames of the SAME Khorasani horseman of the Abbasid revolution of 749, black clothing, holding a small black banner. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 6 frames in a grid of 3 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same rider, horse and banner; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Gallop cycle, 6 frames that loop: the horse gathers its legs under the body, pushes off, stretches out fully, has one moment with all hooves in the air, lands. The rider stays steady in the saddle, leaning slightly forward. The banner flutters.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans.
```

#### `tang_soldier.png` — Танский пехотинец идёт
Кадр в игре: 56×110 · Статус: ✅ в игре

```
SPRITE SHEET for a 2D side-scrolling browser game. ONE image file that contains 8 animation frames of the SAME Tang dynasty foot soldier in lamellar armour carrying a spear. This is not a scene and not an illustration: it is a set of separate frames that I will cut apart myself and play one after another.

LAYOUT: 8 frames in a grid of 4 columns x 2 rows, read left to right, top to bottom. Each frame sits in its own invisible cell of equal size, with clear empty space around the figure; nothing touches or crosses into a neighbouring cell. Canvas 1536x1024 (landscape).

VIEW: strict side view, facing RIGHT, full body, nothing cropped.

SAME IN EVERY FRAME: same size and scale, same colours, same armour and spear; the lowest point (hooves, feet or base) on the same invisible baseline near the bottom of each cell, horizontally centred in the cell. The figure does not travel across the cell: it moves on the spot, like on a treadmill.

MOTION: Walk cycle, one full step of both legs that loops (frame 8 flows back into frame 1): contact, down, passing, up - for the right leg, then the same for the left leg. Arms swing opposite to the legs, head stays level, body bobs 2-3 px, the hem of the robe swings with the step. The spear is held upright and moves with the arm.

Art style: painterly gouache with soft brush texture, hand-painted look of classic adventure games, muted warm palette (sand, ochre, clay, sage green, dusty blue), clean readable silhouette. Historically grounded Silk Road, year 750 CE.

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere behind the figures, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green, no ground, no shadow, no scenery.

Do NOT draw: a scene, a landscape, a poster, frame numbers, labels, text, letters, grid lines, cell borders, a frame around the image, a watermark, ground, shadows. No dromedary or one-humped camel, no gunpowder weapons, no modern objects, no blue tiled domes, no minarets, no Ottoman turbans. No numbers or captions next to the objects.
```

### Пояснения
- **Посох монаха** — сичжан (錫杖), деревянный посох с кольцами на навершии. Звон отпугивал зверей; это не оружие. Короб со свитками — по дуньхуанским картинам IX–X веков (детали к проверке).
- **Пропорции:** осёл примерно на треть ниже верблюда; як ниже верблюда, но массивнее. Порядок в караване: проводник → верблюды → яки → ослы → кони → охрана. Подгоню масштаб сам.
- **Ночью** люди уходят в палатки, у костра остаётся караульный. Рисовать днём: ночь код тонирует сам. Пыльную бурю и метель рисует код частицами.
- Облик всадников, пехотинца и укреплений — **к проверке** по источникам перед отрисовкой.
