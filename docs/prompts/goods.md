# Промты: иконки товаров

Обновлено 8 декабря 2026. Общие куски промта (`CONTEXT`, `STYLE A/B/C`, `NEGATIVE`) и правила — в `README.md`. Список того, что осталось заказать по всем файлам, — там же.

**Что дозаказать:** отдельные иконки для **чёрного перца** и **шафрана** (сейчас у обоих стоит пучок трав `herbs`) — промт в разделе 1.3 ниже. Остальные 34 товара с иконками.

## 1. Иконки товаров (стиль C) — ✅ в игре

**Где живут:** панель состояния, караван-сарай, базар, путевые записки. На экране 16–32 px на тёмно-синем фоне `#152847`: крупный силуэт, мало деталей.
**Файлы:** исходник 512 px → `assets/source/icons/set/<имя>.png`, в игру — `assets/icons/set/<имя>.webp` 128 px.
**Проверка:** уменьшить до 24 px — силуэт узнаётся? Контур и палитра как у соседних иконок? Объект смотрит вправо (кроме монеты и свитка).

Сборка промта: `STYLE C` + строка объекта из таблицы + `NEGATIVE` + для SD: `photo, 3D render, glossy, drop shadow, thin hairline outline, cartoon face`.

Товары (все ✅): шёлк — рулон узорной ткани (`silk`); бумага — стопка листов (`paper`); хлопок — свёрток ткани (`cotton`); нашатырь — горшок с белыми кристаллами (`naosha`); нефрит — зелёный камень (`jade`); серебряная утварь — слиток (`silver`); стекло — синий кувшин (`glass`); ладан — курильница (`incense`); лазурит — синий камень (`lapis`).

### 1.1 Иконки товаров — одним холстом 5×5 — ✅ готово, в игре

Один промт — 25 иконок на одном изображении сеткой 5×5: все товары v0.28, у которых ещё нет иконки, и две пасхалки. Порядок важен: по нему я пойму, где какая, и вырежу сам. Уже есть иконки: шёлк, бумага, ткани (cotton), нашатырь, нефрит, кони, серебро, стекло, ладан, лазурит, шафран (herbs), медные светильники (lamp). Файл: `atlas_goods.png`. Статус: ✅ готово, в игре.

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

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green.

Do NOT draw: numbers, captions, letters, text, grid lines, cell borders, a frame around the image, a watermark, shadows, photo or 3D render look, gloss.
```

### 1.3 Дозаказ: перец и шафран — ✅ в игре (15 декабря 2026, вместе с дромадером на листе `assets/source/icons/goods3.png`)

Сейчас у перца и шафрана одна и та же заглушка — пучок трав. **Файл:** `assets/source/icons/goods2.png`, иконки `pepper` и `saff`. Нарежу и подключу сам.

```
ICON ATLAS for a browser game: ONE image that contains 2 DIFFERENT separate game icons side by side, each alone in its own cell. Not a scene: I will cut the icons apart myself.

LAYOUT: 2 columns x 1 row, canvas 1024x512. Each icon is centred in its own invisible square cell and fills about 75% of it, with clear empty space around; nothing touches the neighbouring cell.

THE 2 ICONS, left to right:
1. black pepper: a small open cloth sack spilling a heap of round black peppercorns, two or three loose peppercorns in front
2. saffron: a small shallow dish with a heap of thin dark-red saffron threads, one purple crocus flower with red stigmas lying beside it

STYLE: flat vector game UI icons. Solid fills with 2-3 soft tones, one bold dark-brown outline (#2a1a10) of equal width (about 6% of an icon), rounded line ends. Warm earth palette: sand #c9a46a, ochre #d97f4b, terracotta #b5553c, dark brown #2a1a10, cream #f3e8d0, at most one accent colour per icon. Each icon must stay readable at 24 px. Same style as the existing goods icons.

BACKGROUND: one flat solid pure chroma-key green #00FF00 everywhere, filling the whole canvas edge to edge. It must NOT be transparent and must NOT be a checkerboard or grid pattern - no gradient, no texture, no glow or shadow on the green.

Do NOT draw: numbers, captions, letters, text, grid lines, cell borders, a frame, a watermark, shadows, photo or 3D render look, gloss.
```
