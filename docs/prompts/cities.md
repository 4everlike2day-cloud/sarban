# Промты: обложки городов

Обновлено 8 декабря 2026. Общие куски промта (`CONTEXT`, `STYLE A/B/C`, `NEGATIVE`) и правила — в `README.md`. Список того, что осталось заказать по всем файлам, — там же.

**Что дозаказать:** ничего — все 28 обложек в игре. По желанию: перегенерировать с фоном `#00ff00` Кучу, Дамаск и Хамадан, если на краях видна кайма от вырезанной клетки.

## 3. Обложки городов — ✅ все 28 в игре

**Где живут:** экран создания купца (карточка города справа), «Путевые записки» и окно города. **Замеры:** 2:1, лучше 1792 × 896. Главное — в средней горизонтальной полосе, нижняя треть спокойная и темнее (туда ложится подпись).

**Состояние (6 декабря 2026, вечер, v0.45):** все 28 обложек в игре. У Кучи, Дамаска и Хамадана была нарисована клетка вместо прозрачности, я вырезал её автоматически: если на каком-то краю заметна кайма, перегенерируйте с фоном `#00ff00`. Один промт = одна картинка.

Перегенерировать: сейчас нечего (Чач и Константинополь заменены в v0.58.2). Дуньхуан, Турфан и Ляньчжоу заменены в v0.55; кайма у Кучи, Дамаска, Хамадана — по желанию.

| Код | Город | Земля | Статус |
|---|---|---|---|
| CA | Чанъань | I | ✅ |
| DH | Дуньхуан | I | ✅ (заменено в v0.55) |
| TF | Турфан | II | ✅ (заменено в v0.55) |
| LZ | Ляньчжоу | I | ✅ (заменено в v0.55) |
| KU | Куча | II | ✅ (клетку вырезал автоматически, проверить) |
| HT | Хотан | II | ✅ |
| KS | Кашгар | II | ✅ |
| SY | Суяб | III | ✅ (заменено в v0.57) |
| OS | Фергана | III | ✅ |
| CH | Чач | III | ✅ (заменено в v0.58.2) |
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
| CP | Константинополь | VIII | ✅ (заменено в v0.58.2) |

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
