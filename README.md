# Sarban — закрытый тест

Браузерная историческая торговая игра о Шёлковом пути (750 год).

## Как устроено
- `public/` — сама игра (статичные файлы).
- `worker/index.js` — привратник на Cloudflare Workers: пускает в игру только по подписанной временной ссылке.
- `wrangler.toml` — настройки Worker (домен game.silkpass.uz).
- `.github/workflows/deploy.yml` — при пуше в `main` игра выкладывается на Cloudflare.

## Ссылки для тестеров
- Создать: `https://game.silkpass.uz/_admin` → ключ администратора, срок (1 ч … неделя), заметка «для кого».
- Ссылка ставит в браузер пропуск до конца срока. После срока игра не открывается.
- Отозвать все ссылки сразу: сменить секрет `LINK_SECRET` в GitHub и перевыложить.

## Секреты (GitHub → Settings → Secrets and variables → Actions)
`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `LINK_SECRET` (длинная случайная строка), `ADMIN_KEY` (пароль для /_admin).
