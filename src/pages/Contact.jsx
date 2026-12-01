import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Send, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL } from '../data.js';
import '../styles/contact.css';

const SERVICE_OPTIONS = [
  'Websites',
  'Mobile Applications',
  'Web Applications',
  'Custom Software',
  'Digital Marketing & SEO',
  'Business Solutions',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: '',
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      service: '',
      details: '',
    });
  }

  return (
    <div className="aiscor-contact-page">
      {/* =====================================
          HERO HEADER ("Let's talk")
      ===================================== */}
      <section className="ct-hero">
        <div className="ct-container ct-hero-inner">
          <div className="ct-breadcrumb-wrap">
            <nav className="ct-breadcrumb" aria-label="Breadcrumb">
              <Link to="/" className="ct-breadcrumb__link">
                Home
              </Link>
              <span className="ct-breadcrumb__sep" aria-hidden="true">
                »
              </span>
              <strong className="ct-breadcrumb__current">Contact</strong>
            </nav>
          </div>

          
          <h1>
            Let&apos;s <span>talk</span>
          </h1>
          <p>
            Tell us what you need to build or improve and we&apos;ll get back to
            you as soon as we can.
          </p>
        </div>
      </section>

      {/* =====================================
          MAIN SPLIT SECTION (INFO + QUOTE FORM)
      ===================================== */}
      <section className="ct-main">
        <div className="ct-container ct-grid">
          {/* LEFT COLUMN: CONTACT CARDS + VISUAL */}
          <aside className="ct-info-col" aria-label="Direct contact information">
            <div className="ct-contact-cards">
              <a href={PHONE_HREF} className="ct-info-card">
                <span className="ct-info-icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <span className="ct-info-text">
                  <small>Call Us</small>
                  <strong>{PHONE_DISPLAY}</strong>
                </span>
              </a>

              <a href={`mailto:${EMAIL}`} className="ct-info-card">
                <span className="ct-info-icon" aria-hidden="true">
                  <Mail size={20} />
                </span>
                <span className="ct-info-text">
                  <small>Email</small>
                  <strong>{EMAIL}</strong>
                </span>
              </a>
            </div>

            <div className="ct-visual-box">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85"
                alt="AISCOR team collaborating on software and digital solutions"
                loading="lazy"
              />
              <div className="ct-visual-badge">
                <span>LET&apos;S TALK</span>
              </div>
            </div>

            <div className="ct-trust-strip">
              <div className="ct-trust-item">
                <Clock size={16} />
                <span>Prompt response on business inquiries</span>
              </div>
              <div className="ct-trust-item">
                <ShieldCheck size={16} />
                <span>Tailored scopes with clear next steps</span>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: GET A QUOTE FORM */}
          <div className="ct-form-card">
            <div className="ct-form-head">
              <h2>
                Get a <span>Quote</span>
              </h2>
              <p>
                Fill in your project requirements below and our team will reach out
                with a tailored recommendation.
              </p>
            </div>

            {submitted && (
              <div className="ct-alert-success" role="status">
                <CheckCircle2 size={18} />
                <span>
                  Thank you! Your request has been submitted. Our team will get
                  back to you shortly.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="ct-form">
              <div className="ct-row-2">
                <label className="ct-field">
                  <span>
                    Full name <em>*</em>
                  </span>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                </label>

                <label className="ct-field">
                  <span>
                    Email <em>*</em>
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <div className="ct-row-2">
                <label className="ct-field">
                  <span>Phone</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+65 8953 1551"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </label>

                <label className="ct-field">
                  <span>
                    Service needed <em>*</em>
                  </span>
                  <select
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="">Select a service</option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="ct-field">
                <span>
                  Project details <em>*</em>
                </span>
                <textarea
                  name="details"
                  rows="5"
                  required
                  placeholder="Tell us about your goals, timeline, features, or questions..."
                  value={formData.details}
                  onChange={handleChange}
                />
              </label>

              <button type="submit" className="ct-submit-btn">
                Send Request
                <Send size={17} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}