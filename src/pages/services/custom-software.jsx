import {
  Briefcase,
  Users,
  UserCheck,
  CalendarClock,
  Workflow,
  Package,
  Globe,
  Cpu,
  Factory,
  Cloud,
  Puzzle,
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
  CUSTOM_SOFTWARE_SPLIT_HERO,
  CUSTOM_SOFTWARE_BUILD_ITEMS,
  CUSTOM_SOFTWARE_REASONS,
  CUSTOM_SOFTWARE_COMPARISON,
  CUSTOM_SOFTWARE_FEATURES,
  CUSTOM_SOFTWARE_BENEFITS,
} from '../../data.js';

import TechnologySection from '../../components/TechnologySection.jsx';
import Testimonials from '../../components/Testimonials.jsx';

import '../../styles/custom-software.css';

const ICON_MAP = {
  Briefcase,
  Users,
  UserCheck,
  CalendarClock,
  Workflow,
  Package,
  Globe,
  Cpu,
  Factory,
  Cloud,
  Puzzle,
};

function SectionTitle({ children, highlight }) {
  return (
    <h2 className="csw-section-title h-xl">
      {children} <span>{highlight}</span>
    </h2>
  );
}

export default function CustomSoftware() {
  const { openQuote } = useQuote();

  return (
    <div className="custom-software-page">
      {/* =====================================
          HERO / INTRO BANNER
      ===================================== */}
      <section className="csw-intro">
        <div className="csw-intro-container">
          <div className="csw-breadcrumb">
            <Link to="/">Home</Link>
            <span>»</span>
            <Link to="/services">Services</Link>
            <span>»</span>
            <strong>Custom Software</strong>
          </div>

          <h1>Custom Software Development</h1>

          <p>
            We build tailored software solutions designed around your exact
            workflows, operations, and long-term business goals.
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
      <section className="csw-split-hero">
        <div className="csw-container csw-split-hero-grid">
          <div className="csw-split-copy">
            <h2>
              {CUSTOM_SOFTWARE_SPLIT_HERO.headingPrefix}
              <br />
              <span>{CUSTOM_SOFTWARE_SPLIT_HERO.headingHighlightLine1}</span>
              <br />
              <span>{CUSTOM_SOFTWARE_SPLIT_HERO.headingHighlightLine2}</span>
            </h2>

            <p>{CUSTOM_SOFTWARE_SPLIT_HERO.description}</p>
          </div>

          <div className="csw-split-image">
            <img
              src={CUSTOM_SOFTWARE_SPLIT_HERO.image}
              alt={CUSTOM_SOFTWARE_SPLIT_HERO.alt}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* =====================================
          WHAT SHALL WE BUILD?
      ===================================== */}
      <section className="csw-build section-pad">
        <div className="csw-container">
          <SectionTitle highlight="we build?">
            What shall
          </SectionTitle>

          <div className="csw-build-grid">
            {CUSTOM_SOFTWARE_BUILD_ITEMS.map(({ icon, titleDark, titleBlue, text }) => {
              const Icon = ICON_MAP[icon] || Cpu;
              return (
                <article
                  className="csw-build-card"
                  key={`${titleDark}-${titleBlue}`}
                >
                  <div className="csw-build-icon">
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
      <section className="csw-why section-pad">
        <div className="csw-container csw-why-grid">
          <div className="csw-why-content">
            <SectionTitle highlight="AISCOR">
              Why Choose
            </SectionTitle>

            <p className="csw-why-intro">
              AISCOR delivers custom software solutions designed around your specific workflows, users,
              and business goals from initial idea and planning to development, testing, deployment,
              and ongoing support.
            </p>

            <div className="csw-reason-grid">
              {CUSTOM_SOFTWARE_REASONS.map((reason) => (
                <div className="csw-reason" key={reason}>
                  <span>
                    <Star size={14} fill="currentColor" />
                  </span>
                  {reason}
                </div>
              ))}
            </div>
          </div>

          <div className="csw-why-image">
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=85"
              alt="Software engineering team working on custom solutions"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* =====================================
          CUSTOM SOFTWARE VS OFF-THE-SHELF
      ===================================== */}
      <section className="csw-comparison section-pad">
        <div className="csw-container">
          <SectionTitle highlight="Off-the-Shelf Software">
            Custom Software vs.
          </SectionTitle>

          <div className="csw-comparison-grid">
            {CUSTOM_SOFTWARE_COMPARISON.map(({ key, icon, title, points }) => {
              const Icon = ICON_MAP[icon] || Cpu;
              return (
                <article className="csw-comparison-card" key={key}>
                  <div className="csw-comparison-icon">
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
      <section className="csw-blue-cta">
        <div className="csw-container csw-blue-cta-inner">
          <span className="csw-eyebrow">
            LOOKING FOR A HELPING HAND?
          </span>

          <h2>
            Software That <span>Fits</span>
            <br />
            Your Business?
          </h2>

          <p>
            Your input at every stage, regular check-ins and no surprises at launch.
          </p>

          <button
            type="button"
            className="csw-light-btn"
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
      <div className="csw-service-ticker">
        <div className="csw-ticker-track">
          {[1, 2].map((item) => (
            <div className="csw-ticker-content" key={item}>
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
      <section className="csw-features section-pad">
        <div className="csw-container csw-features-grid">
          <div className="csw-feature-box">
            <h2>
              What&apos;s Included With Your <span>Custom Software</span>
            </h2>

            <div className="csw-feature-list">
              {CUSTOM_SOFTWARE_FEATURES.map((feature) => (
                <div key={feature}>
                  <CheckCircle2 size={16} />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <div className="csw-benefit-box">
            <h2>
              Benefits of <span>Custom Software</span>
            </h2>

            {CUSTOM_SOFTWARE_BENEFITS.map((benefit) => (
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
      <section className="csw-testimonials">
        <Testimonials />
      </section>

      {/* =====================================
          READY TO GROW
      ===================================== */}
      <section className="csw-grow section-pad">
        <div className="csw-container csw-grow-grid">
          <div className="csw-grow-copy">
            <h2>
              Ready to
              <br />
              <span>Grow?</span>
            </h2>

            <p>
              Tell us what you need to build or improve and we&apos;ll get back to you as soon as we can.
              Let us help your business grow.
            </p>
          </div>

          <div className="csw-contact-card">
            <div className="csw-contact-row">
              <small>Call Us</small>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </div>

            <div className="csw-contact-row">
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