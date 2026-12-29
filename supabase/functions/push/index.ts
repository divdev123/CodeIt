// Sends CodeIt notifications.
// GET  gives the public key that a browser needs to turn notifications on.
// POST sends every row of push_sends that is still waiting. It takes no input, so calling it can't send anything else.
// Messages are empty: the app wakes up and reads what is new from its own site.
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

async function send() {
  const jobs = await db('push_sends?sent_at=is.null', 'PATCH', { sent_at: new Date().toISOString() });
  if (!jobs.length) return [];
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
  const report = [];
  for (const job of jobs) {
    const n = { delivered: 0, removed: 0, failed: 0 };
    const codes: Record<string, number> = {};
    let after = '';
    for (;;) {
      const rows = await db(`push_devices?select=endpoint&order=endpoint&limit=100&site=eq.${encodeURIComponent(job.site)}&endpoint=gt.${encodeURIComponent(after)}`) as { endpoint: string }[];
      if (!rows.length) break;
      after = rows[rows.length - 1].endpoint;
      await Promise.all(rows.map(async ({ endpoint }) => {
        try {
          const r = await fetch(endpoint, {
            method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10000),
            headers: { Authorization: await pass(new URL(endpoint).origin), TTL: '259200', Urgency: 'normal', Topic: 'codeit-update', 'Content-Length': '0' },
          });
          await r.body?.cancel();
          codes[r.status] = (codes[r.status] ?? 0) + 1;
          if (r.ok) n.delivered++;
          else if (r.status === 404 || r.status === 410) { n.removed++; await db('push_devices?endpoint=eq.' + encodeURIComponent(endpoint), 'DELETE', undefined, 'return=minimal'); }
          else n.failed++;
        } catch { n.failed++; }
      }));
    }
    await db(`push_sends?id=eq.${job.id}`, 'PATCH', n, 'return=minimal');
    report.push({ id: job.id, ...n, codes });
  }
  return report;
}

Deno.serve(async (req) => {
  try {
    if (req.method === 'GET') return new Response(JSON.stringify({ key: (await key()).public_key }), { headers: cors });
    if (req.method === 'POST') return new Response(JSON.stringify(await send()), { headers: cors });
    return new Response(null, { status: req.method === 'OPTIONS' ? 204 : 405, headers: cors });
  } catch (e) {
    console.error(e);
    return new Response('{"error":"failed"}', { status: 500, headers: cors });
  }
});
