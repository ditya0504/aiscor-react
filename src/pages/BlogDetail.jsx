import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuote } from '../context/QuoteContext.jsx';
import * as AllData from '../data.js';
import '../styles/BlogDetail.css';

const defaultBlog = {
  id: 1,
  slug: 'why-singapore-businesses-need-a-professional-website-in-2026',
  title: 'Why Singapore Businesses Need a Professional Website in 2026',
  author: 'Aiscor sg',
  date: 'September 24, 2026',
  image: '/images/singapore-marina-bay.webp',
  alt: 'Singapore Marina Bay skyline',
  sections: [
    {
      paragraphs: [
        "In today's digital-first business environment, your website is often the first interaction potential customers have with your brand. A professional website helps build credibility, attract customers, and support business growth.",
      ],
    },
    {
      heading: '1. Build Trust With Potential Customers',
      paragraphs: [
        'A clean and modern website immediately signals professionalism. Visitors should quickly understand what your business does and how to contact you.',
      ],
      bullets: [
        'What your business does',
        'Your services and solutions',
        'Your experience and credentials',
        'Past projects or client results',
        'Easy ways to contact your business',
      ],
    },
    {
      heading: '2. Improve Visibility on Search Engines',
      paragraphs: [
        'An SEO-friendly website helps search engines understand your business and makes it easier for potential customers to find your services online.',
      ],
    },
    {
      heading: '3. Make Your Business Available 24/7',
      paragraphs: [
        'Your website allows visitors to explore your services and submit enquiries even outside your regular business hours.',
      ],
    },
    {
      heading: '4. Mobile-Friendly Design Matters',
      paragraphs: [
        'A responsive website provides a smooth experience across smartphones, tablets, laptops, and desktop screens.',
      ],
    },
    {
      heading: '5. Turn Visitors Into Inquiries',
      paragraphs: [
        'Clear calls to action, contact forms, and WhatsApp buttons help turn website visitors into real business enquiries.',
      ],
    },
    {
      heading: '6. Support Your Digital Marketing',
      paragraphs: [
        'Your website is the central hub for SEO, Google Ads, social media marketing, email marketing, and other digital campaigns.',
      ],
    },
    {
      heading: '7. Keep Your Business Competitive',
      paragraphs: [
        'An updated, fast, and reliable website helps your business remain relevant and competitive.',
      ],
    },
    {
      subHeading: 'What Makes a Good Business Website?',
      paragraphs: [
        'A successful business website typically includes:',
      ],
      bullets: [
        'Clean, modern layout',
        'Mobile-responsive design',
        'Fast loading performance',
        'Clear service descriptions',
        'Strong calls to action',
        'SEO-ready structure',
        'Easy navigation',
        'Security and reliability',
      ],
    },
    {
      subHeading: 'Build a Website That Supports Business Growth',
      paragraphs: [
        'At AISCOR, we help businesses build modern, high-performing websites designed for usability, visibility, and growth.',
        'Contact our team to discuss your project and discover how a stronger online presence can support your business.',
      ],
    },
  ],
};

function normalizeSlug(value = '') {
  return value.replace(/^\/+/, '').replace(/^blogs?\//, '');
}

export default function BlogDetail() {
  const { slug } = useParams();
  const { openQuote } = useQuote();
  const [copied, setCopied] = useState(false);

  const cleanParamSlug = normalizeSlug(slug || '');
  const allBlogs =
    AllData.blogsData || AllData.blogPosts || [defaultBlog];

  const blog =
    allBlogs.find((item) => normalizeSlug(item.slug || '') === cleanParamSlug) ||
    (normalizeSlug(defaultBlog.slug) === cleanParamSlug ? defaultBlog : null);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'auto',
    });
  }, [cleanParamSlug]);

  if (!blog) {
    return (
      <div
        className="blog-detail-page"
        style={{
          padding: '100px 20px',
          textAlign: 'center',
        }}
      >
        <h2>Blog Not Found</h2>

        <Link
          to="/blog"
          style={{
            color: '#e87a24',
            marginTop: '12px',
            display: 'inline-block',
          }}
        >
          ← Back to Blogs
        </Link>
      </div>
    );
  }

  const rawUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : '';

  const pageUrl = encodeURIComponent(rawUrl);
  const pageTitle = encodeURIComponent(blog.title);

  const handleCopyLink = async () => {
    if (!navigator.clipboard || !rawUrl) return;

    try {
      await navigator.clipboard.writeText(rawUrl);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error('Could not copy link:', error);
    }
  };

  const handleNativeShare = () => {
    if (navigator.share && rawUrl) {
      navigator.share({
        title: blog.title,
        url: rawUrl,
      }).catch(() => {});
    } else {
      handleCopyLink();
    }
  };

  return (
    <div className="blog-detail-page">

      {/* ARTICLE */}
      <section className="blog-detail-section">
        <div className="blog-detail-container">
          <nav className="blog-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="blog-breadcrumb__link">
              Home
            </Link>
            <span className="blog-breadcrumb__separator" aria-hidden="true">
              »
            </span>
            <Link to="/blog" className="blog-breadcrumb__link">
              Blogs
            </Link>
            <span className="blog-breadcrumb__separator" aria-hidden="true">
              »
            </span>
            <span className="blog-breadcrumb__current">
              {blog.title}
            </span>
          </nav>

          <article className="blog-article-card">

            <h1 className="blog-article-card__title">
              {blog.title}
            </h1>

            {/* AUTHOR AND DATE */}
            <div className="blog-article-card__meta">
              <span>By {blog.author || 'Aiscor sg'}</span>
              <span className="meta-slash">/</span>
              <time>{blog.date || 'September 24, 2026'}</time>
            </div>

            {/* SOCIAL SHARING */}
            <div
              className="blog-article-card__share"
              aria-label="Share this post"
            >
              <a
                href={`https://api.whatsapp.com/send?text=${pageTitle}%20${pageUrl}`}
                target="_blank"
                rel="noreferrer"
                className="share-btn share-btn--whatsapp"
                aria-label="Share on WhatsApp"
              >
                WhatsApp
              </a>

              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`}
                target="_blank"
                rel="noreferrer"
                className="share-btn share-btn--linkedin"
                aria-label="Share on LinkedIn"
              >
                LinkedIn
              </a>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`}
                target="_blank"
                rel="noreferrer"
                className="share-btn share-btn--facebook"
                aria-label="Share on Facebook"
              >
                Facebook
              </a>

              <a
                href={`https://twitter.com/intent/tweet?url=${pageUrl}&text=${pageTitle}`}
                target="_blank"
                rel="noreferrer"
                className="share-btn share-btn--x"
                aria-label="Share on X"
              >
                X
              </a>

              <a
                href={`mailto:?subject=${pageTitle}&body=${pageUrl}`}
                className="share-btn share-btn--email"
                aria-label="Share via Email"
              >
                Email
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="share-btn share-btn--copy"
                aria-label="Copy link"
                title={copied ? 'Link copied!' : 'Copy link'}
              >
                {copied ? 'Copied!' : 'Copy Link'}
              </button>

              <button
                type="button"
                onClick={handleNativeShare}
                className="share-btn share-btn--plus"
                aria-label="More share options"
                title="Share"
              >
                +
              </button>
            </div>

            {/* HERO IMAGE */}
            <div className="blog-article-card__hero-img">
              <img
                src={blog.image}
                alt={blog.alt || blog.title}
              />
            </div>

            {/* ARTICLE CONTENT */}
            <div className="blog-article-card__content">
              {blog.sections?.map((sec, idx) => (
                <div
                  key={idx}
                  className="blog-article-section-block"
                >
                  {sec.heading && (
                    <h2>{sec.heading}</h2>
                  )}

                  {sec.subHeading && (
                    <h3>{sec.subHeading}</h3>
                  )}

                  {sec.paragraphs?.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}

                  {sec.bullets && (
                    <ul>
                      {sec.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {sec.afterParagraphs?.map((paragraph, aIdx) => (
                    <p key={aIdx}>{paragraph}</p>
                  ))}
                </div>
              ))}
            </div>

          </article>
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