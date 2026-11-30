import { useQuote } from '../context/QuoteContext.jsx';

export default function Hero() {
  const { openQuote } = useQuote();

  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            YOUR SOFTWARE &amp; DIGITAL PARTNER
          </p>

          <h1 className="hero-title">
            Empowering Businesses Through Digital Innovation
          </h1>

          <button
            type="button"
            className="btn btn-orange hero-btn"
            onClick={openQuote}
          >
            Get a Quote
          </button>
        </div>

        <div className="hero-art">
          <img
            src={`${import.meta.env.BASE_URL}images/lets-talk.webp`}
            alt="AISCOR team discussing a project with a client"
            width="1024"
            height="865"
          />
        </div>
      </div>
    </section>
  );
}