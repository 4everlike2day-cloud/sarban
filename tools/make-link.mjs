// Создать ссылку без админки: LINK_SECRET=... node tools/make-link.mjs 24 "Алишер"
import { makeToken } from '../worker/index.js';
const [hours = '24', who = ''] = process.argv.slice(2);
const secret = process.env.LINK_SECRET;
if (!secret) { console.error('Задайте LINK_SECRET'); process.exit(1); }
console.log('https://game.silkpass.uz/?t=' + await makeToken(secret, Number(hours), who));
