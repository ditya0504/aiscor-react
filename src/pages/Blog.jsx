
import { Link } from 'react-router-dom';
import { useQuote } from '../context/QuoteContext.jsx';
import * as AllData from '../data.js';
import '../styles/Blog.css';

const defaultPosts = [
  {
    id: 1,
    slug: 'why-singapore-businesses-need-a-professional-website-in-2026',
    title: 'Why Singapore Businesses Need a Professional Website in 2026',
    excerpt:
      "In today's digital-first business environment, your website is often the first interaction potential customers have with your brand.",
    date: 'September 24, 2026',
    image: '/images/singapore-marina-bay.webp',
    alt: 'Singapore Marina Bay skyline',
  },
];

export default function Blog() {
  const { openQuote } = useQuote();

  const posts =
    AllData.blogsData || AllData.blogPosts || defaultPosts;

  return (
    <div className="aiscor-blog-page">

      {/* HERO / BREADCRUMB */}
      <section
        className="blog-hero-banner"
        style={{
          backgroundImage: "url('/images/blog-banner.webp')",
        }}
      >
        <div className="aiscor-container blog-hero-banner__content">
          <nav className="blog-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="blog-breadcrumb__link">
              Home
            </Link>

            <span className="blog-breadcrumb__separator">»</span>

            <span className="blog-breadcrumb__current">
              Blogs
            </span>
          </nav>

          <h1 className="blog-hero-banner__title">Blogs</h1>
        </div>

        <div
          className="blog-hero-banner__curve"
          aria-hidden="true"
        >
          <svg viewBox="0 0 1440 44" preserveAspectRatio="none">
            <path
              d="M0,12 Q720,44 1440,12 L1440,44 L0,44 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* BLOG CARDS */}
      <section className="blog-grid-section">
        <div className="aiscor-container">
          <div className="blog-grid">
            {posts.map((post, index) => {
              const cleanSlug = (post.slug || '')
                .replace(/^\/+/, '')
                .replace(/^blogs?\//, '');

              return (
                <article
                  key={post.id || cleanSlug || index}
                  className="blog-card"
                >
                  <Link
                    to={`/blog/${cleanSlug}`}
                    className="blog-card__link"
                  >
                    <div className="blog-card__image-wrap">
                      <img
                        src={post.image}
                        alt={post.alt || post.title}
                        className="blog-card__image"
                        loading="lazy"
                      />

                      <div
                        className="blog-card__image-overlay"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="blog-card__body">
                      <h3 className="blog-card__title">
                        {post.title}
                      </h3>

                      <p className="blog-card__excerpt">
                        {post.excerpt}
                      </p>

                      <span className="blog-card__read-more">
                        Read More
                      </span>

                      <div className="blog-card__meta">
                        <svg
                          className="blog-card__clock"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="9" />
                          <polyline points="12 7 12 12 15 14" />
                        </svg>

                        <time>
                          {post.date || 'September 24, 2026'}
                        </time>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* READY TO GROW CTA */}
      <section className="cta-grow-section">
        <div className="aiscor-container cta-grow__inner">
          <div className="cta-grow__left">
            <h2 className="cta-grow__heading">
              Ready to
              <span className="cta-grow__highlight">Grow?</span>
            </h2>

            <p className="cta-grow__description">
              Tell us what you need to build or improve and we'll get
              back to you as soon as we can.
            </p>
          </div>

          <div className="cta-grow__card">
            <div className="cta-grow__contact-block">
              <span className="cta-grow__label">Call Us</span>
              <a
                href="tel:+6589531551"
                className="cta-grow__value"
              >
                +65 8953 1551
              </a>
            </div>

            <div className="cta-grow__contact-block">
              <span className="cta-grow__label">Email</span>
              <a
                href="mailto:Info@aiscor.com"
                className="cta-grow__value"
              >
                Info@aiscor.com
              </a>
            </div>

            <button
              type="button"
              className="btn btn--orange cta-grow__btn"
              onClick={openQuote}
            >
              Get a Quote
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
