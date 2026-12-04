PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS mailboxes (id INTEGER PRIMARY KEY CHECK(id BETWEEN 1 AND 12), password_salt TEXT NOT NULL, password_hash TEXT NOT NULL, password_iterations INTEGER NOT NULL DEFAULT 310000, must_change INTEGER NOT NULL DEFAULT 1 CHECK(must_change IN(0,1)), failed_attempts INTEGER NOT NULL DEFAULT 0, locked_until INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')), updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')));
CREATE TABLE IF NOT EXISTS messages (id TEXT PRIMARY KEY, mailbox_id INTEGER NOT NULL REFERENCES mailboxes(id) ON DELETE CASCADE, sender_name TEXT NOT NULL, sender_email TEXT, subject TEXT NOT NULL, body TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')));
CREATE INDEX IF NOT EXISTS idx_messages_mailbox_created ON messages(mailbox_id,created_at DESC);
CREATE TABLE IF NOT EXISTS rate_limits (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT NOT NULL,mailbox_id INTEGER NOT NULL,created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS idx_rate_limits_ip_time ON rate_limits(ip_hash,created_at);
