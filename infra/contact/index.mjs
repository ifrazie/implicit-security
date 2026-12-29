import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';

const ses = new SESv2Client({});

const SENDER = process.env.SENDER_ADDRESS;
const RECIPIENT = process.env.RECIPIENT_ADDRESS;
const SEND_CONFIRMATION = process.env.SEND_CONFIRMATION === 'true';

const FROM = `Implicit Security <${SENDER}>`;
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// App-level request cap, well under API Gateway's 10 MB limit.
const MAX_BODY_BYTES = 16 * 1024;
const LIMITS = { name: 200, email: 254, company: 200, companySize: 40, product: 40, deadline: 120, message: 5000 };
const COMPANY_SIZES = ['1\u201325', '26\u2013100', '101\u2013200', '200+'];
const PRODUCTS = ['Palisade', 'Holdbound', 'Proofbound', 'Not sure'];

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify(body),
});

const esc = (s = '') =>
  String(s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));

// Normalize newlines and strip control characters. Single-line fields drop all
// control chars (including newlines, so nothing can be smuggled into a header or
// the subject line); the message keeps tabs and newlines.
const clean = (value, keepNewlines = false) => {
  const re = keepNewlines ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(re, '')
    .trim();
};

const row = (label, value) =>
  `<tr><td style="padding:4px 16px 4px 0;color:#647686;vertical-align:top">${esc(label)}</td>` +
  `<td style="padding:4px 0;color:#12202e">${esc(value) || '&mdash;'}</td></tr>`;

export const handler = async (event) => {
  const raw = event.body || '';
  const bodyBytes = event.isBase64Encoded ? Buffer.byteLength(raw, 'base64') : Buffer.byteLength(raw, 'utf8');
  if (bodyBytes > MAX_BODY_BYTES) {
    return json(413, { ok: false, error: 'Your message is too large. Please shorten it.' });
  }

  let data;
  try {
    data = JSON.parse(raw || '{}');
  } catch {
    return json(400, { ok: false, error: 'Invalid request body.' });
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return json(400, { ok: false, error: 'Invalid request body.' });
  }

  // Honeypot: real users never fill this hidden field. Accept silently so bots get no signal.
  if (data.company_website) return json(200, { ok: true });

  const name = clean(data.name);
  const email = clean(data.email);
  const company = clean(data.company);
  const companySize = clean(data.companySize);
  const product = clean(data.product);
  const deadline = clean(data.deadline);
  const message = clean(data.message, true);

  const errors = [];
  if (!EMAIL_RE.test(email)) errors.push('A valid email address is required.');
  if (!message) errors.push('A message is required.');
  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    company.length > LIMITS.company ||
    deadline.length > LIMITS.deadline ||
    message.length > LIMITS.message
  ) {
    errors.push('One or more fields are too long.');
  }
  if (companySize && !COMPANY_SIZES.includes(companySize)) errors.push('Invalid company size.');
  if (product && !PRODUCTS.includes(product)) errors.push('Invalid product selection.');
  if (errors.length) return json(400, { ok: false, errors });

  const subject = `Website inquiry${product ? ` \u2014 ${product}` : ''}${company ? ` (${company})` : ''}`;

  const text = [
    `Name: ${name || '-'}`,
    `Email: ${email}`,
    `Company: ${company || '-'}`,
    `Company size: ${companySize || '-'}`,
    `Product: ${product || '-'}`,
    `Deadline / key date: ${deadline || '-'}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const html =
    `<div style="font-family:-apple-system,Segoe UI,sans-serif;color:#12202e;line-height:1.6">` +
    `<h2 style="color:#0c6b58;margin:0 0 16px">New website inquiry</h2>` +
    `<table style="border-collapse:collapse;font-size:15px">` +
    row('Name', name) +
    row('Email', email) +
    row('Company', company) +
    row('Company size', companySize) +
    row('Product', product) +
    row('Deadline / key date', deadline) +
    `</table>` +
    `<p style="margin:16px 0 4px;color:#647686">Message</p>` +
    `<p style="white-space:pre-wrap;margin:0;font-size:15px">${esc(message)}</p>` +
    `</div>`;

  try {
    await ses.send(
      new SendEmailCommand({
        FromEmailAddress: FROM,
        Destination: { ToAddresses: [RECIPIENT] },
        ReplyToAddresses: [email],
        Content: { Simple: { Subject: { Data: subject }, Body: { Text: { Data: text }, Html: { Data: html } } } },
      }),
    );
  } catch (err) {
    console.error('Failed to send inquiry email:', err);
    return json(502, { ok: false, error: 'We could not send your message right now. Please email us directly.' });
  }

  // Fixed acknowledgement to the visitor. It deliberately echoes none of the
  // submitted content, name, or links, so the endpoint can never be used to
  // deliver attacker-chosen content from our domain. Requires SES production
  // access; until then it fails harmlessly without blocking the inquiry.
  if (SEND_CONFIRMATION) {
    const confText =
      'Thanks for reaching out to Implicit Security.\n\n' +
      'We received your message and will get back to you shortly. ' +
      'If anything changes in the meantime, just reply to this email.\n\n' +
      '\u2014 Implicit Security';
    const confHtml =
      `<div style="font-family:-apple-system,Segoe UI,sans-serif;color:#12202e;line-height:1.6;font-size:15px">` +
      `<p>Thanks for reaching out to Implicit Security.</p>` +
      `<p>We received your message and will get back to you shortly. If anything changes in the meantime, just reply to this email.</p>` +
      `<p style="color:#647686">&mdash; Implicit Security</p>` +
      `</div>`;
    try {
      await ses.send(
        new SendEmailCommand({
          FromEmailAddress: FROM,
          Destination: { ToAddresses: [email] },
          Content: {
            Simple: {
              Subject: { Data: 'We received your message \u2014 Implicit Security' },
              Body: { Text: { Data: confText }, Html: { Data: confHtml } },
            },
          },
        }),
      );
    } catch (err) {
      console.error('Confirmation email not sent (expected while SES is in sandbox):', err?.name || err);
    }
  }

  return json(200, { ok: true });
};
