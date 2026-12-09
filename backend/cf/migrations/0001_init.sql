-- MonPhy on Cloudflare D1 (SQLite). Same data as the AWS DynamoDB tables.
-- Content rows keep the DynamoDB item as JSON in `data`, so both clouds share one seed and one API shape.

-- Section A: images per grade. sk = 'TOPIC#<id>' | 'IMAGE#<id>'
CREATE TABLE IF NOT EXISTS images (
  grade INTEGER NOT NULL,
  sk TEXT NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY (grade, sk)
);

-- Section B: formulas per topic. sk = '#TOPIC' | 'F#<id>'
CREATE TABLE IF NOT EXISTS formulas (
  topic_id TEXT NOT NULL,
  sk TEXT NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY (topic_id, sk)
);

-- A student's favorites and last opened item. user_id = Google "sub" from the verified token.
CREATE TABLE IF NOT EXISTS progress (
  user_id TEXT PRIMARY KEY,
  favorites TEXT NOT NULL DEFAULT '[]',
  last_opened TEXT,
  updated_at TEXT NOT NULL
);

-- MonPhy AI counters and plans (see backend/src/ai/usage.ts). Counters use n; the plan row uses data.
-- expires_at (unix seconds): old counters are deleted by the Worker's daily cron.
CREATE TABLE IF NOT EXISTS ai_usage (
  user_id TEXT NOT NULL,
  sk TEXT NOT NULL,
  n INTEGER,
  data TEXT,
  expires_at INTEGER,
  PRIMARY KEY (user_id, sk)
);
CREATE INDEX IF NOT EXISTS ai_usage_expires ON ai_usage (expires_at) WHERE expires_at IS NOT NULL;
