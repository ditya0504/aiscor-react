import { useState } from 'react';
import {
  ShoppingBag,
  FileText,
  Layers,
  Smartphone,
  Megaphone,
  Search,
  UserCheck,
  Package,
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
import '../../styles/clothing.css';

const BUILD_ITEMS = [
  {
    num: '01',
    icon: ShoppingBag,
    title: 'Fashion',
    highlight: 'eCommerce Website',
    desc: 'A complete online store built for clothing brands, easy to manage and scale.',
  },
  {
    num: '02',
    icon: FileText,
    title: 'Product Page',
    highlight: 'Design',
    desc: 'Clear sizing, color options, and detail that help shoppers decide with confidence.',
  },
  {
    num: '03',
    icon: Layers,
    title: 'Collection & Lookbook',
    highlight: 'Pages',
    desc: 'Showcase seasonal drops and styled looks in a way that feels editorial.',
  },
  {
    num: '04',
    icon: Smartphone,
    title: 'Mobile Shopping',
    highlight: 'Experience',
    desc: 'Smooth browsing and checkout on phones where most fashion shoppers browse.',
  },
  {
    num: '05',
    icon: Megaphone,
    title: 'Launch & Campaign',
    highlight: 'Pages',
    desc: 'Pages for new collections, drops, or promotions that convert.',
  },
  {
    num: '06',
    icon: Search,
    title: 'Filter &',
    highlight: 'Search',
    desc: 'Help customers find size, style, or category without friction.',
  },
  {
    num: '07',
    icon: UserCheck,
    title: 'Account &',
    highlight: 'Orders',
    desc: 'Let repeat customers track orders, save favorites, and buy again.',
  },
  {
    num: '08',
    icon: Package,
    title: 'Checkout &',
    highlight: 'Fulfillment',
    desc: 'Checkout and order flow that work with how you ship and fulfill.',
  },
];

const WHY_REASONS = [
  'Built for Fashion Brands',
  'Smooth Brand Showcase',
  'Mobile-First Storefronts',
  'Fast-Loading Pages',
  'Clear Product & Size Flow',
  'Made for Repeat Buyers',
  'Built to Grow With Drops',
  'Practical Support',
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    desc: 'We learn about your brand, collections, target shoppers, and goals.',
  },
  {
    step: '02',
    title: 'Planning',
    desc: 'We map out store structure, navigation, sizing & variant flow, and key pages.',
  },
  {
    step: '03',
    title: 'Design',
    desc: 'We craft a visual storefront aligned with your brand identity and lookbook style.',
  },
  {
    step: '04',
    title: 'Development',
    desc: 'We build a fast, responsive store with smooth cart, checkout, and filtering.',
  },
  {
    step: '05',
    title: 'Testing',
    desc: 'We check mobile shopping, variants, checkout flow, speed, and browser compatibility.',
  },
  {
    step: '06',
    title: 'Launch & Support',
    desc: 'We help launch your store smoothly and stay available for updates and growth.',
  },
];

const INCLUDED_FEATURES = [
  'Custom Storefront Design',
  'Product & Variant Layout',
  'Size & Color Options',
  'Size Guide',
  'Lookbook',
  'Streamlined Checkout',
  'Shopping Cart & Wishlists',
  'Inventory Management',
  'Shipping Setup',
  'Instagram Integration',
  'Design & Brand Consistency',
  'Training & Support',
];

const STORE_BENEFITS = [
  'Showcase New Collections Visually',
  'Increase Online Sales',
  'Reduce Cart Abandonment',
  'Build Brand Credibility',
  'Make Mobile Shopping Easy',
  'Encourage Repeat Purchases',
  'Save Time on Store Management',
  'Support Long-Term Brand Growth',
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

export default function Clothing() {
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
    <div className="clothing-page">
      {/* =====================================
          HERO BANNER + INQUIRY FORM
      ===================================== */}
      <section className="clt-hero">
        <div className="clt-container clt-hero-grid">
          <div className="clt-hero-copy">
            <nav className="clt-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <strong>Clothing</strong>
            </nav>

            <span className="clt-kicker">BOOST YOUR ONLINE PRESENCE</span>

            <h1>
              Online Store Design
              <br />
              <span>for Clothing Brands</span>
            </h1>

            <p>
              From concept to launch, we build clothing stores that look like a
              designed brand, not a cookie-cutter template.
            </p>

            <div className="clt-hero-highlights">
              <span className="clt-pill-tag">
                <Sparkles size={15} />
                Editorial Lookbooks &amp; Variants
              </span>
              <span className="clt-pill-tag">Mobile-First Checkout</span>
            </div>
          </div>

          <div className="clt-hero-form-card">
            <h2>Start Your Clothing Store</h2>
            <p className="clt-form-sub">
              Share your brand details and we&apos;ll prepare a tailored plan.
            </p>

            {submitted && (
              <div className="clt-form-alert" role="status">
                Thanks! We have received your inquiry and will get back to you
                shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="clt-form">
              <label className="clt-field">
                <span>Email *</span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@yourbrand.com"
                  value={formState.email}
                  onChange={handleChange}
                />
              </label>

              <label className="clt-field">
                <span>Phone number *</span>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+65 8853 1551"
                  value={formState.phone}
                  onChange={handleChange}
                />
              </label>

              <label className="clt-field">
                <span>What are you looking for? *</span>
                <textarea
                  name="message"
                  rows="3"
                  required
                  placeholder="Tell us about your clothing line, store goals, or features..."
                  value={formState.message}
                  onChange={handleChange}
                />
              </label>

              <button type="submit" className="clt-submit-btn">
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
      <section className="clt-build clt-section">
        <div className="clt-container">
          <div className="clt-section-head">
            <span className="clt-eyebrow-pill">COMMERCE CAPABILITIES</span>
            <h2 className="clt-heading">
              What Can <span>We Build for You?</span>
            </h2>
          </div>

          <div className="clt-build-grid">
            {BUILD_ITEMS.map(({ num, icon: Icon, title, highlight, desc }) => (
              <article className="clt-build-card" key={num}>
                <div className="clt-build-top">
                  <span className="clt-build-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="clt-build-num">{num}</span>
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
      <section className="clt-why clt-section">
        <div className="clt-container clt-why-grid">
          <div className="clt-why-content">
            <span className="clt-eyebrow-pill">THE AISCOR ADVANTAGE</span>
            <h2 className="clt-heading clt-heading-left">
              Why Choose <span>AISCOR</span>
            </h2>

            <p className="clt-why-lead">
              We build online stores for clothing brands that look like a
              designed brand, not a cookie-cutter template. Every storefront is
              crafted to showcase collections, keep shoppers engaged, and convert
              visits into sales.
            </p>

            <div className="clt-why-list">
              {WHY_REASONS.map((reason) => (
                <div className="clt-why-item" key={reason}>
                  <span className="clt-why-icon">
                    <Star size={14} fill="currentColor" />
                  </span>
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="clt-why-visual">
            <div className="clt-why-frame">
              <img
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1000&q=85"
                alt="Curated clothing boutique rack and digital storefront"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          PROCESS OF CLOTHING STORE DESIGN
      ===================================== */}
      <section className="clt-process clt-section">
        <div className="clt-container clt-process-grid">
          <div className="clt-process-intro">
            <span className="clt-eyebrow-pill">STEP-BY-STEP</span>
            <h2 className="clt-heading clt-heading-left">
              Process of
              <br />
              <span>Clothing</span>
              <br />
              <span>Store Design</span>
            </h2>
            <p>
              A clear, collaborative build process from discovery and lookbook
              planning to launch and ongoing support.
            </p>
          </div>

          <div className="clt-process-steps">
            {PROCESS_STEPS.map(({ step, title, desc }) => (
              <article className="clt-step-card" key={step}>
                <div className="clt-step-badge">{step}</div>
                <div className="clt-step-body">
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
                <span className="clt-step-ghost">{step}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          DARK NAVY EDITORIAL CTA BANNER
      ===================================== */}
      <section className="clt-cta-banner">
        <div className="clt-container clt-cta-inner">
          <div>
            <span className="clt-cta-eyebrow">LOOKING FOR A HELPING HAND?</span>
            <h2>
              A Store That <span>Fits</span>
              <br />
              Your Brand?
            </h2>
            <p>
              Your input at every stage, regular check-ins and no surprises at
              launch.
            </p>
          </div>

          <button
            type="button"
            className="clt-btn-orange"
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
      <div className="clt-ticker" aria-hidden="true">
        <div className="clt-ticker-track">
          {[0, 1].map((dup) => (
            <div className="clt-ticker-group" key={dup}>
              {TICKER_ITEMS.map((item) => (
                <span className="clt-ticker-item" key={`${dup}-${item}`}>
                  {item}
                  <i className="clt-ticker-sep">✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* =====================================
          INCLUDED & BENEFITS
      ===================================== */}
      <section className="clt-fb clt-section">
        <div className="clt-container clt-fb-grid">
          <div className="clt-fb-box clt-fb-light">
            <h2>
              What&apos;s Included With Your
              <br />
              <span>Clothing design store</span>
            </h2>

            <div className="clt-fb-chips">
              {INCLUDED_FEATURES.map((feat) => (
                <div className="clt-chip" key={feat}>
                  <CheckCircle2 size={16} />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="clt-fb-box clt-fb-navy">
            <h2>
              Benefits of <span>Clothing</span>
              <br />
              <span>design store</span>
            </h2>

            <ul className="clt-benefit-list">
              {STORE_BENEFITS.map((benefit) => (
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
      <section className="clt-testimonials">
        <Testimonials />
      </section>

      {/* =====================================
          READY TO GROW
      ===================================== */}
      <section className="clt-grow clt-section">
        <div className="clt-container clt-grow-grid">
          <div className="clt-grow-copy">
            <span className="clt-eyebrow-pill">GET IN TOUCH</span>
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

          <div className="clt-grow-card">
            <div className="clt-grow-row">
              <small>Call Us</small>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </div>

            <div className="clt-grow-row">
              <small>Email</small>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>

            <button
              type="button"
              className="clt-btn-orange"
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