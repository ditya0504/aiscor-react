import {
  Briefcase,
  Users,
  Globe,
  UserCheck,
  CalendarClock,
  ShoppingCart,
  Package,
  Store,
  Cloud,
  BarChart3,
  Workflow,
  Layers,
  Star,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import { useQuote } from '../../context/QuoteContext.jsx';

import {
  PHONE_DISPLAY,
  PHONE_HREF,
  EMAIL,
  WEB_APP_SPLIT_HERO,
  WEB_APP_BUILD_ITEMS,
  WEB_APP_REASONS,
  WEB_APP_COMPARISON,
  WEB_APP_FEATURES,
  WEB_APP_BENEFITS,
} from '../../data.js';

import TechnologySection from '../../components/TechnologySection.jsx';
import Testimonials from '../../components/Testimonials.jsx';

import '../../styles/web-applications.css';

const ICON_MAP = {
  Briefcase,
  Users,
  Globe,
  UserCheck,
  CalendarClock,
  ShoppingCart,
  Package,
  Store,
  Cloud,
  BarChart3,
  Workflow,
  Layers,
};

function SectionTitle({ children, highlight }) {
  return (
    <h2 className="wap-section-title h-xl">
      {children} <span>{highlight}</span>
    </h2>
  );
}

export default function WebApplications() {
  const { openQuote } = useQuote();

  return (
    <div className="web-applications-page">
      {/* =====================================
          HERO / INTRO BANNER
      ===================================== */}
      <section className="wap-intro">
        <div className="wap-intro-container">
          <div className="wap-breadcrumb">
            <Link to="/">Home</Link>
            <span>»</span>
            <Link to="/services">Services</Link>
            <span>»</span>
            <strong>Web Applications</strong>
          </div>

          <h1>Web Applications</h1>

          <p>
            Custom web-based platforms built around your workflows, users, and
            growth goals—accessible seamlessly from any browser.
          </p>
        </div>
      </section>

      {/* =====================================
          TECHNOLOGY SECTION
      ===================================== */}
      <TechnologySection />

      {/* =====================================
          SPLIT FEATURE SECTION
      ===================================== */}
      <section className="wap-split-hero">
        <div className="wap-container wap-split-hero-grid">
          <div className="wap-split-copy">
            <h2>
              {WEB_APP_SPLIT_HERO.headingPrefix}
              <br />
              <span>{WEB_APP_SPLIT_HERO.headingHighlightLine1}</span>
              <br />
              <span>{WEB_APP_SPLIT_HERO.headingHighlightLine2}</span>
            </h2>

            <p>{WEB_APP_SPLIT_HERO.description}</p>
          </div>

          <div className="wap-split-image">
            <img
              src={WEB_APP_SPLIT_HERO.image}
              alt={WEB_APP_SPLIT_HERO.alt}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* =====================================
          WHAT CAN WE BUILD FOR YOU?
      ===================================== */}
      <section className="wap-build section-pad">
        <div className="wap-container">
          <SectionTitle highlight="We Build for You?">
            What Can
          </SectionTitle>

          <div className="wap-build-grid">
            {WEB_APP_BUILD_ITEMS.map(({ icon, titleDark, titleBlue, text }) => {
              const Icon = ICON_MAP[icon] || Layers;
              return (
                <article
                  className="wap-build-card"
                  key={`${titleDark}-${titleBlue}`}
                >
                  <div className="wap-build-icon">
                    <Icon size={28} strokeWidth={1.75} />
                  </div>

                  <h3>
                    {titleDark} <span>{titleBlue}</span>
                  </h3>

                  <p>{text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          WHY CHOOSE AISCOR
      ===================================== */}
      <section className="wap-why section-pad">
        <div className="wap-container wap-why-grid">
          <div className="wap-why-content">
            <SectionTitle highlight="AISCOR">
              Why Choose
            </SectionTitle>

            <p className="wap-why-intro">
              A web app built around your business. A web application your team is
              confident to use.
            </p>

            <div className="wap-reason-grid">
              {WEB_APP_REASONS.map((reason) => (
                <div className="wap-reason" key={reason}>
                  <span>
                    <Star size={14} fill="currentColor" />
                  </span>
                  {reason}
                </div>
              ))}
            </div>
          </div>

          <div className="wap-why-image">
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=85"
              alt="Web application engineering and interface review"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* =====================================
          WEBSITE VS WEB APPLICATION
      ===================================== */}
      <section className="wap-comparison section-pad">
        <div className="wap-container">
          <SectionTitle highlight="Web Application">
            Website vs.
          </SectionTitle>

          <div className="wap-comparison-grid">
            {WEB_APP_COMPARISON.map(({ key, icon, title, points }) => {
              const Icon = ICON_MAP[icon] || Layers;
              return (
                <article className="wap-comparison-card" key={key}>
                  <div className="wap-comparison-icon">
                    <Icon size={30} strokeWidth={1.75} />
                  </div>

                  <h3>{title}</h3>

                  {points.map((pt, idx) => (
                    <p key={idx}>
                      <CheckCircle2 size={18} />
                      <span>{pt}</span>
                    </p>
                  ))}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          BLUE CTA BANNER
      ===================================== */}
      <section className="wap-blue-cta">
        <div className="wap-container wap-blue-cta-inner">
          <span className="wap-eyebrow">
            LOOKING FOR A HELPING HAND?
          </span>

          <h2>
            A Web App That <span>Fits</span>
            <br />
            Your Business?
          </h2>

          <p>
            Your input at every stage, regular check-ins and no surprises at
            launch.
          </p>

          <button
            type="button"
            className="wap-light-btn"
            onClick={openQuote}
          >
            Let&apos;s Discuss Your Project
            <ArrowRight size={17} />
          </button>
        </div>
      </section>

      {/* =====================================
          SERVICE TICKER
      ===================================== */}
      <div className="wap-service-ticker">
        <div className="wap-ticker-track">
          {[1, 2].map((item) => (
            <div className="wap-ticker-content" key={item}>
              <span>Custom Software</span> ✦
              <span>Website Development</span> ✦
              <span>Mobile App Development</span> ✦
              <span>Web Application Development</span> ✦
              <span>Digital Marketing</span> ✦
              <span>CRM Integration</span> ✦
              <span>Business Automation</span> ✦
              <span>API Integration</span> ✦
              <span>IT Support</span> ✦
            </div>
          ))}
        </div>
      </div>

      {/* =====================================
          FEATURES AND BENEFITS
      ===================================== */}
      <section className="wap-features section-pad">
        <div className="wap-container wap-features-grid">
          <div className="wap-feature-box">
            <h2>
              What&apos;s Included With Your <span>Web Application</span>
            </h2>

            <div className="wap-feature-list">
              {WEB_APP_FEATURES.map((feature) => (
                <div key={feature}>
                  <CheckCircle2 size={16} />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <div className="wap-benefit-box">
            <h2>
              Benefits of <span>Web Application</span>
            </h2>

            {WEB_APP_BENEFITS.map((benefit) => (
              <p key={benefit}>
                <CheckCircle2 size={17} />
                {benefit}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          TESTIMONIALS
      ===================================== */}
      <section className="wap-testimonials">
        <Testimonials />
      </section>

      {/* =====================================
          READY TO GROW
      ===================================== */}
      <section className="wap-grow section-pad">
        <div className="wap-container wap-grow-grid">
          <div className="wap-grow-copy">
            <h2>
              Ready to
              <br />
              <span>Grow?</span>
            </h2>

            <p>
              Tell us what you need to build or improve and we&apos;ll get back to
              you as soon as we can. Let us help your business grow.
            </p>
          </div>

          <div className="wap-contact-card">
            <div className="wap-contact-row">
              <small>Call Us</small>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </div>

            <div className="wap-contact-row">
              <small>Email</small>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>

            <button type="button" onClick={openQuote}>
              Get a Quote
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}