const reasons = new Set([
  'Sign up for early access', 'Become a partner', 'Careers',
  'Participate in research', 'Phoenix storytelling services', 'General inquiry', 'Other',
]);
const requiredBindings = ['CONTACT_SHEET_URL', 'CONTACT_SHEET_SECRET', 'CONTACT_RESEND_KEY', 'CONTACT_FROM'];

function reply(status, received = false) {
  return Response.json({ received }, { status, headers: { 'Cache-Control': 'no-store' } });
}

async function readInquiry(request) {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let json = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 24_000) {
      await reader.cancel();
      return null;
    }
    json += decoder.decode(value, { stream: true });
  }
  const data = JSON.parse(json + decoder.decode());
  if (!data || ['name', 'email', 'reason', 'message', 'website'].some(key => typeof data[key] !== 'string')) return null;
  const name = data.name.trim();
  const email = data.email.trim();
  const message = data.message.trim();
  if (!name || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      || !reasons.has(data.reason) || !message || message.length > 3000 || data.website) return null;
  return { name, email, reason: data.reason, message };
}

function base64Url(bytes) {
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

async function saveInquiry(env, reference, inquiry) {
  const endpoint = new URL(env.CONTACT_SHEET_URL);
  if (endpoint.origin !== 'https://script.google.com' ||
      !/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint.pathname)) {
    throw new Error('Invalid Apps Script deployment URL');
  }
  const body = JSON.stringify({ time: Date.now(), reference, ...inquiry });
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(env.CONTACT_SHEET_SECRET),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = base64Url(new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(body))));
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ body, signature }),
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok || !(await response.json()).saved) throw new Error('Sheet write failed');
}

async function notify(env, id, inquiry) {
  const body = JSON.stringify({
    from: env.CONTACT_FROM,
    to: ['hello@reminising.com'],
    reply_to: inquiry.email,
    subject: `Reminising inquiry: ${inquiry.reason}`,
    text: `Name: ${inquiry.name}\nEmail: ${inquiry.email}\nReason: ${inquiry.reason}\n\n${inquiry.message || '(No message)'}\n\nReference: ${id}`,
  });
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.CONTACT_RESEND_KEY}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': `contact-${id}`,
        },
        body,
        signal: AbortSignal.timeout(8000),
      });
      if (response.ok) return;
      if (response.status < 500 && response.status !== 429) break;
    } catch {
      // Retry a transient network failure with the same email idempotency key.
    }
    if (attempt === 0) await new Promise(resolve => setTimeout(resolve, 1000));
  }
  console.error(JSON.stringify({ event: 'contact_email_failed', id }));
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/contact') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return reply(405);
    if (request.headers.get('Origin') !== url.origin) return reply(403);
    if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') return reply(415);
    if (!requiredBindings.every(key => env[key])) return reply(503);

    let inquiry;
    try {
      inquiry = await readInquiry(request);
    } catch {
      return reply(400);
    }
    if (!inquiry) return reply(400);

    const id = crypto.randomUUID();
    try {
      await saveInquiry(env, id, inquiry);
    } catch {
      console.error(JSON.stringify({ event: 'contact_sheet_write_failed', id }));
      return reply(503);
    }
    ctx.waitUntil(notify(env, id, inquiry));
    return reply(201, true);
  },
};
