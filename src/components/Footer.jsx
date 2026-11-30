import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin } from 'lucide-react';

import {
  FOOTER,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '../data.js';

function Col({ title, links }) {
  return (
    <div className="footer-col">
      <h4>{title}</h4>

      <ul>
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img
            src={`${import.meta.env.BASE_URL}logo/logo1logo.webp`}
            alt="AISCOR"
            className="footer-logo"
          />

          <p>
            Helping startups, SMEs, and enterprises across Singapore achieve digital success through
            innovative technology, strategic consulting, and business-focused solutions.
          </p>

          <p className="footer-contact">
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            <br />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>

          <div className="socials">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <Col title="Quick Links" links={FOOTER.quick} />
        <Col title="Service Links" links={FOOTER.services} />
        <Col title="Business Solution" links={FOOTER.business} />
      </div>

      <div className="footer-bottom">
        <div className="footer-legal">
          <Link to="/contact">Privacy Policy</Link>
          <span>|</span>
          <Link to="/contact">Terms &amp; Conditions</Link>
        </div>

        <p>Copyright © 2026 AISCOR</p>
      </div>
    </footer>
  );
}