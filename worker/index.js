const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const escapeHtml = str =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname !== '/api/contact') {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== 'POST') {
      return json({ ok: false, error: 'Metode tidak diizinkan.' }, 405);
    }

    let formData;
    try {
      formData = await request.formData();
    } catch {
      return json({ ok: false, error: 'Format data formulir tidak valid.' }, 400);
    }

    // Honeypot check: return success silently without sending email
    const website = String(formData.get('website') ?? '').trim();
    if (website) {
      return json({ ok: true });
    }

    const name = String(formData.get('name') ?? '')
      .replace(/[\r\n]+/g, ' ')
      .trim();
    const rawSubject = String(formData.get('subject') ?? '')
      .replace(/[\r\n]+/g, ' ')
      .trim()
      .slice(0, 200);
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const turnstileToken = String(formData.get('cf-turnstile-response') ?? '').trim();

    if (!name) {
      return json({ ok: false, error: 'Nama wajib diisi.' }, 400);
    }
    if (name.length > 100) {
      return json({ ok: false, error: 'Nama maksimal 100 karakter.' }, 400);
    }
    if (!email || email.length > 200 || !EMAIL_RE.test(email)) {
      return json({ ok: false, error: 'Format email tidak valid (maksimal 200 karakter).' }, 400);
    }
    if (message.length < 5 || message.length > 3000) {
      return json({ ok: false, error: 'Pesan harus berisi 5 hingga 3000 karakter.' }, 400);
    }

    if (!turnstileToken || !env.TURNSTILE_SECRET) {
      return json({ ok: false, error: 'Verifikasi keamanan Turnstile gagal.' }, 403);
    }

    const body = new URLSearchParams({
      secret: env.TURNSTILE_SECRET,
      response: turnstileToken,
    });
    const remoteip = request.headers.get('CF-Connecting-IP');
    if (remoteip) {
      body.set('remoteip', remoteip);
    }

    let verifyOk = false;
    try {
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (verifyRes.ok) {
        const verifyData = await verifyRes.json();
        verifyOk = verifyData?.success === true;
      }
    } catch {
      verifyOk = false;
    }

    if (!verifyOk) {
      return json({ ok: false, error: 'Verifikasi Turnstile gagal. Silakan coba lagi.' }, 403);
    }

    if (!env.RESEND_API_KEY || !env.FROM_EMAIL || !env.TO_EMAIL) {
      return json({ ok: false, error: 'Konfigurasi layanan email belum tersedia.' }, 502);
    }

    const emailSubject = rawSubject || `Pesan baru dari ${name}`;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(emailSubject);
    const safeMessageHtml = escapeHtml(message).replace(/\r?\n/g, '<br>');

    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.FROM_EMAIL,
          to: [env.TO_EMAIL],
          reply_to: email,
          subject: emailSubject,
          headers: {
            'X-Entity-Ref-ID': crypto.randomUUID(),
          },
          text: `Subject: ${emailSubject}\nNama: ${name}\nEmail: ${email}\n\n${message}`,
          html: `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;line-height:1.6;color:#18181b;max-width:600px">
  <p style="margin:0 0 12px;font-size:13px;color:#52525b"><strong>Subject:</strong> ${safeSubject}<br><strong>Nama:</strong> ${safeName}<br><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
  <hr style="border:0;border-top:1px solid #e4e4e7;margin:12px 0">
  <p style="margin:0;white-space:normal">${safeMessageHtml}</p>
</div>`,
        }),
      });

      if (!resendRes.ok) {
        return json({ ok: false, error: 'Gagal mengirim pesan. Silakan coba beberapa saat lagi.' }, 502);
      }
    } catch {
      return json({ ok: false, error: 'Gagal menghubungi layanan email. Silakan coba lagi.' }, 502);
    }

    return json({ ok: true });
  },
};
