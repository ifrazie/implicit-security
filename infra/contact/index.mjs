import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';

const ses = new SESv2Client({});

const SENDER = process.env.SENDER_ADDRESS;
const RECIPIENT = process.env.RECIPIENT_ADDRESS;
const SEND_CONFIRMATION = process.env.SEND_CONFIRMATION === 'true';

const FROM = `Implicit Security <${SENDER}>`;
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify(body),
});

const esc = (s = '') =>
  String(s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));

const row = (label, value) =>
  `<tr><td style="padding:4px 16px 4px 0;color:#647686;vertical-align:top">${esc(label)}</td>` +
  `<td style="padding:4px 0;color:#12202e">${esc(value) || '&mdash;'}</td></tr>`;

export const handler = async (event) => {
  let data;
  try {
    data = JSON.parse(event.body || '{}');
  } catch {
    return json(400, { ok: false, error: 'Invalid request body.' });
  }

  // Honeypot: real users never fill this hidden field. Accept silently so bots get no signal.
  if (data.company_website) return json(200, { ok: true });

  const name = (data.name || '').trim();
  const email = (data.email || '').trim();
  const company = (data.company || '').trim();
  const companySize = (data.companySize || '').trim();
  const product = (data.product || '').trim();
  const deadline = (data.deadline || '').trim();
  const message = (data.message || '').trim();

  const errors = [];
  if (!EMAIL_RE.test(email)) errors.push('A valid email address is required.');
  if (!message) errors.push('A message is required.');
  if (name.length > 200 || company.length > 200 || email.length > 254 || message.length > 5000) {
    errors.push('One or more fields are too long.');
  }
  if (errors.length) return json(400, { ok: false, errors });

  const subject =
    `Website inquiry${product ? ` \u2014 ${product}` : ''}${company ? ` (${company})` : ''}`;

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

  // Confirmation to the visitor. Requires SES production access; until then it fails
  // harmlessly in the sandbox without blocking the inquiry that already went through.
  if (SEND_CONFIRMATION) {
    const cName = name ? `${name.split(/\s+/)[0]}, ` : '';
    const confText =
      `Hi ${cName}thanks for reaching out to Implicit Security.\n\n` +
      `We received your message and will get back to you. For reference, here is what you sent:\n\n` +
      `${message}\n\n` +
      `If anything changes in the meantime, just reply to this email.\n\n` +
      `\u2014 Implicit Security`;
    const confHtml =
      `<div style="font-family:-apple-system,Segoe UI,sans-serif;color:#12202e;line-height:1.6;font-size:15px">` +
      `<p>Hi ${esc(cName)}thanks for reaching out to Implicit Security.</p>` +
      `<p>We received your message and will get back to you. For reference, here is what you sent:</p>` +
      `<blockquote style="margin:0;padding:12px 16px;border-left:3px solid #0c6b58;background:#e6f2ee;white-space:pre-wrap">${esc(message)}</blockquote>` +
      `<p>If anything changes in the meantime, just reply to this email.</p>` +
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
