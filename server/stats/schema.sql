-- База статистики «Караван-баши» (Cloudflare D1)
CREATE TABLE IF NOT EXISTS games (
  gid TEXT PRIMARY KEY,          -- id партии
  pid TEXT,                      -- анонимный id игрока (случайный, хранится в браузере)
  v TEXT, diff TEXT, mode TEXT, home TEXT, nat TEXT, rel TEXT, start INTEGER,
  days INTEGER, city TEXT, screen TEXT, end_kind TEXT, cause TEXT, old INTEGER,
  worth INTEGER, start_worth INTEGER, cities INTEGER, visited TEXT,
  st TEXT, ach TEXT, score INTEGER, active INTEGER, evc TEXT, tabs TEXT, mob INTEGER,
  country TEXT, created INTEGER, updated INTEGER
);
CREATE INDEX IF NOT EXISTS games_upd ON games(updated);
CREATE INDEX IF NOT EXISTS games_pid ON games(pid);
CREATE TABLE IF NOT EXISTS scores (
  gid TEXT PRIMARY KEY, pid TEXT, nick TEXT, hidden INTEGER DEFAULT 0,
  score INTEGER, diff TEXT, mode TEXT, cities INTEGER, days INTEGER, created INTEGER
);
CREATE INDEX IF NOT EXISTS scores_rank ON scores(hidden, score DESC);
CREATE TABLE IF NOT EXISTS errors (id INTEGER PRIMARY KEY AUTOINCREMENT, v TEXT, m TEXT, l INTEGER, country TEXT, ts INTEGER);
CREATE TABLE IF NOT EXISTS banned (word TEXT PRIMARY KEY);

-- Отзывы игроков (форма «Отзыв» в игре)
CREATE TABLE IF NOT EXISTS feedback (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT, text TEXT, contact TEXT, ctx TEXT, v TEXT, country TEXT, iph TEXT, ts INTEGER);
CREATE INDEX IF NOT EXISTS feedback_ts ON feedback(ts);
