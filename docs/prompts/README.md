# Промты для графики «Караван-баши» — общее

Обновлено 6 декабря 2026. Раньше все промты лежали одним файлом `docs/art-prompts.md`; теперь он разбит на три:

| Файл | Что внутри |
|---|---|
| `README.md` (этот) | правила, общий контекст и стиль, запреты, что нужно сейчас |
| `small.md` | **мелкое:** иконки интерфейса и товаров, логотип и фавикон, спрайты каравана, животных и людей, стоянка, объекты и всадники событий |
| `large.md` | **крупное:** фоны полосы пути, фон страницы, обложки городов, силуэты городов, карта |

## Правила оформления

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
clean readable silhouette, transparent background, no ground, no shadow, no text.
```

**C. Иконка — для мелких значков интерфейса:**
```
Game UI icon, single object, centered, side or three-quarter view.
Flat vector style: solid fills with 2-3 soft tones, one bold dark-brown outline (#2a1a10) of equal width
(about 6% of the icon size), rounded line ends. Warm earth palette: sand #c9a46a, ochre #d97f4b,
terracotta #b5553c, dark brown #2a1a10, cream #f3e8d0, at most one accent (turquoise #43bcae or saffron #f2a93b).
Readable at 24 px. Transparent background, square 512x512, object fills about 80% of the canvas.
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

## Что нужно сейчас (по приоритету, 6 декабря 2026)

| # | Что | Где промт | Статус |
|---|---|---|---|
| 1 | Ляньчжоу заново (одногорбые верблюды); Куча, Мерв, Рей заново с однотонным фоном `#00ff00` (на картинках нарисована клетка) | `large.md`, раздел 3 | нужно |
| 2 | Обложки: Керманшах, Ктесифон, Куфа, Анбар, Ракка, Халеб | `large.md`, раздел 3 | нужны (готовы 18) |
| 3 | Новая иллюстрированная карта главного экрана (без животных и мелочей) | `large.md`, раздел 6 | нужна |
| 4 | Нарезать и подключить фоны: степь, нагорье, река, Хорасан | `large.md`, раздел 1 | картинки готовы, нарезка за мной |
| 5 | Спрайты: учёный `scholar_walk`, монах `monk_walk`, всадники `tibet_ride`, `turk_ride`, `abbasid_rider`, `tang_soldier`, `people_sit`, иконки сумки | `small.md`, разделы 1.2, 4, 6 | нужны |
| 6 | Силуэты городов, 9 листов по землям | `large.md`, раздел 4 | нужны (в игре пока не используются) |

В inbox ждут нарезки и уже готовы: спрайты `bandit_ride`, `guard_watch`, `elect_walk`, `mobed_walk`; фоны Хорасан, степь, нагорье, река; 18 обложек городов.

Сделано и стоит в игре: фоны пустыни, коридора, гор, оазиса, степи; караван (верблюды, конь, купец, охранник, монах); набор иконок (v0.20.1); фон страницы «Караван под серпом луны» (v0.20.1); эмблема-логотип (v0.20.2); карта 750 года.

## Опыт генерации (коротко)

- **Спрайты (v0.26):** в `small.md` у каждой анимации свой полный промт — копировать целиком. Все кадры на одном изображении сеткой 4×2, фон прозрачный или сплошной `#00FF00`; кадры режу я сам.
- **Stable Diffusion** не умеет прозрачный фон и любит рамки. Делайте фон сплошным одним цветом (кремовым `#f3e8d0` или зелёным `#00ff00`), прозрачность я вырежу сам. В негатив: `frame, border, badge, white background, vignette`.
- **Клетчатый фон**, нарисованный вместо прозрачного, вырезается плохо: в полупрозрачных местах клетка остаётся. Лучше сплошной цвет.
- **Важное — в начало промта** (`Bactrian camel, TWO humps` — первыми словами).
- Удачный сид записывайте в имя файла.
- Генераторы не понимают координаты и градусы — рамку карты задаём картинкой-образцом (`large.md`, раздел 5).
