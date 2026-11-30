import { useState } from 'react';
import {
  Smartphone,
  Building2,
  ShoppingBag,
  CalendarCheck,
  Zap,
  Sliders,
  Star,
  CheckCircle2,
  ArrowRight,
  Code2,
  Monitor,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useQuote } from '../../context/QuoteContext.jsx';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL } from '../../data.js';
import TechnologySection from '../../components/TechnologySection.jsx';
import Testimonials from '../../components/Testimonials.jsx';
import '../../styles/mobile-applications.css';

const BUILD_ITEMS = [
  {
    num: '01',
    icon: Smartphone,
    title: 'Customer',
    highlight: 'Apps',
    desc: 'Make it easy for your customers to access your services, make purchases, or stay up to date with your business from their mobile device.',
  },
  {
    num: '02',
    icon: Building2,
    title: 'Business & Employee',
    highlight: 'Applications',
    desc: 'Help your team manage tasks, schedules, checklists, or internal workflows from anywhere on their phone.',
  },
  {
    num: '03',
    icon: ShoppingBag,
    title: 'Shopping',
    highlight: 'Apps',
    desc: 'Shopping apps for businesses that want mobile ordering, push offers, and a smooth app experience.',
  },
  {
    num: '04',
    icon: CalendarCheck,
    title: 'Appointments & Booking',
    highlight: 'Apps',
    desc: 'Let clients book services, manage schedules, and receive reminders with ease.',
  },
  {
    num: '05',
    icon: Zap,
    title: 'Apps on',
    highlight: 'Demand',
    desc: 'Applications that connect customers to service providers, drivers, technicians, or delivery.',
  },
  {
    num: '06',
    icon: Sliders,
    title: 'Custom',
    highlight: 'Applications',
    desc: 'Mobile solutions tailored to unique workflows that off-the-shelf apps cannot handle.',
  },
];

const WHY_REASONS = [
  'Business-Focused Development',
  'Solutions for Businesses of Every Size',
  'User-Centered Design',
  'API & Backend Integration',
  'Android & iOS Development',
  'App Store Deployment',
  'Scalable Technology',
  'Ongoing Support',
];

const COMPARISON_TABS = {
  app: {
    label: 'Mobile App',
    icon: Code2,
    title: 'Mobile App',
    points: [
      'Lives on your customer’s home screen and reaches them directly.',
      'Push notifications keep users engaged.',
      'Can use device features like camera, GPS, and offline storage.',
    ],
  },
  website: {
    label: 'Mobile Website',
    icon: Monitor,
    title: 'Mobile Website',
    points: [
      'Opens in any browser with no app to download.',
      'Great for information and being found in search.',
      'Easier starting point if you only need an online presence.',
    ],
  },
};

const INCLUDED_FEATURES = [
  'Custom Mobile App Design',
  'Android App Development',
  'iOS App Development',
  'Responsive UI/UX',
  'User Authentication',
  'Push Notifications',
  'API Integration',
  'Database Integration',
  'Payment Gateway Integration',
];

const APP_BENEFITS = [
  'Reach Customers Directly',
  'Improve Customer Engagement',
  'Simplify Business Operations',
  'Automate Routine Tasks',
  'Provide Convenient Access',
  'Increase Conversion Rates',
  'Improve Customer Retention',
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

export default function MobileApplications() {
  const { openQuote } = useQuote();
  const [activeTab, setActiveTab] = useState('app');

  return (
    <div className="mobile-apps-page">
      {/* =====================================
          HERO / INTRO BANNER
      ===================================== */}
      <section className="map-hero">
        <div className="map-container map-hero-grid">
          <div className="map-hero-copy">
            <nav className="map-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/services">Services</Link>
              <span>/</span>
              <strong>Mobile Applications</strong>
            </nav>

            <h1>
              Mobile Apps <span>Designed</span>
              <br />
              <span>Around</span> Your Business
            </h1>

            <p>
              We design and develop mobile applications that allow businesses to
              connect with customers, streamline operations, and provide services
              through easy-to-use mobile apps.
            </p>

            <div className="map-hero-actions">
              <button
                type="button"
                className="map-btn-primary"
                onClick={openQuote}
              >
                Start Your Mobile App
                <ArrowRight size={18} />
              </button>

              <a href="#what-we-build" className="map-btn-ghost">
                Explore App Types
              </a>
            </div>
          </div>

          <div className="map-hero-visual">
            <div className="map-hero-frame">
              <img
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=85"
                alt="Mobile application interface on smartphone and desk"
              />
            </div>

            <div className="map-floating-badge">
              <Sparkles size={18} />
              <div>
                <strong>iOS &amp; Android Ready</strong>
                <span>Native &amp; cross-platform craft</span>
              </div>
            </div>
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
      <section id="what-we-build" className="map-build map-section">
        <div className="map-container">
          <div className="map-section-head">
            <span className="map-tag">CAPABILITIES</span>
            <h2 className="map-heading">
              What Can <span>We Build for You?</span>
            </h2>
          </div>

          <div className="map-build-grid">
            {BUILD_ITEMS.map(({ num, icon: Icon, title, highlight, desc }) => (
              <article className="map-build-card" key={num}>
                <div className="map-build-top">
                  <span className="map-build-icon">
                    <Icon size={24} strokeWidth={1.8} />
                  </span>
                  <span className="map-build-num">{num}</span>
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
      <section className="map-why map-section">
        <div className="map-container map-why-grid">
          <div className="map-why-left">
            <span className="map-tag">THE AISCOR DIFFERENCE</span>
            <h2 className="map-heading map-heading-left">
              Why Choose <span>AISCOR</span>
            </h2>

            <p className="map-why-lead">
              A mobile website is simply a website from any browser; a mobile app
              lives on their phone and engages them directly. Many businesses
              start with one and add the other.
            </p>

            <div className="map-why-list">
              {WHY_REASONS.map((reason) => (
                <div className="map-why-pill" key={reason}>
                  <span className="map-why-star">
                    <Star size={14} fill="currentColor" />
                  </span>
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="map-why-right">
            <div className="map-why-photo">
              <img
                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=950&q=85"
                alt="Hand holding smartphone showing mobile app cards"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          MOBILE APP VS MOBILE WEBSITE
      ===================================== */}
      <section className="map-compare map-section">
        <div className="map-container">
          <div className="map-section-head">
            <span className="map-tag">WHICH FITS BEST?</span>
            <h2 className="map-heading">
              Mobile App vs. <span>Mobile Website</span>
            </h2>
          </div>

          <div className="map-compare-switcher" role="tablist">
            {Object.entries(COMPARISON_TABS).map(([key, tab]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeTab === key}
                className={`map-tab-btn ${activeTab === key ? 'is-active' : ''}`}
                onClick={() => setActiveTab(key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="map-compare-grid">
            {Object.entries(COMPARISON_TABS).map(([key, item]) => {
              const Icon = item.icon;
              const isHighlighted = activeTab === key;
              return (
                <article
                  key={key}
                  className={`map-compare-card ${isHighlighted ? 'is-highlighted' : ''}`}
                  onClick={() => setActiveTab(key)}
                >
                  <div className="map-compare-header">
                    <span className="map-compare-icon">
                      <Icon size={24} strokeWidth={1.8} />
                    </span>
                    <h3>{item.title}</h3>
                  </div>

                  <ul className="map-compare-points">
                    {item.points.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={18} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          DARK NAVY EDITORIAL CTA BANNER
      ===================================== */}
      <section className="map-cta-banner">
        <div className="map-container map-cta-inner">
          <div className="map-cta-content">
            <span className="map-eyebrow">LOOKING FOR A HELPING HAND?</span>
            <h2>
              A Mobile App That <span>Fits</span>
              <br />
              Your Business?
            </h2>
            <p>
              Your input at every stage, regular check-ins and no surprises at
              launch.
            </p>
          </div>

          <div className="map-cta-action">
            <button
              type="button"
              className="map-btn-primary"
              onClick={openQuote}
            >
              Let&apos;s Discuss Your Project
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================
          SERVICE TICKER
      ===================================== */}
      <div className="map-ticker" aria-hidden="true">
        <div className="map-ticker-track">
          {[0, 1].map((dup) => (
            <div className="map-ticker-group" key={dup}>
              {TICKER_ITEMS.map((label) => (
                <span className="map-ticker-item" key={`${dup}-${label}`}>
                  {label}
                  <i className="map-ticker-dot">✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* =====================================
          FEATURES & BENEFITS
      ===================================== */}
      <section className="map-fb map-section">
        <div className="map-container map-fb-grid">
          <div className="map-fb-card map-fb-light">
            <h2>
              What&apos;s Included With Your <span>Mobile App</span>
            </h2>

            <div className="map-fb-chips">
              {INCLUDED_FEATURES.map((feat) => (
                <div className="map-chip" key={feat}>
                  <CheckCircle2 size={16} />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="map-fb-card map-fb-navy">
            <h2>
              Benefits of <span>Mobile App</span>
            </h2>

            <ul className="map-benefit-list">
              {APP_BENEFITS.map((benefit) => (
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
      <section className="map-testimonials">
        <Testimonials />
      </section>

      {/* =====================================
          READY TO GROW
      ===================================== */}
      <section className="map-grow map-section">
        <div className="map-container map-grow-grid">
          <div className="map-grow-copy">
            <span className="map-tag">GET STARTED</span>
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

          <div className="map-grow-box">
            <div className="map-grow-item">
              <small>Call Us</small>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </div>

            <div className="map-grow-item">
              <small>Email</small>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>

            <button
              type="button"
              className="map-btn-primary"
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