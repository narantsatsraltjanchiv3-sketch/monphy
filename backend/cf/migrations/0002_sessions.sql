-- "Stay signed in" (see backend/src/cf/session.ts). The cookie itself is never stored, only its SHA-256.
-- No names or emails. user_id = Google "sub" from the verified token. expires_at = unix seconds.
CREATE TABLE IF NOT EXISTS sessions (
  id_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user_id);
CREATE INDEX IF NOT EXISTS sessions_expires ON sessions (expires_at);
