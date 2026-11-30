import { useState } from 'react';
import {
  Building2,
  Home,
  Search,
  UserSquare2,
  MessageSquarePlus,
  Video,
  Megaphone,
  KeyRound,
  Star,
  CheckCircle2,
  ArrowRight,
  Send,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useQuote } from '../../context/QuoteContext.jsx';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL } from '../../data.js';
import TechnologySection from '../../components/TechnologySection.jsx';
import Testimonials from '../../components/Testimonials.jsx';
import '../../styles/real-estate.css';

const BUILD_ITEMS = [
  {
    num: '01',
    icon: Building2,
    title: 'Real Estate',
    highlight: 'Website Design',
    desc: 'Custom websites built for agents, brokerages, and agencies.',
  },
  {
    num: '02',
    icon: Home,
    title: 'Property Listing',
    highlight: 'Pages',
    desc: 'Clear property details, galleries, pricing, and inquiry flow.',
  },
  {
    num: '03',
    icon: Search,
    title: 'Search &',
    highlight: 'Filters',
    desc: 'Help buyers find properties by location, type, or budget.',
  },
  {
    num: '04',
    icon: UserSquare2,
    title: 'Agent Profile',
    highlight: 'Pages',
    desc: 'Showcase agents, listings, and direct contact options.',
  },
  {
    num: '05',
    icon: MessageSquarePlus,
    title: 'Lead Capture',
    highlight: 'Pages',
    desc: 'Forms and inquiries built to capture buyer and seller leads.',
  },
  {
    num: '06',
    icon: Video,
    title: 'Virtual Tours &',
    highlight: 'Media',
    desc: 'Rich galleries and media that showcase properties clearly.',
  },
  {
    num: '07',
    icon: Megaphone,
    title: 'Campaigns',
    highlight: '',
    desc: 'Landing pages built to attract buyers, sellers, or investors.',
  },
  {
    num: '08',
    icon: KeyRound,
    title: 'Buyer & Seller',
    highlight: 'Pages',
    desc: 'Dedicated sections for property owners and prospective buyers.',
  },
];

const WHY_REASONS = [
  'Brand-Focused Design',
  'Fast Page Loading',
  'Mobile-Responsive Layouts',
  'CRM & WhatsApp Ready',
  'SEO-Friendly Structure',
  'Built to Convert Leads',
  'Secure Applications',
  'Built for Property Listings',
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    desc: 'We learn about your agency, markets, property types, and goals.',
  },
  {
    step: '02',
    title: 'Planning',
    desc: 'We map out site architecture, listing flow, search filters, and lead touchpoints.',
  },
  {
    step: '03',
    title: 'Design',
    desc: 'We craft a clean, modern layout aligned with your brand and property showcase.',
  },
  {
    step: '04',
    title: 'Development',
    desc: 'We build a fast, responsive website with smooth listing browsing and inquiry forms.',
  },
  {
    step: '05',
    title: 'Testing',
    desc: 'We check mobile experience, search & filters, lead forms, speed, and browser compatibility.',
  },
  {
    step: '06',
    title: 'Launch & Support',
    desc: 'We help launch your site smoothly and stay available for updates and growth.',
  },
];

const INCLUDED_FEATURES = [
  'Custom Website Design',
  'Property Showcase Layout',
  'Search & Filter Flow',
  'Inquiry & Contact Forms',
  'Mobile-Responsive Design',
  'CRM Integration',
  'Google Maps',
  'SEO-Friendly Structure',
  'Fast Loading & Security Setup',
];

const AGENCY_BENEFITS = [
  'Showcase Listings Professionally',
  'Build Client Trust',
  'Generate More Enquiries',
  'Capture Leads Around the Clock',
  'Improve Search Visibility',
  'Make Property Search Easy',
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

export default function RealEstate() {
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
    <div className="real-estate-page">
      {/* =====================================
          HERO BANNER + LEAD FORM
      ===================================== */}
      <section className="re-hero">
        <div className="re-container re-hero-grid">
          <div className="re-hero-copy">
            <nav className="re-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <strong>Real Estate</strong>
            </nav>

            <span className="re-kicker">BOOST YOUR ONLINE PRESENCE</span>

            <h1>
              <span>Website Design</span> for Real Estate
              <br />
              Agents and Agencies
            </h1>

            <p>
              From concept to launch, we build real estate websites that showcase
              listings, build trust, and help buyers, sellers, and investors
              connect with you.
            </p>

            <div className="re-hero-highlights">
              <span className="re-pill-tag">
                <Sparkles size={15} />
                Property Listings &amp; Lead Capture
              </span>
              <span className="re-pill-tag">Mobile-First Browsing</span>
            </div>
          </div>

          <div className="re-hero-form-card">
            <h2>Request a Consultation</h2>
            <p className="re-form-sub">
              Share your agency goals and we&apos;ll get back to you promptly.
            </p>

            {submitted && (
              <div className="re-form-alert" role="status">
                Thanks! Your inquiry has been sent and our team will reach out
                soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="re-form">
              <label className="re-field">
                <span>Email *</span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@youragency.com"
                  value={formState.email}
                  onChange={handleChange}
                />
              </label>

              <label className="re-field">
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

              <label className="re-field">
                <span>What are you looking for? *</span>
                <textarea
                  name="message"
                  rows="3"
                  required
                  placeholder="Tell us about your listings, agents, or website goals..."
                  value={formState.message}
                  onChange={handleChange}
                />
              </label>

              <button type="submit" className="re-submit-btn">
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
      <section className="re-build re-section">
        <div className="re-container">
          <div className="re-section-head">
            <span className="re-eyebrow-pill">PROPERTY SOLUTIONS</span>
            <h2 className="re-heading">
              What Can <span>We Build for You?</span>
            </h2>
          </div>

          <div className="re-build-grid">
            {BUILD_ITEMS.map(({ num, icon: Icon, title, highlight, desc }) => (
              <article className="re-build-card" key={num}>
                <div className="re-build-top">
                  <span className="re-build-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="re-build-num">{num}</span>
                </div>

                <h3>
                  {title} {highlight && <span>{highlight}</span>}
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
      <section className="re-why re-section">
        <div className="re-container re-why-grid">
          <div className="re-why-content">
            <span className="re-eyebrow-pill">THE AISCOR ADVANTAGE</span>
            <h2 className="re-heading re-heading-left">
              Why Choose <span>AISCOR</span>
            </h2>

            <p className="re-why-lead">
              We build websites for property agencies that showcase your listings,
              build trust with clients, and make it easy for buyers and sellers
              to reach out. Every site is structured for clarity, speed, and
              qualified inquiries.
            </p>

            <div className="re-why-list">
              {WHY_REASONS.map((reason) => (
                <div className="re-why-item" key={reason}>
                  <span className="re-why-icon">
                    <Star size={14} fill="currentColor" />
                  </span>
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="re-why-visual">
            <div className="re-why-frame">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=85"
                alt="Modern residential buildings and real estate showcase"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          PROCESS OF REAL ESTATE WEBSITE DESIGN
      ===================================== */}
      <section className="re-process re-section">
        <div className="re-container re-process-grid">
          <div className="re-process-intro">
            <span className="re-eyebrow-pill">HOW WE WORK</span>
            <h2 className="re-heading re-heading-left">
              Process of
              <br />
              <span>Real Estate</span>
              <br />
              <span>Website Design</span>
            </h2>
            <p>
              A clear, structured workflow from discovery and listing layout
              planning to launch and ongoing support.
            </p>
          </div>

          <div className="re-process-steps">
            {PROCESS_STEPS.map(({ step, title, desc }) => (
              <article className="re-step-card" key={step}>
                <div className="re-step-badge">{step}</div>
                <div className="re-step-body">
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
                <span className="re-step-ghost">{step}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          BLUE CTA BANNER
      ===================================== */}
      <section className="re-cta-banner">
        <div className="re-container re-cta-inner">
          <div>
            <span className="re-cta-eyebrow">LOOKING FOR A HELPING HAND?</span>
            <h2>
              A Website That <span>Fits</span>
              <br />
              Your Agency?
            </h2>
            <p>
              Your input at every stage, regular check-ins and no surprises at
              launch.
            </p>
          </div>

          <button
            type="button"
            className="re-btn-orange"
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
      <div className="re-ticker" aria-hidden="true">
        <div className="re-ticker-track">
          {[0, 1].map((dup) => (
            <div className="re-ticker-group" key={dup}>
              {TICKER_ITEMS.map((item) => (
                <span className="re-ticker-item" key={`${dup}-${item}`}>
                  {item}
                  <i className="re-ticker-sep">✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* =====================================
          INCLUDED & BENEFITS
      ===================================== */}
      <section className="re-fb re-section">
        <div className="re-container re-fb-grid">
          <div className="re-fb-box re-fb-light">
            <h2>
              What&apos;s Included With Your <span>Real</span>
              <br />
              <span>Estate</span>
            </h2>

            <div className="re-fb-chips">
              {INCLUDED_FEATURES.map((feat) => (
                <div className="re-chip" key={feat}>
                  <CheckCircle2 size={16} />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="re-fb-box re-fb-navy">
            <h2>
              Benefits of <span>Real Estate</span>
            </h2>

            <ul className="re-benefit-list">
              {AGENCY_BENEFITS.map((benefit) => (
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
      <section className="re-testimonials">
        <Testimonials />
      </section>

      {/* =====================================
          READY TO GROW
      ===================================== */}
      <section className="re-grow re-section">
        <div className="re-container re-grow-grid">
          <div className="re-grow-copy">
            <span className="re-eyebrow-pill">GET IN TOUCH</span>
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

          <div className="re-grow-card">
            <div className="re-grow-row">
              <small>Call Us</small>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </div>

            <div className="re-grow-row">
              <small>Email</small>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>

            <button
              type="button"
              className="re-btn-orange"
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