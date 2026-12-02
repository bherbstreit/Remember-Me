const reasons = new Set([
  'Sign up for early access', 'Become a partner', 'Careers',
  'Participate in research', 'Phoenix storytelling services', 'Investment inquiries',
  'Development collaboration', 'General inquiry', 'Other',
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

const inbox = 'hello@reminising.com';

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function receipt(inquiry, details, id) {
  const intro = 'We received your message and will get back to you as soon as we can.';
  const copy = escapeHtml(inquiry.message).replace(/\r?\n/g, '<br>');
  return {
    to: [inquiry.email],
    reply_to: inbox,
    subject: 'We received your message | Reminising',
    text: `Thank you for contacting Reminising. ${intro}\n\nYour submission\n${details}\n\nReference: ${id}\n\nReminising LLC`,
    html: `<!doctype html><html lang="en"><body style="margin:0;background:#fff9f0;color:#0c1a39;font:16px/1.6 Arial,sans-serif">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#fff9f0">
<tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff">
<tr><td style="background:#0c1a39;padding:24px;color:#fff9f0">
<img src="https://reminising.com/media/logo-email-white.png" width="210" alt="Reminising. Our lives. Our legacy." style="display:block;max-width:100%;height:auto;color:#fff9f0">
</td></tr>
<tr><td style="padding:24px">
<h1 style="margin:0 0 12px;font:28px/1.2 Georgia,serif;color:#0c1a39">Thank you for reaching out</h1>
<p style="margin:0 0 22px">${intro}</p>
<h2 style="margin:0 0 10px;font:22px/1.3 Georgia,serif;color:#494928">A copy of your submission</h2>
<div style="background:#fff9f0;padding:16px;overflow-wrap:anywhere">
<p style="margin:0"><strong>Name:</strong> ${escapeHtml(inquiry.name)}<br>
<strong>Email:</strong> ${escapeHtml(inquiry.email)}<br>
<strong>Reason:</strong> ${escapeHtml(inquiry.reason)}</p>
<p style="margin:12px 0 0"><strong>Message:</strong><br>${copy}</p>
</div>
<p style="margin:20px 0 0;color:#494928;font-size:14px">Reference: ${id}<br>Reminising LLC</p>
</td></tr></table></td></tr></table></body></html>`,
  };
}

async function notify(env, id, kind, email) {
  const body = JSON.stringify({ from: env.CONTACT_FROM, ...email });
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.CONTACT_RESEND_KEY}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': `contact-${kind}-${id}`,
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
  console.error(JSON.stringify({ event: 'contact_email_failed', id, kind }));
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
    const details = `Name: ${inquiry.name}\nEmail: ${inquiry.email}\nReason: ${inquiry.reason}\n\n${inquiry.message}`;
    ctx.waitUntil(Promise.all([
      notify(env, id, 'inbox', {
        to: [inbox],
        reply_to: inquiry.email,
        subject: `Reminising inquiry: ${inquiry.reason}`,
        text: `${details}\n\nReference: ${id}`,
      }),
      notify(env, id, 'receipt', receipt(inquiry, details, id)),
    ]));
    return reply(201, true);
  },
};
