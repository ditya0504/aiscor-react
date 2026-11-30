import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EMAIL } from '../data.js';

const SERVICES = [
  'Mobile Application',
  'Web Application',
  'Custom Software',
  'Website',
  'Digital Marketing',
  'Other',
];

const empty = { name: '', email: '', phone: '', service: '', message: '' };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.phone.trim() && !/^[+\d][\d\s()-]{6,}$/.test(v.phone.trim()))
    e.phone = 'Please enter a valid phone number.';
  if (!v.service) e.service = 'Please choose a service.';
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).';
  return e;
}

export default function QuoteForm({ onDone }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => {
    setValues((s) => ({ ...s, [k]: e.target.value }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const subject = encodeURIComponent(`Quote request: ${values.service}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone || '-'}\nService: ${values.service}\n\n${values.message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={46} />
        <h3>Thank you, {values.name.split(' ')[0]}!</h3>
        <p>
          Your email app should have opened with your request ready to send to {EMAIL}. If it did not,
          write to us directly at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
        <button
          type="button"
          className="btn btn-orange"
          onClick={() => {
            setValues(empty);
            setSent(false);
            onDone?.();
          }}
        >
          Close
        </button>
      </div>
    );
  }

  const field = (id, label, node, err) => (
    <div className={`field ${err ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {node}
      {err && <span className="field-error">{err}</span>}
    </div>
  );

  return (
    <form className="quote-form" onSubmit={submit} noValidate>
      <div className="field-row">
        {field(
          'q-name',
          'Full name *',
          <input id="q-name" value={values.name} onChange={set('name')} autoComplete="name" />,
          errors.name
        )}
        {field(
          'q-email',
          'Email *',
          <input id="q-email" type="email" value={values.email} onChange={set('email')} autoComplete="email" />,
          errors.email
        )}
      </div>
      <div className="field-row">
        {field(
          'q-phone',
          'Phone',
          <input id="q-phone" type="tel" value={values.phone} onChange={set('phone')} autoComplete="tel" />,
          errors.phone
        )}
        {field(
          'q-service',
          'Service needed *',
          <select id="q-service" value={values.service} onChange={set('service')}>
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>,
          errors.service
        )}
      </div>
      {field(
        'q-message',
        'Project details *',
        <textarea id="q-message" rows={4} value={values.message} onChange={set('message')} />,
        errors.message
      )}
      <button type="submit" className="btn btn-orange btn-block">
        Send Request
      </button>
    </form>
  );
}
