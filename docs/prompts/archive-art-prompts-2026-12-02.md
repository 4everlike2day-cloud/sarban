# Sarban: промты и размеры для графики полосы пути

Версия: 2 декабря 2026 (для прототипа v0.9). Обновлено после первой партии фонов. Это задание на графику для **сцены путешествия** (баннер над картой). Код игры уже рисует эти элементы силуэтами. Ваши картинки заменяют их по одной, ничего не ломая.

---


> **Оглавление.** Разделы добавлялись по мере работы, поэтому общий стиль — в разделе 2, а уточнения стиля — в разделах 0.1, 11.4 и 14.
>
> - 0. Об игре (контекст для художника и нейросети)
> - 0.1 Выводы по первой партии фонов (2 декабря 2026)
> - 1. Как устроен баннер (замеры)
> - 2. Общий стиль (вставлять в начало каждого промта, после блока Context из раздела 0)
> - 3. Фоны по местности
> - 4. Караван (спрайты)
> - 5. Стоянка и ночлег
> - 6. События
> - 7. Города
> - 8. Порядок работы
> - 9. Логотип и иконка сайта
> - 10. Карты краёв (в игре нет общей карты)
> - 11. Иконки интерфейса — единый стиль (v0.16, 2 декабря 2026)
> - 12. Фон страницы (v0.17.1, 2 декабря 2026)
> - 13. Карточки городов в «Путевых записках» (v0.17.4, 2 декабря 2026)
> - 14. Спрайты: доработка людей, ночлег, новые животные (v0.18.1, 2 декабря 2026)
>
> **Что нужно сейчас (по приоритету):** обложки 7 городов (раздел 13); иконки в едином стиле (11); спрайты ходьбы на 8 кадров, монах с посохом, палатки, осёл и як (14); фон страницы (12); перерисовать обложку Ляньчжоу с двугорбыми верблюдами (13).

## 0. Об игре (контекст для художника и нейросети)

**Sarban** («сарбан» — караванщик) — браузерная историческая торговая стратегия. Игрок — купец на Шёлковом пути: покупает товар в одном городе, ведёт караван через пустыни, оазисы, степи и горные перевалы и продаёт в другом. В пути случаются события: бури, разбойники, встречные караваны, проверки документов. Игра образовательная: все исторические детали сверяются с источниками.

**Сеттинг.** 750 год, расцвет империи Тан. Путь идёт от столицы Чанъаня через Хэсийский коридор, Дуньхуан и оазисы Таримской впадины (Турфан, Куча, Хотан, Кашгар), через Тянь-Шань и Памир — в Суяб, Фергану, Чач и Самарканд. Главные купцы пути — согдийцы. Рядом живут ханьцы, тюрки-кочевники, тохары, саки; верят в буддизм, даосизм, зороастризм, манихейство, христианство, Тенгри. Через год, в 751-м, у Таласа столкнутся армии Тан и халифата.

**Настроение картинки.** Долгий путь, тишина пустыни, тёплый свет, неторопливый ритм каравана. Не фэнтези и не «восточная сказка», а спокойная, достоверная историческая сцена, как роспись в пещерах Дуньхуана, упрощённая до чистых силуэтов.

**Где живёт графика.** Узкая горизонтальная полоса над картой (как прогресс-бар путешествия): вид сбоку, караван идёт слева направо или справа налево, фон медленно прокручивается, время суток меняется.

Короткий вариант для вставки в промт (на английском):
```
Context: "Sarban", a browser-based historical trading game. The player is a Silk Road merchant in 750 CE,
during the Tang dynasty, leading a camel caravan from Chang'an through the Hexi Corridor, Dunhuang and the
Tarim Basin oases, over the Tian Shan and Pamir mountains to Suyab, Fergana, Chach and Samarkand.
Sogdian merchants, Han Chinese, Turkic nomads, Buddhist pilgrims. Calm, authentic historical mood,
not fantasy. Art lives in a narrow side-view scrolling banner above the map.
```

---

## 0.1 Выводы по первой партии фонов (2 декабря 2026)

Первая партия (пустыня ×2, коридор, горы лето/зима, оазис) уже стоит в игре. Что учли в промтах ниже:

| Было | Как надо |
|---|---|
| Три слоя на одном листе | **Каждый слой — отдельный файл.** Если лист, то полосы с прозрачным зазором **не меньше 40 px** |
| Края не совпадают, при прокрутке виден стык (сгладил программно) | В каждый промт фона добавлять **`seamless tileable horizontally, left edge continues the right edge`** |
| У гор и оазиса дальний и средний планы срослись | Дальний план (хребты, линия деревьев) и средний (камни, дома, кусты) — **разными файлами** |
| Сторожевая башня кирпичная, многоярусная, с зубцами | Танская сигнальная башня — **из утрамбованной земли, простая, без зубцов** (детали к проверке по источникам) |
| Стиль живописнее, чем просили (это хорошо) | **Новый стиль — живописный** (см. раздел 2); караван, люди и города делать в нём же |
| Нет степи | Нужен комплект степи (Суяб, дорога на Чач) |

Размеры: присланные 2172 px в ширину подошли. Игра сама подгоняет слой по высоте, поэтому важна **пропорция**, а не точный пиксель: дальний план ≈ 2200 × 160, средний ≈ 2200 × 170, земля ≈ 2200 × 190.

## 1. Как устроен баннер (замеры)

| Параметр | Значение |
|---|---|
| Размер на экране, компьютер | ширина до ~1170 px, высота **170 px** |
| Размер на экране, телефон | ширина 340–420 px, высота **130 px** |
| Рабочий размер файлов | **×2 от экрана**: полоса 2400 × 340 px (можно ×3 при тех же пропорциях: 3600 × 510) |
| Линия горизонта | **60 % высоты** от верха: y = 204 px на холсте 340 |
| Линия тропы (по ней идут ноги) | **86 % высоты**: y = 292 px на холсте 340 |
| Полоса прогресса снизу | нижние 18 px экрана (36 px на холсте ×2) — там ничего важного не рисовать |
| Небо, солнце, луна, звёзды | рисует код (цвет по времени суток) — **не рисовать** |
| День и ночь | код тонирует картинки сам — **рисовать только дневной вариант** |
| Направление | все персонажи и животные **смотрят вправо**; влево код отражает сам |

Схема холста фона 2400 × 340 (×2):

```
y=0    ┌──────────────────────────────────────────────┐
       │  небо (прозрачно, рисует код)                 │
y≈110  │        ▲▲  дальний план (горы/дюны)  ▲        │  ← верх дальнего плана, не выше ~90
y=204  │━━━━━━━━━━━━━━━ горизонт (60 %) ━━━━━━━━━━━━━━│
       │   средний план: кусты, дома, деревья          │  ← основания предметов y=210–240
y=292  │═══════════════ тропа (86 %) ══════════════════│  ← ноги каравана
y=304  │   передний край земли                         │
y=340  └──────── полоса прогресса (нижние 36) ─────────┘
```

### Форматы
- **PNG с прозрачным фоном** (или SVG). Один файл — один элемент.
- Фоновые слои **бесшовные по горизонтали**: левый край продолжает правый (код склеивает их в бесконечную ленту).
- Анимация — набором кадров одинакового размера (`camel_walk_01.png … _08.png`) или одной лентой кадров (спрайт-лист) слева направо.
- **Точка опоры** (anchor) у всех фигур — середина низа (где копыта/ноги касаются земли). Ниже указано, где она на холсте кадра.

### Имена файлов
`assets/scene/<группа>/<элемент>[_<кадр>].png`, например `assets/scene/bg/desert_far.png`, `assets/scene/sprites/camel_walk_03.png`.

---

## 2. Общий стиль (вставлять в начало каждого промта, после блока Context из раздела 0)

**STYLE:**
```
2D side-view game background, detailed painterly illustration, hand-painted look like classic adventure games,
soft natural daylight, muted warm palette (sand, ochre, clay, sage green, dusty blue), gentle texture,
historically grounded Silk Road scenery of 750 CE, calm and authentic mood, readable at small height,
seamless tileable horizontally (left edge continues the right edge), transparent background, no text.
```
Для персонажей и животных вместо `seamless tileable…` писать: `single sprite, full body, side view facing right, transparent background, same painterly style as the backgrounds`.

**NEGATIVE (запреты):**
```
no domes, no minarets, no turbans with Ottoman style, no Arabian dromedary (one hump), no modern objects,
no gunpowder weapons, no Mongol-era yurts with ornament, no Japanese-style pagodas, no perspective/3D view,
no shadows on background, no sky, no sun, no text, no watermark, no frame,
no several layers on one sheet, no visible seam at edges, no brick towers with battlements
```

Исторические опоры (проверено, см. `docs/fact-registry.md`):
- Верблюды **двугорбые (бактрианы)** — танские фигурки VIII века изображают согдийских купцов на двугорбых верблюдах.
- Согдийские музыканты и купцы на танских фигурках — в **остроконечных войлочных шапках** (Smithsonian, «Camel with Musicians», гробница 723 г.).
- Всё остальное (одежда, доспехи, архитектура) — **к проверке**: перед финальной отрисовкой сверю по источникам и допишу в этот файл.

---

## 3. Фоны по местности

Для каждой местности **3 слоя**, **каждый отдельным файлом**: бесшовный PNG шириной ~2200–2400 px, прозрачный там, где пусто (пропорции — см. раздел 0.1). Слои двигаются с разной скоростью (дальний медленно, ближний быстро).

| Слой | Где рисовать по высоте (холст 340) | Скорость в игре |
|---|---|---|
| `far` — дальний план | от y ≈ 90 до горизонта y = 204 | 0,1 |
| `mid` — средний план | предметы стоят основанием на y = 210–245 | 0,55 |
| `ground` — земля и тропа | от y = 204 до 340; тропа — светлая полоса 10–14 px по центру y = 292 | 1,0 |

### 3.1 Пустыня (`desert`)
- **far:** `STYLE + distant low sand dunes, soft ochre ridges, gentle repeating rhythm, seamless horizontal tile 2400x340, content only between y=90 and y=204, transparent above`
- **mid:** `STYLE + scattered desert details on transparent background: dry tamarisk shrubs, small rocks, rare camel bones half buried in sand, sparse, seamless tile 2400x340, objects standing on baseline y=215–240`
- **ground:** `STYLE + flat sand ground with small ripples, a slightly lighter packed caravan track along y=292, seamless tile 2400x340, ground fills from y=204 down to 340`

### 3.2 Хэсийский коридор (`corridor`)
- **far:** `STYLE + distant snow-capped Qilian mountain range, bluish-grey, long horizontal ridge, seamless 2400x340, between y=70 and y=204`
- **mid:** `STYLE + steppe-desert corridor details: one simple Tang rammed-earth beacon tower (plain tapered block of pounded earth, no bricks, no battlements, no flag), low shrubs, pebbles, transparent background, seamless 2400x340, baseline y=215–240`
- **ground:** `STYLE + gravelly yellow-grey plain with a beaten caravan road at y=292, seamless 2400x340`

### 3.3 Оазисы (`oasis`)
- **far:** `STYLE + distant line of poplar trees and low mud-brick farmhouses, irrigated fields, seamless 2400x340, between y=120 and y=204`
- **mid:** `STYLE + tall narrow poplar trees, mud-brick walls, irrigation ditch with water, mulberry trees, transparent background, seamless 2400x340, baseline y=210–240`
- **ground:** `STYLE + green-brown oasis soil with grass patches, dusty road at y=292, seamless 2400x340`

### 3.4 Горный перевал (`mountain`) — **два варианта: лето и зима, дальний и средний планы — отдельными файлами**
- **far (лето):** `STYLE + high jagged Tian Shan / Pamir peaks, grey-violet rock with small snow caps, seamless 2400x340, between y=40 and y=204`
- **far (зима):** то же, но `heavy snow cover on peaks and slopes`
- **mid:** `STYLE + boulders, scree, juniper bushes, transparent background, seamless 2400x340, baseline y=210–245`
- **ground (лето / зима):** `STYLE + rocky mountain path, stones, narrow trail at y=292` / `+ snow-covered`

### 3.5 Степь (`steppe`) — ✅ есть (один слой, v0.9.2); при перерисовке лучше разделить холмы с шатрами (дальний план) и траву с тропой
- **far:** `STYLE + rolling green-gold steppe hills, distant felt tents of Turkic nomads (simple round tents, no ornament), seamless 2400x340, between y=130 and y=204`
- **mid:** `STYLE + feather grass tufts, wildflowers, a lone stone, transparent background, seamless 2400x340, baseline y=215–240`
- **ground:** `STYLE + grassy steppe ground with a trodden track at y=292, seamless 2400x340`

---

## 4. Караван (спрайты)

Все фигуры **смотрят вправо**, фон прозрачный. Размер кадра указан ×2 от экрана. Точка опоры — середина низа, на строке **y = кадр − 8 px**.

| Элемент | Кадр (×2) | Кадров | Промт |
|---|---|---|---|
| **Верблюд идёт** `camel_walk` | 160 × 120 | 8 (цикл шага) | `STYLE + side view Bactrian two-humped camel walking, loaded with two side bales tied with ropes, slow steady gait, walk cycle frame N of 8` |
| **Верблюд без груза** `camel_walk_empty` | 160 × 120 | 8 | то же, `without load, only a saddle blanket` |
| **Верблюд лежит** `camel_rest` | 160 × 120 | 1–2 | `STYLE + Bactrian camel lying down resting, legs folded, side view` |
| **Вьюки** `bale_<товар>` | 160 × 120 (поверх верблюда) | 1 | `two cargo bales on camel's sides, wrapped in <цвет/материал>` — отдельный слой, код красит/подставляет по товару |
| **Конь идёт** `horse_walk` | 140 × 110 | 8 | `STYLE + side view sturdy Central Asian horse walking, no rider, halter rope` |
| **Проводник, купец** `merchant_walk` | 56 × 110 | 6 | `STYLE + Sogdian merchant walking, belted knee-length kaftan with lapels, boots, tall pointed felt cap (as on Tang tomb figurines), leading by rope` (одежда — к проверке) |
| **Охранник** `guard_walk` | 56 × 110 | 6 | `STYLE + caravan guard walking with a long spear, padded coat, side view` (вооружение — к проверке) |
| **Монах-паломник** `monk_walk` | 56 × 110 | 6 | `STYLE + Buddhist pilgrim monk walking with a backpack frame of scrolls and a plain wooden walking staff (no blade, no spear tip, unarmed)` |

Порядок в караване (код): проводник впереди → верблюды цепочкой (до 8) → кони → охрана сзади. Расстояние между верблюдами ~92 px на ×2.

---

## 5. Стоянка и ночлег

| Элемент | Кадр (×2) | Кадров | Промт |
|---|---|---|---|
| Палатка `tent` | 120 × 90 | 1 | `STYLE + simple felt or cloth travel tent, side view` |
| Костёр `fire` | 64 × 80 | 4–6 (пламя) | `STYLE + small campfire of dry brushwood, flame animation frame N of 6` |
| Котёл на треноге `pot` | 64 × 70 | 1 | `STYLE + iron cooking pot hanging on a tripod` |
| Люди у костра `campers` | 160 × 90 | 1–2 | `STYLE + two travelers sitting by a fire, side view` |

Ночью код делает всё темнее и добавляет свет от костра.

---

## 6. События

| Сцена | Элемент | Кадр (×2) | Кадров | Промт |
|---|---|---|---|---|
| Встречный караван | используется `camel_walk`, `merchant_walk` (отражённые) | — | — | — |
| Разбойники | `bandit_ride` | 150 × 130 | 6 (галоп) | `STYLE + mounted raider galloping, bow or spear, side view` |
| Тибетский разъезд | `tibet_ride` | 150 × 130 | 6 | `STYLE + Tibetan Empire cavalryman 8th century, side view` (облик — к проверке) |
| Тюркские кочевники | `turk_ride` | 150 × 130 | 6 | `STYLE + Turkic nomad horseman 8th century, side view` (к проверке) |
| Армия Тан | `tang_soldier` | 56 × 110 / 150 × 130 | 6 | `STYLE + Tang dynasty soldier on foot / on horseback, lamellar armour` (к проверке) |
| Колодец | `well` | 200 × 180 | 1 | `STYLE + desert well with wooden shadoof (well sweep) and clay rim` |
| Пост, застава | `post` | 140 × 200 | 1 (+флажок 4 кадра) | `STYLE + rammed-earth watchtower checkpoint with a small tiled roof and a red pennant` |
| Сигнальная башня | `beacon` | 80 × 140 | 1 | `STYLE + Tang rammed-earth beacon tower` |
| Руины | `ruins` | 400 × 160 | 1 | `STYLE + eroded mud-brick ruins half buried in sand` |
| Переправа | `river` | 2400 × 120 (бесшовно) | 4 (волна) | `STYLE + shallow muddy river water band, gentle current, seamless` — ложится поверх земли от y = 270 |

Пыльную бурю и метель код рисует частицами; при желании можно дать бесшовную текстуру `dust_overlay` и `snow_overlay` **2400 × 340**, полупрозрачную.

---

## 7. Города

Силуэт города появляется при выходе, прибытии и стоянке. Холст **1280 × 300** (×2), основание стены — на **y = 292** (линия тропы), центр ворот — по центру холста.

| Город | Файл | Что изобразить (всё — к проверке по археологии и источникам) |
|---|---|---|
| Чанъань | `city_CA` | высокая стена из утрамбованной земли, многоярусная надвратная башня с черепичной крышей, вдали квадратная многоярусная кирпичная пагода (Большая пагода диких гусей, 652) |
| Ляньчжоу | `city_LZ` | танская стена и надвратная башня, сады |
| Дуньхуан | `city_DH` | стена, тополя, вдали скальный обрыв с пещерами Могао |
| Турфан | `city_TF` | глинобитная стена Гаочана, виноградники |
| Куча | `city_KU` | глинобитный город, буддийские ступы |
| Хотан | `city_HT` | глинобитный город, сады, река |
| Кашгар | `city_KS` | глинобитные стены, горы за городом |
| Суяб | `city_SY` | глинобитная цитадель, степь, войлочные шатры рядом |
| Фергана (Ош) | `city_OS` | город у скалистой горы (Сулайман-Тоо) |
| Чач | `city_CH` | глинобитные стены, сады |
| Самарканд | `city_SM` | цитадель Афрасиаба на холме, глинобитные стены; **без куполов и минаретов** |

Общий промт: `STYLE + side view silhouette of the walled city of <город> in 750 CE, <что изобразить>, gate in the center, wall base on a straight line, transparent background, 1280x300`

---

## 8. Порядок работы

1. ✅ Фоны пустыни, коридора, гор, оазиса — в игре (v0.9). Дальше: **степь** и **караван** (`camel_walk` 8 кадров, `merchant_walk`, `guard_walk`) в живописном стиле.
2. ✅ Караван (v0.9.1). Перерисовать: монах без наконечника копья; купцу — остроконечная войлочная шапка. Дальше: всадники для событий, стоянка, города, степь.
3. Потом остальные местности, стоянка, события, города.
3. Детали облика людей, оружия и городов перед финальной отрисовкой сверяю по источникам и вношу в `docs/fact-registry.md`.


---

## 9. Логотип и иконка сайта

> **Название может измениться** (Sarban может оказаться сложным для аудитории). Поэтому **знак делаем отдельно от надписи**: надпись — сменный слой, знак и иконка не содержат букв.

### 9.1 Логотип
Три вида: полный (знак + надпись), только знак, одноцветный (для светлого и тёмного фона).

Идеи знака: двугорбый верблюд с вьюками в профиль; верблюд в круге-солнце или в оттиске печати; тропа каравана к горизонту.

```
Context (раздел 0) +
Logo for a historical Silk Road trading game. Wordmark "SARBAN" (placeholder name, keep it on a separate layer)
in an elegant serif inspired by old manuscripts, warm ochre and lapis-blue palette, plus a simple emblem:
a Bactrian two-humped camel with cargo bales in profile inside a circular sun / seal shape.
Flat vector style, clean shapes, readable at 32 px, works in one color, transparent background.
```
Запреты: одногорбый верблюд, «восточная» стилизация шрифта, настоящие иероглифы или арабская вязь, пирамиды, пальмы.
Форматы: SVG + PNG 2048 px; знак отдельно.

### 9.2 Иконка сайта (favicon) и иконка приложения
Только знак, **без букв**. Должен читаться в 16 × 16 px на вкладке браузера.

```
Context (раздел 0) +
App icon / favicon: a single bold silhouette of a Bactrian two-humped camel in profile with one cargo bale,
centered on a round lapis-blue disc with a thin ochre rim, flat vector, 2-3 colors only, high contrast,
no text, no letters, no thin lines, readable at 16x16 pixels, transparent outside the disc.
```
Файлы: SVG + PNG 512 × 512, 192 × 192, 180 × 180 (Apple), 32 × 32, 16 × 16 (упрощённый: только силуэт верблюда на круге).

---

## 10. Карты краёв (в игре нет общей карты)

**Как это устроено в игре.** Общей карты пути у игрока нет — но для художника нужна общая основа (10.0), из неё режутся края. Игрок покупает **карты краёв** на базарах; на экране видны только купленные края и города, где он бывал. Поэтому нужны два вида картинок для каждого края:
1. **Подложка края** — рельеф для экрана карты. Все подложки в одной проекции и масштабе, без рамок, чтобы складываться в одно целое.
2. **Карточка-свиток края** — декоративная «купленная карта» для окна покупки: пергамент, рваные края, рисунок в духе старинной карты. Здесь рамки и стиль свободнее.

### 10.0 Общая карта-основа — версия 3 (строгий промт)

**✅ Версия 3 в игре (v0.12.2).** Способ с образцом сработал: рамка совпала. Небольшие огрехи: пропорция вышла 4 : 1 вместо 4,9 : 1 (растянул сам) и у нижнего левого угла видна вершина Красного моря — не мешает.

Раньше: версия 2 (с v0.12.1). Версии 1 и 2 генератор оба раза нарисовал шире рамки (Египет, Аравия, Индия), потому что **градусы и координаты генераторы картинок не понимают**. Поэтому в версии 3 рамку задаём не числами, а **картинкой-образцом**.

**Как генерировать (по шагам):**
1. Загрузите в генератор как **референс** (image prompt / «по образцу» / image-to-image) файл `assets/map/layout_reference_27-115_29-47.jpg`. Это версия 2, уже обрезанная и выпрямленная ровно в нужную рамку: на ней правильное расположение морей, гор и пустынь.
2. Вставьте промт ниже. Главная фраза в нём — «точно повторить композицию образца».
3. Если генератор умеет задавать силу образца — ставьте высокую (Midjourney: `--iw 2`; в режимах edit/remix — «сохранить композицию»).
4. Размер: **4400 × 900** (пропорция ≈ 4,9 : 1). Если генератор не умеет такую ширину — три куска с перекрытием по образцу (левая, средняя, правая трети), склею сам.
5. Проверка до отправки мне: слева у края — Босфор; справа — петля Хуанхэ и запас за ней; снизу нет Красного моря и Индии; Каспий целиком; Такла-Макан — овал в правой половине.

**Промт:**
```
Repaint the attached reference map. KEEP THE EXACT SAME COMPOSITION, FRAME, PROPORTIONS AND POSITIONS of every sea,
lake, river, mountain range and desert as in the reference image. Do not zoom out, do not add land or sea beyond the
reference edges, do not move or rotate anything. Only improve the painting quality and detail.

Style: hand-painted watercolor atlas map, strict top-down flat view (no perspective, no tilt, no horizon),
warm parchment and dusty earth palette, soft blue water, snow-capped painted relief with gentle shading,
green oasis patches along rivers and at mountain foothills, calm historical mood, readable when small.
Very wide panoramic image, 4400x900.

What is in the frame, from left to right: the Bosphorus and Sea of Marmara at the left edge; Asia Minor and the
eastern Mediterranean corner; Mesopotamia with the Tigris and Euphrates and the very tip of the Persian Gulf at the
bottom edge; the Zagros and the Iranian plateau; the whole Caspian Sea and the Aral Sea in the upper part; Karakum
and Kyzylkum deserts with the Amu Darya and Syr Darya; the Pamir knot and the Tian Shan; the oval Taklamakan desert
in the Tarim Basin with Lop Nur; the Kunlun and Qilian ranges and Qinghai Lake; the Hexi Corridor; the Yellow River
with its Ordos loop and the Wei River valley at the right edge.

No labels, no text, no letters, no cities, no roads, no borders, no frame, no compass rose, no grid.
No Egypt, no Red Sea, no Arabian Peninsula, no India, no Himalayas south of the Kunlun.
```
**Запреты:** выход за рамку образца, перспектива, подписи, города, дороги, границы, рамка, роза ветров.

### 10.1 Проекция и масштаб (одинаковые для всех подложек)
- Равнопромежуточная проекция: долгота по горизонтали, широта по вертикали, линейно.
- **80 px на 1 градус** по обеим осям.
- x = (долгота − западная граница края) × 80; y = (северная граница − широта) × 80.
- Края перекрываются на 1–2 градуса — для плавной склейки.
- Без подписей, дорог, городов и границ: их накладывает игра.

### 10.2 Края полного пути
| № | Край | Города | Долгота, ° в. д. | Широта, ° с. ш. | Размер подложки, px |
|---|---|---|---|---|---|
| 1 | Ганьсу и столица | Чанъань, Ляньчжоу, Дуньхуан | 92 – 111 | 33 – 42 | 1520 × 720 |
| 2 | Таримская впадина | Турфан, Куча, Хотан, Кашгар | 74 – 95 | 35,5 – 44,5 | 1680 × 720 |
| 3 | Семиречье, Фергана, Согд | Суяб, Ош, Чач, Самарканд | 64 – 79 | 37 – 45 | 1200 × 640 |
| 4 | Хорасан | Бухара, Мерв, Нишапур | 56 – 67 | 34 – 41 | 880 × 560 |
| 5 | Джибаль (Иран) | Рей, Хамадан, Загрос | 45 – 57 | 32 – 38 | 960 × 480 |
| 6 | Ирак | Ктесифон, Куфа, Анбар | 40 – 47 | 30 – 36 | 560 × 480 |
| 7 | Сирия | Ракка, Халеб, Антиохия, Пальмира, Дамаск | 34 – 41 | 31,5 – 38 | 560 × 520 |
| 8 | Анатолия и Константинополь | Константинополь | 27 – 38 | 36 – 42 | 880 × 480 |
Края 1–3 уже в прототипе, 4–8 — будущий западный отрезок (города к проверке по источникам).

Что показать по краям (только природа): 1 — Хэсийский коридор, хребет Цилянь, Хуанхэ, край Гоби; 2 — Такла-Макан, Тянь-Шань, Куньлунь, Тарим, Лобнор; 3 — Иссык-Куль, Тянь-Шань, Ферганская долина, Сырдарья, Зеравшан; 4 — Каракумы, Амударья, Копетдаг; 5 — горы Эльбурс и Загрос, солончаки Деште-Кевир; 6 — Тигр и Евфрат, Месопотамская равнина; 7 — Сирийская степь, Евфрат, побережье Средиземного моря, Ливан; 8 — Анатолийское плато, Тавр, Босфор, Мраморное море.

### 10.3 Промт подложки края
```
Context (раздел 0) +
Hand-painted terrain map tile of <край> (longitude <W>E to <E>E, latitude <S>N to <N>N), plain equirectangular
projection, exactly 80 pixels per degree, size <размер>. Show only natural terrain: <что показать>.
Muted parchment and dusty earth palette, soft blue water, painterly like an old atlas, seamless edges
for joining with neighbouring tiles, no labels, no roads, no cities, no borders, no frame, no compass.
```

### 10.4 Промт карточки-свитка
```
Context (раздел 0) +
Decorative old hand-drawn map fragment on worn parchment for the region of <край>, as a merchant would buy it
in a bazaar in 750 CE: torn uneven edges, faded ink, tiny drawn mountains, rivers and a few oasis symbols,
a small drawn camel caravan, no readable text (only illegible decorative script marks), no modern elements,
transparent background around the parchment, 1024x768.
```
Запреты для обоих: современные границы и названия, реальные надписи на любом языке, компас-роза с буквами N/S.

## 11. Иконки интерфейса — единый стиль (v0.16, 2 декабря 2026)

**Почему переделываем.** Сейчас иконки из трёх разных наборов: верблюд и осёл — плоская заливка с толстым тёмным контуром; як, мул и буйвол — заливка без контура в другой палитре; новый свиток-карта — только линия, без заливки. Рядом в одной панели это заметно. Свиток временно перекрашен в песочный цвет интерфейса (#c9a46a), исходник лежит в `assets/source/icons/map_scroll_line.png`.

**Где живут иконки:** панель состояния (караван, серебро), караван-сарай (животные), базар (товары, карты краёв), путевые записки (достижения). Показываются мелко: 20–32 px на тёмно-синем фоне (#152847). Значит: крупный силуэт, мало деталей, читается в 20 px.

### 11.1 Общий стиль (вставлять в каждый промт иконки)

```
Game UI icon, single object, centered, side or three-quarter view.
Flat vector style: solid color fills with 2–3 soft tones, one bold dark-brown outline (#2a1a10) of equal width everywhere (about 6% of the icon size), rounded line ends.
Palette limited to warm earth tones: sand #c9a46a, ochre #d97f4b, terracotta #b5553c, dark brown #2a1a10, cream #f3e8d0, with at most one accent color (turquoise #43bcae or saffron #f2a93b).
Simple readable silhouette that works at 24 px. No text, no letters, no numbers, no background, no ground shadow, no frame.
Transparent background, square 512×512 canvas, object fills about 80% of the canvas, small even margin.
Setting: Silk Road, 8th century, Tang China to Samarkand; objects look historically plausible, not fantasy.
```

**Негатив (если генератор принимает):** `photo, 3D render, gradient mesh, glossy, text, watermark, background scene, drop shadow, thin hairline outline, cartoon face, cute big eyes`.

### 11.2 Список иконок и подсказки к каждой

| Файл | Объект | Подсказка к промту |
|---|---|---|
| `camel.webp` | двугорбый верблюд | Bactrian camel, two humps, side view facing right, standing, with a small saddle blanket |
| `donkey.webp` | осёл | small donkey, long ears, side view facing right, with two small packs on the back |
| `yak.webp` | як | yak with long shaggy dark coat and curved horns, side view facing right |
| `horse.webp` | ферганский конь | slender tall horse (Fergana breed), side view facing right, no saddle, lifted head |
| `camel4map.webp` | маркер каравана на карте | **исключение:** one-color silhouette of a loaded Bactrian camel, pure black on transparent (в игре перекрашивается фильтром) |
| `map.webp` | карта края | rolled paper scroll half-open between two wooden rods, on the paper a dotted route, two small mountains and an X mark |
| `coin.webp` | серебро | round silver coin with a square hole in the center (Tang kaiyuan tongbao style), slight tilt |
| `guard.webp` | охрана | crossed spear and round shield |
| `bale.webp` | вьюк | wrapped cloth bale tied with rope, slightly squashed |
| `water.webp` | запас воды | leather waterskin, full |
| `health.webp` | здоровье | small bundle of medicinal herbs tied with string |
| `fatigue.webp` | усталость | burning-down oil lamp with low flame |
| `spirit.webp` | дух людей | campfire with small flame and two sticks |
| `interp.webp` | переводчик | two speech scrolls overlapping |
| `secret.webp` | тайное место | small cave entrance in rock with a question-mark-shaped path (без самого знака вопроса) |

Товары (`goods_*.webp`): шёлк — рулон шёлка; бумага — стопка листов; хлопковая ткань — свёрток ткани; нашатырь — глиняный кувшин с белыми кристаллами; нефрит — зелёный округлый камень; серебро — слиток; стекло — стеклянный кувшин с синим отливом; благовония — курильница с дымком; лазурит — синий камень с золотыми искрами. Все — по 11.1.

### 11.3 Проверка перед тем, как класть в `assets/scene/inbox/`
1. Уменьшить до 24 px: силуэт узнаётся?
2. Положить рядом с `camel.webp`: толщина контура и палитра совпадают?
3. Фон прозрачный, лишних полей нет, объект смотрит вправо (кроме монеты и свитка).

Исходник 512 px кладу в `assets/source/icons/`, в игру идёт `.webp` 128 px.

### 11.4 Выводы по первой иконке из Stability Matrix (2 декабря 2026)
Файл: `assets/source/icons/logo_camel_sd_framed.png`.
- **Что вышло хорошо:** чистый плоский силуэт, тёмно-коричневый цвет, читается даже в 16 px. Из него сделан фавикон сайта (v0.16.1): верблюд вырезан из рамки и поставлен на скруглённую кремовую плашку.
- **Проблемы:**
  1. **Рамка и белое поле.** Stable Diffusion не умеет прозрачный фон и любит «оформлять» иконку рамкой.
  2. **Одногорбый верблюд (дромадер).** На нашем пути, от Чанъаня до Согда, ходили в основном **двугорбые** (бактрианы). Для логотипа это ошибка эпохи, поэтому фавикон временный.
  3. Седло-короб похоже на позднейшее, но в 16 px это не важно.
- **Как исправить в промте для SD:**
  - Позитив: добавить `Bactrian camel, TWO humps, two-humped camel` в начало, а не в конец, и `centered silhouette on plain flat solid background color #f3e8d0, edge to edge`.
  - Негатив: `frame, border, square border, outline box, badge, white background, vignette, dromedary, one hump, single hump, text`.
  - Фон делать **сплошным одним цветом** (кремовым или ярко-зелёным #00ff00). Прозрачность я сделаю сам, вырезав фон по цвету.
  - Размер 512×512 или 1024×1024. Сид, давший хороший результат, записывать в имя файла (у этого файла сид 1021023994).
- **Вывод:** такие иконки подходят по стилю для логотипа и фавикона (плоский силуэт в один цвет). Для иконок интерфейса нужен стиль 11.1 (заливка плюс контур). Если SD плохо даёт контур, можно перейти на одноцветные силуэты для **всех** иконок — тоже единый стиль, и он хорошо читается мелко. Тогда в 11.1 нужно заменить первые две строки на: `Flat single-color silhouette icon, dark brown #3a1d0e, no outline, no inner details except a few negative-space cuts`.

## 12. Фон страницы (v0.17.1, 2 декабря 2026)

**Где:** за всем интерфейсом сайта, под картой, панелями и записками. Сверху на него ложится тёмно-синяя вуаль: 86% непрозрачности вверху и 98% внизу. Поэтому фон читается как **настроение**, а не как картинка: важны крупные формы и свет, а не детали.

**Сейчас стоит временная заглушка:** дальний слой пустыни из баннера (`assets/scene/bg/desertA_far.webp`), растянутый на весь экран.

**Замеры:**
- Размер 2560×1440 (16:9); на телефоне показывается центральная часть примерно 900×1440. Главное — в центральной полосе шириной 40%.
- Верхняя треть видна сильнее всего, поэтому интересное (линия горизонта, дюны, силуэт каравана) — в верхней половине. Нижние 50% — спокойные, почти однотонные: там идёт текст.
- Без людей крупным планом, без текста и рамок.
- Формат webp, до 400 КБ. Исходник — в `assets/source/bg/`.

**Промт:**
```
Wide panoramic landscape painting, Silk Road desert at blue hour, 8th century Central Asia.
Rolling sand dunes under a deep indigo and teal twilight sky, first stars, a thin crescent moon.
Far on the horizon a tiny silhouette of a Bactrian camel caravan on a dune ridge, very small, in the upper third of the image.
Distant snowy mountain range faintly visible behind the dunes.
Painterly gouache style with soft brush texture, limited palette: deep navy #0e1b33, indigo, muted teal #43bcae, warm sand #c9a46a only as a faint glow on dune crests.
Calm, low contrast, atmospheric, lots of empty sky and smooth sand, the lower half almost uniform and dark.
No text, no frame, no people in foreground, no buildings in foreground.
16:9, 2560x1440.
```
**Негатив:** `text, watermark, frame, border, bright colors, high contrast, photo, 3D render, busy details, foreground figures, city, modern objects, dromedary, one hump`.

**Варианты на будущее:** свой фон для каждого края. Например, оазис с тополями для II, сады и арыки для III. Фон меняется, когда караван входит в край.

## 13. Карточки городов в «Путевых записках» (v0.17.4, 2 декабря 2026)

**Сейчас стоят временные обложки:** кусочки нарисованной карты 750 года вокруг каждого города (`assets/cities/thumb_XX.webp`, 320×160). Неоткрытые города показаны серыми и размытыми.

**Замеры для настоящих обложек:**
- 640×320 (2:1). В карточке видна полоса высотой 92 px при ширине 210–280 px, поэтому края по высоте могут обрезаться: главное — в центральной горизонтальной полосе.
- Нижняя треть затемняется градиентом, и на ней пишется название города. Там должно быть спокойно: без мелких деталей.
- Имена файлов: `assets/cities/thumb_CA.webp` … `thumb_SM.webp` (коды городов как в игре).
- Стиль — как фоны баннера (раздел 2): гуашь, мягкая кисть, ограниченная палитра.

**Общий промт** (подставить сюжет из таблицы):
```
Small painterly vignette of [SUBJECT], Silk Road, year 750, Tang era.
Gouache painting, soft brush texture, warm sand and ochre palette with one accent color, calm light.
Wide 2:1 composition, main subject centered in the middle horizontal band, lower third simple and darker (ground or shadow).
No text, no frame, no people in close-up, historically plausible architecture.
```

| Код | Город | Сюжет (кандидат; что именно изображать — по реестру фактов) |
|---|---|---|
| CA | Чанъань | широкая улица и стены танской столицы, Большая пагода диких гусей вдали |
| LZ | Ляньчжоу | глинобитная крепость у подножия гор Цилянь, караван у ворот |
| DH | Дуньхуан | скалы с пещерными храмами Могао, тополя, барханы позади |
| TF | Турфан | глинобитный город Гаочан, виноградники, жаркое марево |
| KU | Куча | буддийский монастырь у реки, горы Тянь-Шань вдали |
| HT | Хотан | река с белыми камнями (нефрит), сады, горы Куньлунь |
| KS | Кашгар | шумный оазисный базар, верблюды, горы на горизонте |
| SY | Суяб | глинобитный город среди степи, юрты тюрков, кони |
| OS | Фергана | зелёная долина, табун коней, гора у города |
| CH | Чач | город на реке, сады, степь на горизонте |
| SM | Самарканд | цитадель Афрасиаба на холме, арыки, рынок |

**Негатив:** `text, frame, photo, 3D, modern buildings, blue tiled domes, Registan, Timurid architecture, dromedary, one hump`. Голубые изразцовые купола Самарканда — это эпоха Тимура (XIV–XV века), в 750 году их ещё нет. Город тогда — глинобитный Афрасиаб.

## 14. Спрайты: доработка людей, ночлег, новые животные (v0.18.1, 2 декабря 2026)

Формат как в разделе 4: смотрят **вправо**, фон прозрачный, лента кадров слева направо, точка опоры — середина низа, кадр ×2.

### 14.1 Ходьба естественнее — что дописать к промтам людей
Сейчас шаг выглядит «деревянным»: ноги переставляются, а тело неподвижно. Для цикла из **8 кадров** (вместо 6) добавить к каждому промту:
```
natural walk cycle, 8 frames: contact, down, passing, up for each leg; body bobs slightly up and down (2–3 px), arms swing opposite to legs, head steady, robe hem swings with the step, relaxed shoulders, same height and position of the figure in every frame
```
**Проверка:** при прокрутке кадров по кругу фигура не «прыгает» по ширине и не съезжает по вертикали больше чем на 3 px.

### 14.2 Монах-паломник `monk_walk` — исправленный промт
У буддийских монахов дорожный посох — **сичжан** (錫杖): деревянный посох с металлическим навершием из колец, которые звенят при ходьбе. Это не оружие, звон отпугивал зверей и предупреждал о приближении монаха. Паломники на дунхуанских картинах IX–X веков несут ещё короб-раму со свитками за спиной (детали — к проверке по `fact-registry.md`).
```
STYLE + Buddhist pilgrim monk walking, plain dark ochre robe, shaved head, straw sandals, carrying a wooden backpack frame with sutra scrolls on his back, holding a tall wooden monk's staff (khakkhara) topped with a small metal finial with jingling rings, no blade, no spear point, unarmed, side view, natural walk cycle frame N of 8
```

### 14.3 Ночлег: люди спят в палатках
В игре с v0.18.1 ночью люди уходят в палатки (они пока нарисованы в коде простыми треугольниками), а у костра стоит один караульный. Нужны спрайты:

| Элемент | Кадр (×2) | Кадров | Промт |
|---|---|---|---|
| **Палатка** `tent` | 140 × 110 | 1 | `STYLE + small travellers' tent of felt and cloth on wooden poles, entrance flap half open with warm light inside, side view, night` |
| **Палатка большая** `tent_big` | 200 × 130 | 1 | `STYLE + round felt nomad tent (yurt) seen from the side, smoke hole on top, door flap closed, night` |
| **Костёр** `fire` | 80 × 80 | 6 | `STYLE + small campfire of dry wood and camel dung, flickering flames, sparks, loop of 6 frames` |
| **Караульный у костра** `guard_watch` | 70 × 110 | 2–4 | `STYLE + caravan guard standing still at night wrapped in a cloak, leaning on a spear, small breathing motion, side view` |
| **Сидят у костра** `people_sit` | 120 × 80 | 2 | `STYLE + two travellers sitting cross-legged by a fire, warming hands, side view` (для вечера, до сна) |

Код: палатки ставятся за верблюдами, костёр — у хвоста каравана, караульный — у костра лицом к каравану.

### 14.4 Новые животные
| Элемент | Кадр (×2) | Кадров | Промт |
|---|---|---|---|
| **Осёл идёт** `donkey_walk` | 110 × 90 | 8 | `STYLE + side view small grey-brown donkey walking, long ears, two small cargo packs on its back, natural walk cycle frame N of 8` |
| **Осёл стоит** `donkey_rest` | 110 × 90 | 1–2 | `STYLE + donkey standing resting with lowered head, packs removed, side view` |
| **Як идёт** `yak_walk` | 160 × 120 | 8 | `STYLE + side view domestic yak walking, long shaggy dark coat almost to the ground, curved horns, one cargo bale on each side, slow heavy gait, walk cycle frame N of 8` |
| **Як лежит** `yak_rest` | 160 × 120 | 1–2 | `STYLE + yak lying down resting in snow, shaggy coat, side view` |

Пропорции: осёл примерно на треть ниже верблюда, як ниже верблюда, но массивнее. Порядок в караване (код): верблюды → яки → ослы → кони → люди.

### 14.5 Карта земли II «Ожерелье оазисов» — уточнение
Озеро к юго-востоку от Турфана на карте — **Лобнор** (Пучан-хай в «Ханьшу»). В 750 году оно существовало и высохло только в 1970-х, так что оставляем (источники — `fact-registry.md`). Чтобы оно не выглядело «морем», при перерисовке дописать в промт:
```
Lop Nur shown as a shallow salt lake with pale grey-blue water, white salt crust and reed marshes along the shores, in the eastern Tarim Basin where the Tarim River ends; Lake Bosten as a smaller freshwater lake further north-west near Karashahr
```
