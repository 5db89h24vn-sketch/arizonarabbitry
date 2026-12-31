/* THE FAMILY VOTE (Site Idea 209, approved by William 19 Nov 2026; built 30 Dec 2026).

   Somebody choosing between two, three or four rabbits sends one link. Each phone that opens it picks one, and after
   its own pick it sees the count. Nothing is reserved by a vote.

   WHAT IS KEPT, and only this: which rabbits, the moment, one pick for each random token a browser made (so a phone
   counts once and can change its mind), and how many links and picks a month had, so William can see whether the page
   earns its place. No name, phone number, email or IP address. The terms say so in one sentence. A vote lasts seven
   days: after them its link answers "over", and the next request that comes deletes it with its picks.

   THE STORE is the D1 database this project already has, bound as LINE (functions/api/line.js says why D1 and not KV:
   one primary, one write at a time). Its three tables are this file's own and are made here, the first time.

   WHAT THE PAGE ASKS FOR (POST, Content-Type: application/json)
     {"make":["toast","mimosa"]}                          two to four rabbits that are for sale or about to open
       -> {"ok":true,"id":"K7Q2M9XB","rabbits":[...],"until":<ms>}
     {"look":"K7Q2M9XB","token":"<32 hex the browser made>"}
       -> {"ok":true,"id":...,"rabbits":["toast","mimosa"],"until":<ms>,"n":3,"mine":null,"votes":null}      n: how many picked
       -> {"ok":false,"why":"over"} (404)                 an address nobody made, or one of more than seven days ago
     {"pick":"toast","id":"K7Q2M9XB","token":"..."}       the pick, or the new pick, of this browser
       -> the answer of look, with "mine" and "votes":{"toast":2,"mimosa":1}: the count is told after a pick, so that
          nobody's pick follows the others'
   WHAT WILLIAM'S PAGE ASKS FOR, with "Authorization: Bearer <ADMIN_KEY>"
     GET /api/vote?stats=1 -> {"ok":true,"months":[{"month":"2026-12","links":3,"picks":7}, ...]}   twelve at most, newest first */

const DAYS = 7, LIFE = DAYS * 864e5, A_DAY = 300, PICKS = 60, BODY_MAX = 2048;
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   /* no I, O, 0 or 1 */
const TABLES = [
  'CREATE TABLE IF NOT EXISTS vote (id TEXT PRIMARY KEY, rabbits TEXT NOT NULL, at INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS vote_pick (id TEXT NOT NULL, token TEXT NOT NULL, rabbit TEXT NOT NULL, at INTEGER NOT NULL, counted INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (id, token))',
  'CREATE TABLE IF NOT EXISTS vote_month (month TEXT PRIMARY KEY, links INTEGER NOT NULL DEFAULT 0, picks INTEGER NOT NULL DEFAULT 0)'];

function json(data, status) { return new Response(JSON.stringify(data), { status: status || 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } }); }
const FAIL = () => json({ ok: false, why: 'store', retry: true }, 503);   /* no SQL, token or key in it */
const okRabbit = r => typeof r === 'string' && /^[a-z][a-z0-9-]{1,60}$/.test(r);
const okToken = t => typeof t === 'string' && /^[0-9a-f]{32}$/.test(t);
const okId = i => typeof i === 'string' && /^[A-HJ-NP-Z2-9]{8}$/.test(i);
function newId() { const a = new Uint8Array(8); crypto.getRandomValues(a); let s = ''; for (let i = 0; i < 8; i++) s += ABC[a[i] & 31]; return s; }
function sameSecret(a, b) { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }
function month(now) { return new Date(now - 7 * 36e5).toISOString().slice(0, 7); }   /* Arizona's month */

async function readBody(request) {   /* JSON only, 2,048 bytes at most */
  if (!/^application\/json\b/i.test(request.headers.get('Content-Type') || '')) return null;
  if (+(request.headers.get('Content-Length') || 0) > BODY_MAX || !request.body) return null;
  const t = await request.text(); if (t.length > BODY_MAX) return null;
  try { const b = JSON.parse(t); return b && typeof b === 'object' && !Array.isArray(b) ? b : null; } catch (e) { return null; }
}

/* the rabbits for sale, and those about to open: this deployment's own list (written by the build from rabbits.js) */
let OPEN = null;
async function openList(env, request) {
  if (OPEN) return OPEN;
  if (!env.ASSETS || typeof env.ASSETS.fetch !== 'function') return null;
  try {
    const r = await env.ASSETS.fetch(new Request(new URL('/line-open.json', request.url).toString()));
    const j = r && r.ok ? await r.json() : null;
    if (!j || !j.rabbits || typeof j.rabbits !== 'object' || Array.isArray(j.rabbits)) return null;
    return (OPEN = new Set(Object.keys(j.rabbits)));
  } catch (e) { return null; }
}

/* the tables once for each start of this function; what is older than seven days goes at most once an hour */
let made = false, swept = 0;
async function storeOf(env, now) {
  const db = env.LINE.withSession ? env.LINE.withSession('first-primary') : env.LINE;
  if (!made) { await db.batch(TABLES.map(t => db.prepare(t))); made = true; }
  if (now - swept > 36e5 || now < swept) { swept = now; await db.batch([
    db.prepare('DELETE FROM vote_pick WHERE id IN (SELECT id FROM vote WHERE at <= ?1)').bind(now - LIFE), db.prepare('DELETE FROM vote WHERE at <= ?1').bind(now - LIFE)]); }
  return db;
}
async function answer(db, id, token, now) {
  const v = await db.prepare('SELECT rabbits, at, (SELECT rabbit FROM vote_pick WHERE id = ?1 AND token = ?2) AS mine FROM vote WHERE id = ?1 AND at > ?3').bind(id, token, now - LIFE).first();
  if (!v) return json({ ok: false, why: 'over' }, 404);
  const rabbits = JSON.parse(v.rabbits), votes = {}; let n = 0; for (const r of rabbits) votes[r] = 0;
  const { results } = await db.prepare('SELECT rabbit, COUNT(*) AS n FROM vote_pick WHERE id = ?1 GROUP BY rabbit').bind(id).all();
  for (const r of results || []) if (r.rabbit in votes) { votes[r.rabbit] = r.n; n += r.n; }
  return json({ ok: true, id, rabbits, until: v.at + LIFE, n, mine: v.mine || null, votes: v.mine ? votes : null });
}

export async function onRequestGet({ request, env }) {
  if (new URL(request.url).searchParams.get('stats') !== '1') return json({ ok: false, why: 'POST' }, 405);
  const h = request.headers.get('Authorization') || '';
  if (!env.ADMIN_KEY || !h.startsWith('Bearer ') || !sameSecret(h.slice(7).trim(), env.ADMIN_KEY)) return json({ ok: false, why: env.ADMIN_KEY ? 'wrong key' : 'no admin key set' }, env.ADMIN_KEY ? 401 : 503);
  if (!env.LINE) return json({ ok: false, why: 'no store' }, 503);
  try { const db = await storeOf(env, Date.now()); const { results } = await db.prepare('SELECT month, links, picks FROM vote_month ORDER BY month DESC LIMIT 12').all(); return json({ ok: true, months: results || [] }); } catch (e) { return FAIL(); }
}

export async function onRequestPost({ request, env }) {
  if (!env.LINE) return json({ ok: false, why: 'no store' }, 503);
  let b; try { b = await readBody(request); } catch (e) { b = null; }
  if (!b) return json({ ok: false, why: 'bad body' }, 400);
  const now = Date.now();
  try {
    if (b.make !== undefined) {
      const w = b.make; if (!Array.isArray(w) || w.length < 2 || w.length > 4 || new Set(w).size !== w.length || !w.every(okRabbit)) return json({ ok: false, why: 'two to four rabbits' }, 400);
      const list = await openList(env, request); if (!list) return json({ ok: false, why: 'no list', retry: true }, 503);
      if (!w.every(r => list.has(r))) return json({ ok: false, why: 'not listed' }, 403);
      const db = await storeOf(env, now);
      for (let i = 0; i < 4; i++) {   /* one statement: a new vote, while the day has room (300: far above any real day) */
        const id = newId(), [r] = await db.batch([   /* the vote and its place in the month's count: one transaction, both or neither */
          db.prepare('INSERT INTO vote (id, rabbits, at) SELECT ?1, ?2, ?3 WHERE (SELECT COUNT(*) FROM vote WHERE at > ?4) < ?5 ON CONFLICT(id) DO NOTHING').bind(id, JSON.stringify(w), now, now - 864e5, A_DAY),
          db.prepare('INSERT INTO vote_month (month, links) SELECT ?1, 1 WHERE EXISTS (SELECT 1 FROM vote WHERE id = ?2 AND at = ?3) ON CONFLICT(month) DO UPDATE SET links = links + 1').bind(month(now), id, now)]);
        if (r.meta && r.meta.changes === 1) return json({ ok: true, id, rabbits: w, until: now + LIFE });
        const c = await db.prepare('SELECT COUNT(*) AS n FROM vote WHERE at > ?1').bind(now - 864e5).first(); if (c && c.n >= A_DAY) return json({ ok: false, why: 'full today' }, 429);
      }
      return json({ ok: false, why: 'try again', retry: true }, 503);
    }
    if (b.look !== undefined) { if (!okId(b.look) || !okToken(b.token)) return json({ ok: false, why: 'over' }, 404); return await answer(await storeOf(env, now), b.look, b.token, now); }
    if (b.pick !== undefined) {
      if (!okRabbit(b.pick) || !okId(b.id) || !okToken(b.token)) return json({ ok: false, why: 'id, pick and token' }, 400);
      const db = await storeOf(env, now), v = await db.prepare('SELECT rabbits FROM vote WHERE id = ?1 AND at > ?2').bind(b.id, now - LIFE).first();
      if (!v) return json({ ok: false, why: 'over' }, 404);
      if (JSON.parse(v.rabbits).indexOf(b.pick) < 0) return json({ ok: false, why: 'not in this vote' }, 400);
      /* the pick, the month's count of it, and the mark that it is counted: one transaction. Two tabs of one phone that pick in the same second are one pick and one in the count */
      const [r] = await db.batch([
        db.prepare('INSERT INTO vote_pick (id, token, rabbit, at) SELECT ?1, ?2, ?3, ?4 WHERE EXISTS (SELECT 1 FROM vote_pick WHERE id = ?1 AND token = ?2) OR (SELECT COUNT(*) FROM vote_pick WHERE id = ?1) < ?5 ON CONFLICT(id, token) DO UPDATE SET rabbit = excluded.rabbit, at = excluded.at').bind(b.id, b.token, b.pick, now, PICKS),
        db.prepare('INSERT INTO vote_month (month, picks) SELECT ?1, 1 WHERE EXISTS (SELECT 1 FROM vote_pick WHERE id = ?2 AND token = ?3 AND counted = 0) ON CONFLICT(month) DO UPDATE SET picks = picks + 1').bind(month(now), b.id, b.token),
        db.prepare('UPDATE vote_pick SET counted = 1 WHERE id = ?1 AND token = ?2 AND counted = 0').bind(b.id, b.token)]);
      if (!(r.meta && r.meta.changes === 1)) return json({ ok: false, why: 'full' }, 429);
      return await answer(db, b.id, b.token, now);
    }
    return json({ ok: false, why: 'make, look or pick' }, 400);
  } catch (e) { return FAIL(); }
}
export async function onRequest() { return json({ ok: false, why: 'GET or POST' }, 405); }
