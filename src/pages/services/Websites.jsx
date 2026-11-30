import {
  Monitor,
  Smartphone,
  ShoppingCart,
  Search,
  Layout,
  MonitorCheck,
  Code,
  Wrench,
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
  WEBSITE_SPLIT_HERO,
  WEBSITE_SERVICES,
  WEBSITE_REASONS,
  WEBSITE_COMPARISON,
  WEBSITE_FEATURES,
  WEBSITE_BENEFITS,
} from '../../data.js';

import TechnologySection from '../../components/TechnologySection.jsx';
import Testimonials from '../../components/Testimonials.jsx';

import '../../styles/Websites.css';

const ICON_MAP = {
  Monitor,
  Layout,
  Smartphone,
  Code,
  Search,
  ShoppingCart,
  MonitorCheck,
  Wrench,
};

function SectionTitle({ children, highlight }) {
  return (
    <h2 className="web-section-title h-xl">
      {children} <span>{highlight}</span>
    </h2>
  );
}

export default function Websites() {
  const { openQuote } = useQuote();

  return (
    <div className="websites-page">
      {/* =====================================
          WEBSITE INTRO BANNER
      ===================================== */}
      <section className="web-intro">
        <div className="web-intro-container">
          <div className="web-breadcrumb">
            <Link to="/">Home</Link>
            <span>»</span>
            <Link to="/services">Services</Link>
            <span>»</span>
            <strong>Websites</strong>
          </div>

          <h1>Website Design &amp; Development</h1>

          <p>
            We design modern, responsive, and conversion-focused websites
            that help businesses build credibility, attract more customers,
            and generate qualified leads.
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
      <section className="web-split-hero">
        <div className="web-container web-split-hero-grid">
          <div className="web-split-copy">
            <h2>
              {WEBSITE_SPLIT_HERO.headingPrefix}
              <br />
              <span>{WEBSITE_SPLIT_HERO.headingHighlightLine1}</span>
              <br />
              <span>{WEBSITE_SPLIT_HERO.headingHighlightLine2}</span>
            </h2>

            <p>{WEBSITE_SPLIT_HERO.description}</p>
          </div>

          <div className="web-split-image">
            <img
              src={WEBSITE_SPLIT_HERO.image}
              alt={WEBSITE_SPLIT_HERO.alt}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* =====================================
          PROFESSIONAL WEBSITE SERVICES
      ===================================== */}
      <section className="web-services section-pad">
        <div className="web-container">
          <SectionTitle highlight="Website Services">
            Professional
          </SectionTitle>

          <div className="web-service-grid">
            {WEBSITE_SERVICES.map(({ icon, titleDark, titleBlue, text }) => {
              const Icon = ICON_MAP[icon] || Monitor;
              return (
                <article
                  className="web-service-card"
                  key={`${titleDark}-${titleBlue}`}
                >
                  <div className="web-service-icon">
                    <Icon size={30} strokeWidth={1.7} />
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
      <section className="web-why section-pad">
        <div className="web-container web-why-grid">
          <div className="web-why-content">
            <SectionTitle highlight="AISCOR">
              Why Choose
            </SectionTitle>

            <p className="web-why-intro">
              We create digital experiences that combine modern design,
              reliable technology and business-focused functionality.
              Our goal is to help your business grow online.
            </p>

            <div className="web-reason-grid">
              {WEBSITE_REASONS.map((reason) => (
                <div className="web-reason" key={reason}>
                  <span>
                    <Star size={15} fill="currentColor" />
                  </span>
                  {reason}
                </div>
              ))}
            </div>
          </div>

          <div className="web-why-image">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85"
              alt="Team collaborating on a website project"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* =====================================
          BUSINESS VS ECOMMERCE
      ===================================== */}
      <section className="web-comparison section-pad">
        <div className="web-container">
          <SectionTitle highlight="eCommerce Website">
            Business Website vs.
          </SectionTitle>

          <div className="web-comparison-grid">
            {WEBSITE_COMPARISON.map(({ key, icon, title, points }) => {
              const Icon = ICON_MAP[icon] || Monitor;
              return (
                <article className="web-comparison-card" key={key}>
                  <div className="web-comparison-icon">
                    <Icon size={32} strokeWidth={1.75} />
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
          BLUE CTA
      ===================================== */}
      <section className="web-blue-cta">
        <div className="web-container web-blue-cta-inner">
          <span className="web-eyebrow">
            LOOKING FOR A HELPING HAND?
          </span>

          <h2>
            A Website That
            <br />
            Works <span>Hard?</span>
          </h2>

          <p>
            Your input at every stage, regular check-ins and
            no surprises at launch.
          </p>

          <button
            type="button"
            className="web-light-btn"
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
      <div className="web-service-ticker">
        <div className="web-ticker-track">
          {[1, 2].map((item) => (
            <div className="web-ticker-content" key={item}>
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
          WEBSITE FEATURES AND BENEFITS
      ===================================== */}
      <section className="web-features section-pad">
        <div className="web-container web-features-grid">
          <div className="web-feature-box">
            <h2>
              What&apos;s Included with <span>Website</span>
            </h2>

            <div className="web-feature-list">
              {WEBSITE_FEATURES.map((feature) => (
                <div key={feature}>
                  <CheckCircle2 size={16} />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <div className="web-benefit-box">
            <h2>
              Benefits of <span>Website</span>
            </h2>

            {WEBSITE_BENEFITS.map((benefit) => (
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
      <section className="web-testimonials">
        <Testimonials />
      </section>

      {/* =====================================
          READY TO GROW
      ===================================== */}
      <section className="web-grow section-pad">
        <div className="web-container web-grow-grid">
          <div className="web-grow-copy">
            <h2>
              Ready to
              <br />
              <span>Grow?</span>
            </h2>

            <p>
              Tell us what you need to build or improve and we&apos;ll
              get back to you as soon as we can. Let us help your
              business grow.
            </p>
          </div>

          <div className="web-contact-card">
            <div className="web-contact-row">
              <small>Call Us</small>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </div>

            <div className="web-contact-row">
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