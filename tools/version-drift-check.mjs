#!/usr/bin/env node
// version-drift-check.mjs
//
// Read-only drift check between live version files and VERSIONS.csv.
// Plain Node (>= 18, global fetch), no dependencies. Changes nothing.
//
// For every CSV row that has a live URL (address_or_item) and a version-file
// path (version_source, e.g. /version.json or a full https URL), fetches the
// live file with a 15 s timeout and compares it with the latest CSV row for
// that product (latest = greatest live_date, ties broken by file order).
//
// Status values:
//   MATCH        live version == recorded version, and commit hashes agree
//   MISMATCH     live version != recorded version, or both hashes present and differ
//   NO-HASH      version agrees, but no commit hash is comparable (one side has none)
//   UNREACHABLE  fetch failed, timeout, non-JSON, or no version field
//
// Recorded commit hash is a heuristic: a 7-40 char hex token (with at least one
// digit) that follows the word "commit" in notes_and_ids, or else the first one
// within 40 characters after the recorded version string.
//
// Usage:  node version-drift-check.mjs [path/to/VERSIONS.csv]
// Exit:   0 if no MISMATCH, 1 if any MISMATCH.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const csvPath = process.argv[2] || join(here, '..', 'VERSIONS.csv');
const TIMEOUT_MS = 15000;

function parseCsv(text) {
  const rows = [];
  let field = '';
  let row = [];
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else { quoted = false; }
      } else {
        field += c;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ',') {
      row.push(field); field = '';
    } else if (c === '\n') {
      row.push(field); rows.push(row); row = []; field = '';
    } else if (c !== '\r') {
      field += c;
    }
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  const [header, ...body] = rows;
  return body
    .filter((r) => r.length > 1)
    .map((r, idx) => {
      const o = { _index: idx };
      header.forEach((h, j) => { o[h.trim()] = (r[j] ?? '').trim(); });
      return o;
    });
}

// Returns { url, versionUrl } or null if the row has no usable live URL / version path.
function liveTargets(row) {
  const addr = row.address_or_item || '';
  let base = null;
  if (/^https?:\/\//i.test(addr)) base = addr.replace(/\/+$/, '');
  else if (/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(addr)) base = `https://${addr}`;
  if (!base) return null;
  // version_source often carries a note after the path, e.g. "/version.json (read 2026-12-27)".
  // Only the first word is the address; fetching the whole cell gave false HTTP 404s.
  let vs = ((row.version_source || '').trim().split(/\s+/)[0] || '').replace(/[;,)]+$/, '');
  // "static/version.json" is the file path in the repo; the site serves it at /version.json.
  if (/^(static\/)?version\.json$/i.test(vs)) vs = `/version.json`;
  let versionUrl = null;
  if (/^https?:\/\//i.test(vs)) versionUrl = vs;
  else if (vs.startsWith('/')) versionUrl = base + vs;
  if (!versionUrl) return null;
  return { url: base, versionUrl };
}

async function fetchLive(versionUrl) {
  try {
    const res = await fetch(versionUrl, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      redirect: 'follow',
      headers: { 'cache-control': 'no-cache', 'user-agent': 'ops-register-drift-check/1.0' },
    });
    if (!res.ok) return { err: `HTTP ${res.status}` };
    const text = await res.text();
    let j;
    try { j = JSON.parse(text); } catch { return { err: 'not JSON' }; }
    const version = j.version ?? j.appVersion ?? j.app_version ?? j.app ?? null;
    if (version == null) return { err: 'no version field' };
    const hash =
      j.commit ?? j.commitSha ?? j.commit_sha ?? j.commitHash ?? j.commit_hash ??
      j.gitCommit ?? j.git_commit ?? j.gitSha ?? j.git_sha ?? j.sha ?? null;
    return { version: String(version), hash: hash ? String(hash) : null };
  } catch (e) {
    const timedOut = e && (e.name === 'TimeoutError' || e.name === 'AbortError');
    return { err: timedOut ? 'timeout after 15 s' : `fetch failed: ${e && e.message}` };
  }
}

function recordedHash(notes, version) {
  const tokens = [];
  const re = /\b[0-9a-f]{7,40}\b/gi;
  let m;
  while ((m = re.exec(notes))) {
    if (/\d/.test(m[0]) && !/^\d+$/.test(m[0])) tokens.push({ tok: m[0].toLowerCase(), pos: m.index });
  }
  // 0) an explicit "commit <hash>" is the best evidence; deploy and rollback ids are also hex
  const explicit = tokens.find((t) => /commit[ :=]*$/.test(notes.slice(Math.max(0, t.pos - 9), t.pos).toLowerCase()));
  if (explicit) return explicit.tok;
  const after = (notes.indexOf(version) >= 0) ? notes.indexOf(version) : -1;
  // 1) first token within 40 chars after the recorded version string
  if (after >= 0) {
    for (const t of tokens) {
      if (t.pos > after && t.pos - after <= 40 + version.length) return t.tok;
    }
  }
  // 2) token preceded by the word "commit" within 12 chars
  for (const t of tokens) {
    const before = notes.slice(Math.max(0, t.pos - 12), t.pos).toLowerCase();
    if (before.includes('commit')) return t.tok;
  }
  return null;
}

function hashesAgree(a, b) {
  const x = a.toLowerCase(), y = b.toLowerCase();
  const n = Math.min(x.length, y.length, 40);
  return n >= 7 && x.slice(0, n) === y.slice(0, n);
}

const rows = parseCsv(readFileSync(csvPath, 'utf8'));

// A cell such as "unverified" is not a date and must not sort as newer than a real date.
const day = (r) => (/^\d{4}-\d{2}-\d{2}/.test(r.live_date || '') ? r.live_date.slice(0, 10) : '');

// Group by product (address_or_item); latest row = greatest live_date, then file order.
const byProduct = new Map();
for (const r of rows) {
  const key = r.address_or_item;
  if (!key) continue;
  if (!byProduct.has(key)) byProduct.set(key, []);
  byProduct.get(key).push(r);
}

const results = [];
let skippedNoTarget = 0;
for (const [product, list] of byProduct) {
  const latest = [...list].sort((a, b) =>
    day(b).localeCompare(day(a)) || b._index - a._index)[0];
  // use the most recent row among those that carry a live URL and version path
  const qualifying = list
    .map((r) => ({ r, t: liveTargets(r) }))
    .filter((x) => x.t)
    .sort((a, b) => day(b.r).localeCompare(day(a.r)) || b.r._index - a.r._index);
  if (!qualifying.length) { skippedNoTarget++; continue; }
  results.push({ product, latest, target: qualifying[0].t });
}

// Fetch each distinct version URL once.
const urls = [...new Set(results.map((x) => x.target.versionUrl))];
const fetched = new Map();
await Promise.all(urls.map(async (u) => fetched.set(u, await fetchLive(u))));

const lines = [];
const counts = { MATCH: 0, MISMATCH: 0, 'NO-HASH': 0, UNREACHABLE: 0 };
for (const { product, latest, target } of results) {
  const live = fetched.get(target.versionUrl);
  const recVer = latest.live_version || '';
  let status, liveVer = '-', detail = '';
  if (live.err) {
    status = 'UNREACHABLE';
    detail = live.err;
  } else {
    liveVer = live.version;
    const recHash = recordedHash(latest.notes_and_ids || '', recVer);
    if (liveVer !== recVer) {
      status = 'MISMATCH';
      detail = `version differs`;
    } else if (live.hash && recHash) {
      if (hashesAgree(live.hash, recHash)) { status = 'MATCH'; detail = `hash ${live.hash.slice(0, 12)}`; }
      else { status = 'MISMATCH'; detail = `hash live ${live.hash.slice(0, 12)} vs recorded ${recHash}`; }
    } else {
      status = 'NO-HASH';
      detail = live.hash ? `live hash ${live.hash.slice(0, 12)}, none recorded` : 'live file shows no hash';
    }
  }
  counts[status]++;
  lines.push({ product, url: target.url, liveVer, recVer, status, detail, kind: latest.kind, date: latest.live_date });
}

lines.sort((a, b) => a.product.localeCompare(b.product));
const mismatches = counts.MISMATCH;
const now = new Date().toISOString();

const out = [];
out.push('# Version drift check run 1');
out.push('');
out.push(`Run at: ${now} (UTC). Source: \`${csvPath}\`. Read-only: nothing fetched was changed, nothing was fixed.`);
out.push('');
out.push('Note: some products are mid-release, so MISMATCH rows are expected while a deploy is in flight or a CSV row is ahead of or behind the live file. Each MISMATCH needs a look, not an automatic fix.');
out.push('');
out.push('| product | URL | live version | recorded version | status | detail |');
out.push('|---|---|---|---|---|---|');
for (const l of lines) {
  out.push(`| ${l.product} | ${l.url} | ${l.liveVer} | ${l.recVer} | ${l.status} | ${l.detail.replace(/\|/g, '/')} |`);
}
out.push('');
out.push(`Summary: ${lines.length} products checked. MATCH ${counts.MATCH}, MISMATCH ${counts.MISMATCH}, NO-HASH ${counts['NO-HASH']}, UNREACHABLE ${counts.UNREACHABLE}. Rows skipped (no live URL or no version-file path): ${skippedNoTarget} products.`);
out.push(`Exit code: ${mismatches > 0 ? 1 : 0}`);

console.log(out.join('\n'));
process.exitCode = mismatches > 0 ? 1 : 0;
