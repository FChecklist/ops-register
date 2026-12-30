-- DRAFT. Not run on any database. Project: all sites. Change: tracking/SEO rollout, 30 Dec 2026.
-- Target: the existing Cloudflare D1 visitor database (tables a_session, a_event, a_agg already exist).
-- Additive only: creates views (the names the brief asks for) and one new audit table. Changes no existing row.

-- Why views: the data is already collected; a second copy would double writes and need a second purge.
CREATE VIEW IF NOT EXISTS visitor_events AS
SELECT e.id, e.sid AS session_id, s.vid AS visitor_id, e.site, e.kind AS event, e.path, e.name, e.val AS option_key,
       e.n AS dwell_ms, e.x AS scroll_pct, e.at_ms,
       strftime('%Y-%m-%d %H:%M:%S UTC', e.at_ms/1000, 'unixepoch') AS at_utc,
       strftime('%Y-%m-%d %H:%M:%S IST', e.at_ms/1000, 'unixepoch', '+5 hours', '+30 minutes') AS at_ist,
       s.country, s.city, s.device, s.browser, s.os, s.ipshort, s.iph AS ip_hash, s.is_bot
FROM a_event e JOIN a_session s ON s.sid = e.sid;

-- steps is a bit mask: visit 1, pricing 2, signin 4, create 8, published 16, paypage 32, paid 64.
CREATE VIEW IF NOT EXISTS visitor_sessions AS
SELECT sid AS session_id, vid AS visitor_id, site, landing AS entry_path, exit_path, exit_section,
       (last_ms - first_ms)/1000 AS duration_s, pages,
       CASE WHEN steps & 64 THEN 'paid' WHEN steps & 32 THEN 'paypage' WHEN steps & 16 THEN 'published'
            WHEN steps & 8 THEN 'create' WHEN steps & 4 THEN 'signin' WHEN steps & 2 THEN 'pricing' ELSE 'visit' END AS highest_step,
       (steps & 64) <> 0 AS converted, src, ref_host, utm_source, utm_medium, utm_campaign,
       device, browser, os, lang, country, city, asn, is_bot, first_ms,
       strftime('%Y-%m-%d %H:%M:%S UTC', first_ms/1000, 'unixepoch') AS first_utc,
       strftime('%Y-%m-%d %H:%M:%S IST', first_ms/1000, 'unixepoch', '+5 hours', '+30 minutes') AS first_ist
FROM a_session;

-- Audit log: ONLY for a site that has none yet. Sites that already keep one (see the report) must not get a second.
-- actor_id, ip and device_id are for signed-in actors only; an anonymous visitor gets neither a full address nor a device id.
CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  site TEXT NOT NULL,
  actor_id TEXT, actor_role TEXT,
  action TEXT NOT NULL CHECK (action IN ('create','edit','publish','vote','approve','payment','export','pdf','delete','signin')),
  target TEXT NOT NULL,                       -- an opaque id, never a name, e-mail or mobile number
  at_ms INTEGER NOT NULL,
  at_utc TEXT GENERATED ALWAYS AS (strftime('%Y-%m-%d %H:%M:%S UTC', at_ms/1000, 'unixepoch')) VIRTUAL,
  at_ist TEXT GENERATED ALWAYS AS (strftime('%Y-%m-%d %H:%M:%S IST', at_ms/1000, 'unixepoch', '+5 hours', '+30 minutes')) VIRTUAL,
  ip TEXT, device_id TEXT,
  CHECK (actor_id IS NOT NULL OR (ip IS NULL AND device_id IS NULL))
);
CREATE INDEX IF NOT EXISTS audit_logs_site_at ON audit_logs (site, at_ms);
CREATE INDEX IF NOT EXISTS audit_logs_actor ON audit_logs (actor_id, at_ms);
CREATE TRIGGER IF NOT EXISTS audit_logs_no_update BEFORE UPDATE ON audit_logs BEGIN SELECT RAISE(ABORT, 'audit_logs is append-only'); END;
-- A row may be removed only after 365 days, so a mistake or a bad script cannot erase recent history.
CREATE TRIGGER IF NOT EXISTS audit_logs_no_early_delete BEFORE DELETE ON audit_logs
WHEN OLD.at_ms > (CAST(strftime('%s','now') AS INTEGER) - 365*86400)*1000
BEGIN SELECT RAISE(ABORT, 'audit_logs rows are kept for 365 days'); END;
