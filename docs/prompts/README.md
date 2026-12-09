# Промты для графики «Караван-баши» — общее

Обновлено 8 декабря 2026. Промты разложены по темам, чтобы было проще найти, что дозаказать:

| Файл | Что внутри |
|---|---|
| `README.md` (этот) | правила, общий контекст и стиль, запреты, **сводка «что дозаказать»** |
| `cities.md` | обложки 28 городов |
| `goods.md` | иконки товаров |
| `icons.md` | иконки интерфейса и животных, предметы дорожной сумки, логотип и фавикон |
| `scene.md` | сцена: фоны пути, силуэты городов, виды «в городе» и «у города», вставки и особые места на пути, спрайты каравана, людей, животных, стоянок и всадников |
| `ui-map.md` | интерфейс и карта: фон страницы, свиток, страница дневника, карты |
| `archive-art-prompts-2026-12-02.md` | архив старых промтов, для справки |

В начале каждого файла — короткий список «Что дозаказать» по этому файлу.

## Что дозаказать (сводка, 9 декабря 2026)

| # | Что | Файл, раздел | Срочность |
|---|---|---|---|
| 1 | Виды «в городе» и «у города» по землям | `scene.md`, 4б.3 | ✅ все 8 в игре (v0.62.3) |
| 2 | Силуэты городов, версия 2 | `scene.md`, «Силуэты городов, версия 2» | ✅ в игре (v0.61.1) |
| 3 | Форт Эндере — особое место на пути | `scene.md`, 4в-3 | ✅ в игре (v0.62.3) |
| 5 | Иконки перца и шафрана (сейчас заглушка) | `goods.md`, 1.3 | позже, одним паком иконок |
| 5б | Иконка дромадера для табло | `icons.md`, таблица в разделе 1 | позже, одним паком иконок |
| 5г | Иконки вкладок города (12 штук одним холстом) | `icons.md`, 1.4 | ✅ в игре (v0.61.1) |
| 5д | Фрагменты земель крупно, с обгоревшими краями (8 картинок) | `ui-map.md`, 5.3 | ✅ в игре (v0.62.1, карта над сценой) |
| 5в | Страницы дневника по эпохе: бумага, пергамент, папирус, кожа, дощечка | `ui-map.md`, 4д (v2) | ✅ в игре (v0.62.0) |
| 6 | Вставки на пути, дозаказ: Месопотамия получена; Сирия, Анатолия, пустыня, кладбища, горы, степь — нет | `scene.md`, 4в-2 | по желанию (вставки выключены) |
| 8 | Иллюстрированная карта главного экрана | `ui-map.md`, 6 | ✅ в игре (v0.62.0) |
| 9 | Фавикон | `icons.md`, 2.2 | ✅ в игре |
| 10 | Кайма на обложках Кучи, Дамаска, Хамадана | `cities.md` | по желанию |

Всё остальное нарисовано и стоит в игре: обложки всех городов, иконки товаров и предметов, фоны пути, спрайты, свиток, фон страницы, карта 750 года.

## Правила оформления

- **Фон всегда зелёный, никогда не «прозрачный».** Для всего, что я вырезаю (иконки, спрайты, силуэты, вставки, полосы фонов, свиток), фон — сплошной ярко-зелёный `#00FF00`, и там, где было бы небо, — тоже он. Генераторы на слово «прозрачный» часто рисуют серо-белую клетку, а её не вырезать чисто. Во всех промтах это уже прописано; если пишете свой — добавьте в конец хвост `BACKGROUND` ниже. Обложки городов и фон страницы — целые картинки, им зелёный не нужен.
- Если всё же пришла клетка — перегенерируйте тем же промтом, не исправляйте.

**Хвост BACKGROUND (для любого вырезаемого объекта):**
```
BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere around the objects, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green.
```

- **Сам промт — всегда на английском**, целиком в блоке кода: его копируют в генератор как есть.
- **Пояснения — на русском**: где картинка живёт в игре, размер, что проверить.
- Каждый промт собирается из кусков: `CONTEXT` + `STYLE` нужного вида + промт объекта + `NEGATIVE`. Куски — ниже. Если генератор плохо слушает длинные промты, `CONTEXT` можно опустить.
- Готовую картинку кладите в `assets/scene/inbox/`. Я нарезаю её, кладу исходник в `assets/source/…`, а в игру — `.webp`. После этого файл из inbox можно удалить.
- Исторические детали сверяю по `docs/fact-registry.md`. Что не проверено — помечено «к проверке».

## CONTEXT — контекст игры (вставлять первым)

```
Context: "Karavan-bashi" (Caravan Master), a browser-based educational trading game about the Silk Road
in 750 CE. The player is a merchant leading a caravan of Bactrian two-humped camels from Tang Chang'an
through the Hexi Corridor, Dunhuang and the Tarim Basin oases, over the Tian Shan and Pamir to Sogdiana
(Samarkand, Bukhara), then through Khorasan (Merv, Nishapur) and the Iranian plateau (Rayy, Hamadan).
Sogdian merchants, Han Chinese, Turkic nomads, Persians, Arabs, Buddhist pilgrims.
Calm, authentic historical mood, not fantasy, not an "Arabian Nights" fairy tale.
```

## STYLE — три вида стиля

**A. Живописный — для крупного** (фоны, обложки городов, фон страницы):
```
Painterly gouache illustration with soft brush texture, hand-painted look of classic adventure games,
soft natural light, muted warm palette (sand, ochre, clay, sage green, dusty blue) with one accent colour,
historically grounded Silk Road scenery of 750 CE, calm and authentic mood.
```

**B. Спрайт — для персонажей и животных** (тот же живописный стиль, но одна фигура):
```
Single game sprite, full body, strict side view facing right, same painterly gouache style as the backgrounds,
clean readable silhouette, background flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern), no ground, no shadow, no text.
```

**C. Иконка — для мелких значков интерфейса:**
```
Game UI icon, single object, centered, side or three-quarter view.
Flat vector style: solid fills with 2-3 soft tones, one bold dark-brown outline (#2a1a10) of equal width
(about 6% of the icon size), rounded line ends. Warm earth palette: sand #c9a46a, ochre #d97f4b,
terracotta #b5553c, dark brown #2a1a10, cream #f3e8d0, at most one accent (turquoise #43bcae or saffron #f2a93b).
Readable at 24 px. Background flat solid pure chroma-key green #00FF00 (NOT transparent, NOT a checkerboard or grid pattern), square 512x512, object fills about 80% of the canvas.
```

## NEGATIVE — общие запреты (добавлять всегда)

```
no dromedary, no one-humped camel, no blue tiled domes, no minarets, no madrasas, no Timurid or Registan
architecture, no Ottoman turbans, no Japanese-style pagodas, no Mongol-era ornamented yurts,
no gunpowder weapons, no modern objects, no text, no letters, no watermark, no frame, no border
```

Почему так (проверено):
- **Двугорбые верблюды.** На пути от Чанъаня до Согда ходили бактрианы; танские фигурки VIII века изображают согдийских купцов на двугорбых верблюдах.
- **Без изразцовых куполов и минаретов.** Голубые купола Самарканда и Бухары — эпоха Тимуридов (XIV–XV века). В 750 году города глинобитные: стены, цитадели, плоские крыши. Мечети уже есть в арабских гарнизонах Хорасана, но без высоких изразцовых минаретов. Эта ошибка уже попала на обложку Самарканда (v0.20.6) и на эмблему логотипа.
- **Остроконечные войлочные шапки** у согдийских купцов — по танским погребальным фигуркам (Smithsonian, гробница 723 г.).
- Одежда, доспехи, оружие, детали архитектуры — **к проверке**, перед финальной отрисовкой.

## Опыт генерации (коротко)

- **Спрайты (v0.26):** в `scene.md` у каждой анимации свой полный промт — копировать целиком. Все кадры на одном изображении сеткой 4×2, фон — сплошной зелёный `#00FF00`; кадры режу я сам.
- **Stable Diffusion** не умеет прозрачный фон и любит рамки. Фон всегда сплошной зелёный `#00ff00`, прозрачность я вырежу сам. В негатив: `frame, border, badge, white background, vignette`.
- **Клетчатый фон**, нарисованный вместо прозрачного, вырезается плохо: в полупрозрачных местах клетка остаётся. Лучше сплошной цвет.
- **Важное — в начало промта** (`Bactrian camel, TWO humps` — первыми словами).
- Удачный сид записывайте в имя файла.
- Генераторы не понимают координаты и градусы — рамку карты задаём картинкой-образцом (`ui-map.md`, раздел 5).
