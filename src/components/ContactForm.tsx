import { useState, type FormEvent } from 'react';

const API_URL = import.meta.env.VITE_CONTACT_API_URL as string | undefined;

const COMPANY_SIZES = ['1\u201325', '26\u2013100', '101\u2013200', '200+'];
const PRODUCTS = ['Palisade', 'Holdbound', 'Proofbound', 'Not sure'];
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

type Status = 'idle' | 'submitting' | 'success' | 'error';

export const ContactForm = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Honeypot: real users never fill this hidden field.
    if (fd.get('company_website')) {
      form.reset();
      setStatus('success');
      return;
    }

    const payload = {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      company: String(fd.get('company') || '').trim(),
      companySize: String(fd.get('companySize') || '').trim(),
      product: String(fd.get('product') || '').trim(),
      deadline: String(fd.get('deadline') || '').trim(),
      message: String(fd.get('message') || '').trim(),
      company_website: '',
    };

    if (!EMAIL_RE.test(payload.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!payload.message) {
      setError('Please include a message.');
      return;
    }
    if (!API_URL) {
      setError('The form is not configured. Please email us at info@implicitsecurity.com.');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        form.reset();
        setStatus('success');
      } else {
        setStatus('error');
        setError(
          (Array.isArray(data.errors) && data.errors.join(' ')) ||
            data.error ||
            'Something went wrong. Please try again, or email us directly.',
        );
      }
    } catch {
      setStatus('error');
      setError('We could not reach the server. Please email us at info@implicitsecurity.com.');
    }
  };

  if (status === 'success') {
    return (
      <div className="form-success" role="status">
        <p><strong>Thank you &mdash; your message is on its way.</strong></p>
        <p>
          We received your inquiry and will get back to you. If it is urgent, email us directly at{' '}
          <a href="mailto:info@implicitsecurity.com">info@implicitsecurity.com</a>.
        </p>
      </div>
    );
  }

  const submitting = status === 'submitting';

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" maxLength={200} />
      </div>

      <div className="field">
        <label htmlFor="cf-email">Email <span className="req" aria-hidden="true">*</span></label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" maxLength={254} />
      </div>

      <div className="field">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" type="text" autoComplete="organization" maxLength={200} />
      </div>

      <div className="row row-2">
        <div className="field">
          <label htmlFor="cf-size">Company size</label>
          <select id="cf-size" name="companySize" defaultValue="">
            <option value="" disabled>Select&hellip;</option>
            {COMPANY_SIZES.map((s) => (
              <option key={s} value={s}>{s} employees</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="cf-product">Product of interest</label>
          <select id="cf-product" name="product" defaultValue="">
            <option value="" disabled>Select&hellip;</option>
            {PRODUCTS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="cf-deadline">Deadline or key date</label>
        <input
          id="cf-deadline"
          name="deadline"
          type="text"
          maxLength={120}
          placeholder="e.g. renewal 1 Mar 2027, or a pilot window"
        />
      </div>

      <div className="field">
        <label htmlFor="cf-message">Message <span className="req" aria-hidden="true">*</span></label>
        <textarea id="cf-message" name="message" required maxLength={5000} rows={5} />
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Sending\u2026' : 'Send message'}
      </button>
    </form>
  );
};
