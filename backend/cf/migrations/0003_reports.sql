-- "Report a mistake" under an AI answer: sent only when the student agrees (see src/cf/reports.ts).
-- No user id, name, email or photo. expires_at (unix seconds): deleted by the Worker's daily cron after 90 days.
CREATE TABLE IF NOT EXISTS reports (
  id TEXT PRIMARY KEY,
  day TEXT NOT NULL,
  reason TEXT NOT NULL,
  grade INTEGER NOT NULL,
  style TEXT NOT NULL,
  photo INTEGER NOT NULL DEFAULT 0,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS reports_expires ON reports (expires_at);
