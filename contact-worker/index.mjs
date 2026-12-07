const maxBytes = 16_384;
const fields = { name: 100, email: 254, subject: 140, message: 3000 };

async function readPayload(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Empty request');
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let text = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode());
      size += value.byteLength;
      if (size > maxBytes) throw new Error('Request too large');
      text += decoder.decode(value, { stream: true });
    }
  } catch (error) {
    await reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
}

async function rateKey(ip, secret) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const digest = await crypto.subtle.sign('HMAC', key, encoder.encode(ip));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const allowed = origin && origin === env.SITE_ORIGIN;
    const headers = {
      'Cache-Control': 'no-store',
      'Vary': 'Origin',
      ...(allowed ? { 'Access-Control-Allow-Origin': origin } : {}),
    };
    const respond = (status, ok = false) => Response.json({ ok }, { status, headers });

    if (new URL(request.url).pathname !== '/contact') return respond(404);
    if (!allowed) return respond(403);
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: {
        ...headers,
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Content-Type',
      } });
    }
    if (request.method !== 'POST') return respond(405);
    if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') return respond(415);
    if (Number(request.headers.get('Content-Length')) > maxBytes) return respond(413);
    if (!env.TURNSTILE_SECRET || !env.RESEND_API_KEY || !env.RECIPIENT_ADDRESS || !env.SENDER_ADDRESS || !env.CONTACT_LIMIT) {
      return respond(503);
    }

    try {
      const ip = request.headers.get('CF-Connecting-IP');
      if (!ip) return respond(403);
      const { success: permitted } = await env.CONTACT_LIMIT.limit({ key: await rateKey(ip, env.TURNSTILE_SECRET) });
      if (!permitted) return respond(429);
      let data;
      try { data = await readPayload(request); } catch { return respond(400); }
      if (!data || typeof data !== 'object' || data.consent !== 'on' || data.website !== '') return respond(400);
      for (const [field, limit] of Object.entries(fields)) {
        const value = data[field];
        if (typeof value !== 'string' || value.length > limit || !value.trim()) return respond(400);
        data[field] = value.trim();
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.message.length < 10 ||
          /[\r\n]/.test(data.subject) || typeof data.token !== 'string' || !data.token || data.token.length > 2048) return respond(400);

      const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: data.token }),
        signal: AbortSignal.timeout(6000),
      });
      if (!verification.ok) return respond(502);
      const result = await verification.json();
      if (!result.success || result.action !== 'contact' || result.hostname !== new URL(env.SITE_ORIGIN).hostname) return respond(403);
      const delivered = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.SENDER_ADDRESS,
          to: [env.RECIPIENT_ADDRESS],
          reply_to: data.email,
          subject: '[Portfolio] ' + data.subject,
          text: 'Name: ' + data.name + '\n' + 'Reply email: ' + data.email + '\n\n' + data.message,
        }),
        signal: AbortSignal.timeout(7500),
      });
      return delivered.ok ? respond(200, true) : respond(502);
    } catch {
      return respond(502);
    }
  },
};
