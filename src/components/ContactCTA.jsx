
import { Link } from 'react-router-dom';
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from '../data.js';
import { useQuote } from '../context/QuoteContext.jsx';

export default function ContactCTA() {
  const { openQuote } = useQuote();

  return (
    <section className="cta" id="contact-cta">
      <div className="container cta-inner">
        <div className="cta-copy">
          <h2 className="h-xxl">
            Ready to <span>Grow?</span>
          </h2>

          <p>
            Tell us what you need to build or improve and we’ll get back to you
            as soon as we can.
          </p>
        </div>

        <div className="cta-card">
          <div className="cta-row">
            <span className="cta-label">Call Us</span>
            <a href={PHONE_HREF} className="cta-value">
              {PHONE_DISPLAY}
            </a>
          </div>

          <div className="cta-row">
            <span className="cta-label">Email</span>
            <a href={`mailto:${EMAIL}`} className="cta-value">
              {EMAIL}
            </a>
          </div>

          <div className="cta-buttons">
            <button
              type="button"
              className="btn btn-orange"
              onClick={openQuote}
            >
              Get a Quote
            </button>

            <Link to="/contact" className="btn btn-light">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
