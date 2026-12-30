-- DRAFT, read-only. Run against the visitor database after 001. Each statement stands alone.
-- 1 Daily humans and bots (28 days)
SELECT substr(first_ist,1,10) AS day_ist, site,
       COUNT(DISTINCT CASE WHEN is_bot=0 THEN visitor_id END) AS unique_humans,
       SUM(is_bot=0) AS human_sessions, SUM(is_bot=1) AS bot_sessions
FROM visitor_sessions WHERE first_ms > (CAST(strftime('%s','now') AS INTEGER)-28*86400)*1000 GROUP BY 1,2 ORDER BY 1 DESC,2;
-- 2 Weekly unique humans
SELECT strftime('%Y-W%W', first_ms/1000,'unixepoch','+5 hours','+30 minutes') AS week_ist, site, COUNT(DISTINCT visitor_id) AS unique_humans
FROM visitor_sessions WHERE is_bot=0 GROUP BY 1,2 ORDER BY 1 DESC,2;
-- 3 Top pages and sections with average dwell
SELECT site, path, name AS section, COUNT(*) AS views, ROUND(SUM(dwell_ms)/1000.0/COUNT(DISTINCT session_id),1) AS avg_seconds
FROM visitor_events WHERE event='sec' AND is_bot=0 GROUP BY 1,2,3 ORDER BY views DESC LIMIT 50;
-- 4 Funnel reach and drop-off (percentage of human sessions that reached each step)
WITH s AS (SELECT site, steps FROM a_session WHERE is_bot=0)
SELECT site, COUNT(*) AS sessions,
  ROUND(100.0*SUM((steps&2)<>0)/COUNT(*),1) AS pricing_pct, ROUND(100.0*SUM((steps&4)<>0)/COUNT(*),1) AS signin_pct,
  ROUND(100.0*SUM((steps&8)<>0)/COUNT(*),1) AS create_pct, ROUND(100.0*SUM((steps&16)<>0)/COUNT(*),1) AS published_pct,
  ROUND(100.0*SUM((steps&32)<>0)/COUNT(*),1) AS paypage_pct, ROUND(100.0*SUM((steps&64)<>0)/COUNT(*),1) AS paid_pct
FROM s GROUP BY site;
-- 5 City and country
SELECT site, country, city, COUNT(*) AS sessions FROM visitor_sessions WHERE is_bot=0 GROUP BY 1,2,3 ORDER BY sessions DESC LIMIT 50;
-- 6 Mobile and desktop
SELECT site, device, COUNT(*) AS sessions FROM visitor_sessions WHERE is_bot=0 GROUP BY 1,2;
-- 7 Latest audit entries
SELECT at_ist, site, actor_role, action, target FROM audit_logs ORDER BY id DESC LIMIT 100;
