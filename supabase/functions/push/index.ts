// Sends CodeIt notifications.
// GET  gives the public key that a browser needs to turn notifications on.
// POST sends the news rows of push_sends that are waiting, and the study reminders that are due.
// It takes no input, so calling it can't send anything else.
// Messages are empty: the app wakes up, asks which kind it is and finds the words itself.
const base = Deno.env.get('SUPABASE_URL')!;
const secret = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}').default;
const cors = { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' };

async function db(path: string, method = 'GET', body?: unknown, prefer = 'return=representation') {
  const headers: Record<string, string> = { apikey: secret, 'Content-Type': 'application/json', Prefer: prefer };
  if (secret.startsWith('ey')) headers.Authorization = 'Bearer ' + secret;
  const r = await fetch(`${base}/rest/v1/${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!r.ok) throw new Error(`${method} ${path.split('?')[0]} ${r.status}`);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}

const b64 = (b: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const text = (o: unknown) => b64(new TextEncoder().encode(JSON.stringify(o)));
const alg = { name: 'ECDSA', namedCurve: 'P-256' };

async function key() {
  let [k] = await db('push_key?select=public_key,private_jwk');
  if (!k) {
    const pair = await crypto.subtle.generateKey(alg, true, ['sign', 'verify']) as CryptoKeyPair;
    await db('push_key', 'POST', {
      public_key: b64(await crypto.subtle.exportKey('raw', pair.publicKey)),
      private_jwk: await crypto.subtle.exportKey('jwk', pair.privateKey),
    }, 'resolution=ignore-duplicates,return=minimal');
    [k] = await db('push_key?select=public_key,private_jwk');
  }
  return k as { public_key: string; private_jwk: JsonWebKey };
}

async function sender() {
  const k = await key();
  const signer = await crypto.subtle.importKey('jwk', k.private_jwk, alg, false, ['sign']);
  const passes = new Map<string, Promise<string>>();
  const pass = (aud: string) => {
    if (!passes.has(aud)) passes.set(aud, (async () => {
      const head = text({ typ: 'JWT', alg: 'ES256' }) + '.' + text({ aud, exp: Math.floor(Date.now() / 1000) + 43200, sub: 'mailto:info@finnitrex.com' });
      const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, signer, new TextEncoder().encode(head));
      return `vapid t=${head}.${b64(sig)}, k=${k.public_key}`;
    })());
    return passes.get(aud)!;
  };
  // ttl: how long a phone that is off may still receive it, in seconds
  return async (list: string[], topic: string, ttl: number, n: { delivered: number; removed: number; failed: number }) => {
    for (let i = 0; i < list.length; i += 100) await Promise.all(list.slice(i, i + 100).map(async (endpoint) => {
      try {
        const r = await fetch(endpoint, {
          method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10000),
          headers: { Authorization: await pass(new URL(endpoint).origin), TTL: String(ttl), Urgency: 'normal', Topic: topic, 'Content-Length': '0' },
        });
        await r.body?.cancel();
        if (r.ok) n.delivered++;
        else if (r.status === 404 || r.status === 410) { n.removed++; await db('push_devices?endpoint=eq.' + encodeURIComponent(endpoint), 'DELETE', undefined, 'return=minimal'); }
        else { n.failed++; console.error('push refused', r.status); }
      } catch (e) { n.failed++; console.error('push failed', String(e)); }
    }));
  };
}

async function run() {
  const jobs = await db('push_sends?sent_at=is.null', 'PATCH', { sent_at: new Date().toISOString() });
  const due = await db('rpc/claim_nudges', 'POST', {}) as string[];
  if (!jobs.length && !due.length) return [];
  const send = await sender();
  const report = [];
  if (due.length) {
    const n = { delivered: 0, removed: 0, failed: 0 };
    await send(due, 'codeit-reminder', 7200, n);
    report.push({ reminders: due.length, ...n });
  }
  for (const job of jobs) {
    const n = { delivered: 0, removed: 0, failed: 0 };
    let after = '';
    for (;;) {
      const rows = await db(`push_devices?select=endpoint&order=endpoint&limit=500&site=eq.${encodeURIComponent(job.site)}&endpoint=gt.${encodeURIComponent(after)}`) as { endpoint: string }[];
      if (!rows.length) break;
      const from = after;
      after = rows[rows.length - 1].endpoint;
      await db(`push_devices?site=eq.${encodeURIComponent(job.site)}&endpoint=gt.${encodeURIComponent(from)}&endpoint=lte.${encodeURIComponent(after)}`, 'PATCH', { kind: 'news' }, 'return=minimal');
      await send(rows.map((r) => r.endpoint), 'codeit-update', 259200, n);
    }
    await db(`push_sends?id=eq.${job.id}`, 'PATCH', n, 'return=minimal');
    report.push({ id: job.id, ...n });
  }
  return report;
}

Deno.serve(async (req) => {
  try {
    if (req.method === 'GET') return new Response(JSON.stringify({ key: (await key()).public_key }), { headers: cors });
    if (req.method === 'POST') return new Response(JSON.stringify(await run()), { headers: cors });
    return new Response(null, { status: req.method === 'OPTIONS' ? 204 : 405, headers: cors });
  } catch (e) {
    console.error(e);
    return new Response('{"error":"failed"}', { status: 500, headers: cors });
  }
});
