import { useState } from 'react';
import {
  Sparkles,
  ListChecks,
  CalendarCheck,
  Images,
  MessageSquareHeart,
  Share2,
  Sliders,
  Gift,
  Star,
  CheckCircle2,
  ArrowRight,
  Send,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useQuote } from '../../context/QuoteContext.jsx';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL } from '../../data.js';
import TechnologySection from '../../components/TechnologySection.jsx';
import Testimonials from '../../components/Testimonials.jsx';
import '../../styles/beauty-services.css';

const BUILD_ITEMS = [
  {
    num: '01',
    icon: Sparkles,
    title: 'Beauty Website',
    highlight: 'Design',
    desc: 'Custom websites built for salons, spas, and studios.',
  },
  {
    num: '02',
    icon: ListChecks,
    title: 'Service Menu & Pricing',
    highlight: 'Pages',
    desc: 'Clear service menus, pricing, and treatment info.',
  },
  {
    num: '03',
    icon: CalendarCheck,
    title: 'Online Booking',
    highlight: 'System',
    desc: 'Let clients book appointments easily online.',
  },
  {
    num: '04',
    icon: Images,
    title: 'Gallery &',
    highlight: 'Portfolio',
    desc: 'Showcase your work, treatments, and results.',
  },
  {
    num: '05',
    icon: MessageSquareHeart,
    title: 'Client Reviews &',
    highlight: 'Social Proof',
    desc: 'Highlight testimonials and build confidence.',
  },
  {
    num: '06',
    icon: Share2,
    title: 'Social Media &',
    highlight: 'Booking',
    desc: 'Connect Instagram, social links, and booking.',
  },
  {
    num: '07',
    icon: Sliders,
    title: 'Custom Beauty',
    highlight: 'Websites',
    desc: 'Tailored websites designed around your studio.',
  },
  {
    num: '08',
    icon: Gift,
    title: 'Packages &',
    highlight: 'Promotions',
    desc: 'Feature special offers, packages, or gift vouchers.',
  },
];

const WHY_REASONS = [
  'Built for Beauty Brands',
  'Fast Loading Performance',
  'Mobile-First Design',
  'Secure Payments',
  'Easy Online Booking',
  'Marketing-Ready Pages',
  'Elegant & Modern Look',
  'Ongoing Support',
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    desc: 'We learn about your salon or studio, services, clientele, and goals.',
  },
  {
    step: '02',
    title: 'Planning',
    desc: 'We map out service menus, booking flow, key pages, and client touchpoints.',
  },
  {
    step: '03',
    title: 'Design',
    desc: 'We craft an inviting visual layout aligned with your studio identity.',
  },
  {
    step: '04',
    title: 'Development',
    desc: 'We build a fast, responsive website with smooth booking and inquiry flow.',
  },
  {
    step: '05',
    title: 'Testing',
    desc: 'We check mobile experience, booking steps, speed, and browser compatibility.',
  },
  {
    step: '06',
    title: 'Launch & Support',
    desc: 'We help launch your site smoothly and stay available for updates and growth.',
  },
];

const INCLUDED_FEATURES = [
  'Custom Website Design',
  'Mobile-Responsive Layout',
  'Service Menu & Pricing',
  'Online Booking',
  'Gallery & Portfolio',
  'Client Reviews',
  'SEO Foundation',
  'Social & WhatsApp Integration',
  'Instagram Integration',
];

const STUDIO_BENEFITS = [
  'Show Your Services Clearly',
  'Get More Appointments',
  'Look More Credible',
  'Make Booking Easier on Mobile',
  'Increase Repeat Visits',
  'Save Your Staff Time',
];

const TICKER_ITEMS = [
  'Custom Software',
  'Website Development',
  'Mobile App Development',
  'Web Application Development',
  'Digital Marketing',
  'CRM Integration',
  'Business Automation',
  'API Integration',
  'IT Support',
];

export default function BeautyServices() {
  const { openQuote } = useQuote();
  const [formState, setFormState] = useState({
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ email: '', phone: '', message: '' });
  }

  return (
    <div className="beauty-services-page">
      {/* =====================================
          HERO BANNER + LEAD FORM
      ===================================== */}
      <section className="bs-hero">
        <div className="bs-container bs-hero-grid">
          <div className="bs-hero-copy">
            <nav className="bs-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <strong>Beauty Services</strong>
            </nav>

            <span className="bs-kicker">BOOST YOUR ONLINE PRESENCE</span>

            <h1>
              <span>Website Design</span> for Salons, Spas
              <br />
              and Beauty Studios
            </h1>

            <p>
              From service menus and galleries to booking and contact, we build
              websites designed around how clients discover, book, and visit you.
            </p>

            <div className="bs-hero-highlights">
              <span className="bs-pill-tag">
                <Sparkles size={15} />
                Service Menus &amp; Online Booking
              </span>
              <span className="bs-pill-tag">Mobile-Friendly Client Flow</span>
            </div>
          </div>

          <div className="bs-hero-form-card">
            <h2>Book a Free Consultation</h2>
            <p className="bs-form-sub">
              Tell us about your salon or beauty studio and what you need.
            </p>

            {submitted && (
              <div className="bs-form-alert" role="status">
                Thanks! We have received your inquiry and will get back to you
                shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="bs-form">
              <label className="bs-field">
                <span>Email *</span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@yourstudio.com"
                  value={formState.email}
                  onChange={handleChange}
                />
              </label>

              <label className="bs-field">
                <span>Phone number *</span>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+65 8953 1551"
                  value={formState.phone}
                  onChange={handleChange}
                />
              </label>

              <label className="bs-field">
                <span>What are you looking for? *</span>
                <textarea
                  name="message"
                  rows="3"
                  required
                  placeholder="Tell us about your treatments, booking needs, or website goals..."
                  value={formState.message}
                  onChange={handleChange}
                />
              </label>

              <button type="submit" className="bs-submit-btn">
                Send Inquiry
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* =====================================
          TECHNOLOGY SECTION
      ===================================== */}
      <TechnologySection />

      {/* =====================================
          WHAT CAN WE BUILD FOR YOU?
      ===================================== */}
      <section className="bs-build bs-section">
        <div className="bs-container">
          <div className="bs-section-head">
            <span className="bs-eyebrow-pill">STUDIO CAPABILITIES</span>
            <h2 className="bs-heading">
              What Can <span>We Build for You?</span>
            </h2>
          </div>

          <div className="bs-build-grid">
            {BUILD_ITEMS.map(({ num, icon: Icon, title, highlight, desc }) => (
              <article className="bs-build-card" key={num}>
                <div className="bs-build-top">
                  <span className="bs-build-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="bs-build-num">{num}</span>
                </div>

                <h3>
                  {title} <span>{highlight}</span>
                </h3>

                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          WHY CHOOSE AISCOR
      ===================================== */}
      <section className="bs-why bs-section">
        <div className="bs-container bs-why-grid">
          <div className="bs-why-content">
            <span className="bs-eyebrow-pill">THE AISCOR DIFFERENCE</span>
            <h2 className="bs-heading bs-heading-left">
              Why Choose <span>AISCOR</span>
            </h2>

            <p className="bs-why-lead">
              We build websites for beauty brands that look polished, showcase
              your work clearly, and make booking effortless on any device. Every
              detail is designed to attract new clients and keep regulars coming
              back.
            </p>

            <div className="bs-why-list">
              {WHY_REASONS.map((reason) => (
                <div className="bs-why-item" key={reason}>
                  <span className="bs-why-icon">
                    <Star size={14} fill="currentColor" />
                  </span>
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bs-why-visual">
            <div className="bs-why-frame">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85"
                alt="Beauty studio setup with mobile booking preview"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          PROCESS OF BEAUTY WEBSITE DESIGN
      ===================================== */}
      <section className="bs-process bs-section">
        <div className="bs-container bs-process-grid">
          <div className="bs-process-intro">
            <span className="bs-eyebrow-pill">STEP-BY-STEP</span>
            <h2 className="bs-heading bs-heading-left">
              Process of
              <br />
              <span>Beauty</span>
              <br />
              <span>Website Design</span>
            </h2>
            <p>
              A calm, organized workflow from discovery and service layout
              planning to launch and ongoing support.
            </p>
          </div>

          <div className="bs-process-steps">
            {PROCESS_STEPS.map(({ step, title, desc }) => (
              <article className="bs-step-card" key={step}>
                <div className="bs-step-badge">{step}</div>
                <div className="bs-step-body">
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
                <span className="bs-step-ghost">{step}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          BLUE CTA BANNER
      ===================================== */}
      <section className="bs-cta-banner">
        <div className="bs-container bs-cta-inner">
          <div>
            <span className="bs-cta-eyebrow">LOOKING FOR A HELPING HAND?</span>
            <h2>
              A Website That <span>Fits</span>
              <br />
              Your Studio?
            </h2>
            <p>
              Your input at every stage, regular check-ins and no surprises at
              launch.
            </p>
          </div>

          <button
            type="button"
            className="bs-btn-orange"
            onClick={openQuote}
          >
            Request a Quote
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* =====================================
          SERVICE TICKER
      ===================================== */}
      <div className="bs-ticker" aria-hidden="true">
        <div className="bs-ticker-track">
          {[0, 1].map((dup) => (
            <div className="bs-ticker-group" key={dup}>
              {TICKER_ITEMS.map((item) => (
                <span className="bs-ticker-item" key={`${dup}-${item}`}>
                  {item}
                  <i className="bs-ticker-sep">✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* =====================================
          INCLUDED & BENEFITS
      ===================================== */}
      <section className="bs-fb bs-section">
        <div className="bs-container bs-fb-grid">
          <div className="bs-fb-box bs-fb-light">
            <h2>
              What&apos;s Included With Your <span>Beauty</span>
              <br />
              <span>Services</span>
            </h2>

            <div className="bs-fb-chips">
              {INCLUDED_FEATURES.map((feat) => (
                <div className="bs-chip" key={feat}>
                  <CheckCircle2 size={16} />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bs-fb-box bs-fb-navy">
            <h2>
              Benefits of <span>Beauty Services</span>
            </h2>

            <ul className="bs-benefit-list">
              {STUDIO_BENEFITS.map((benefit) => (
                <li key={benefit}>
                  <CheckCircle2 size={18} />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =====================================
          TESTIMONIALS
      ===================================== */}
      <section className="bs-testimonials">
        <Testimonials />
      </section>

      {/* =====================================
          READY TO GROW
      ===================================== */}
      <section className="bs-grow bs-section">
        <div className="bs-container bs-grow-grid">
          <div className="bs-grow-copy">
            <span className="bs-eyebrow-pill">GET IN TOUCH</span>
            <h2>
              Ready to
              <br />
              <span>Grow?</span>
            </h2>
            <p>
              Tell us what you need to build or improve and we&apos;ll get back
              to you as soon as we can. Let us help your business grow.
            </p>
          </div>

          <div className="bs-grow-card">
            <div className="bs-grow-row">
              <small>Call Us</small>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </div>

            <div className="bs-grow-row">
              <small>Email</small>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>

            <button
              type="button"
              className="bs-btn-orange"
              onClick={openQuote}
            >
              Get a Quote
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}