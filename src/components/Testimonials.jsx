
import {
  ChevronLeft,
  ChevronRight,
  Star,
  BadgeCheck
} from "lucide-react";

import { TESTIMONIALS } from "../data.js";
import { useCarousel, useVisibleCount } from "../hooks/useCarousel.js";
import { useState } from "react";

export default function Testimonials() {
  const visible = useVisibleCount(4, 2, 1);

  const {
    index,
    next,
    prev,
    pause,
    resume
  } = useCarousel(TESTIMONIALS.length, visible, 5000);

  const [expanded, setExpanded] = useState({});

  const step = 100 / visible;

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">

        <h2 className="h-xl center">
          What Our <span>Clients Say</span>
        </h2>

        <div
          className="carousel"
          onMouseEnter={pause}
          onMouseLeave={resume}
        >
          <button
            className="carousel-btn round left"
            onClick={prev}
            aria-label="Previous review"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="carousel-viewport">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${index * step}%)`
              }}
            >
              {TESTIMONIALS.map((t, i) => (
                <div
                  className="carousel-slide"
                  style={{ flex: `0 0 ${step}%` }}
                  key={i}
                >
                  <article className="review-card">

                    <div className="review-header">
                      <div className="review-user">
                        {t.photo ? (
                          <img src={t.photo} alt={t.name} />
                        ) : (
                          <div className="review-avatar">
                            {t.name?.charAt(0)}
                          </div>
                        )}

                        <div>
                          <strong>{t.name}</strong>
                          <small>{t.date}</small>
                        </div>
                      </div>

                      <span className="google-logo">G</span>
                    </div>

                    <div className="review-rating">
                      <span className="stars">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={18}
                            fill="currentColor"
                            strokeWidth={0}
                          />
                        ))}
                      </span>

                      <BadgeCheck
                        size={16}
                        className="verified"
                      />
                    </div>

                    <p className="review-text">
                      {expanded[i]
                        ? t.text
                        : `${t.text.slice(0, 125)}${t.text.length > 125 ? "..." : ""}`}
                    </p>

                    {t.text.length > 125 && (
                      <button
                        className="read-more"
                        onClick={() =>
                          setExpanded(prev => ({
                            ...prev,
                            [i]: !prev[i]
                          }))
                        }
                      >
                        {expanded[i] ? "Read less" : "Read more"}
                      </button>
                    )}

                    <div className="review-by">
                      Google Review
                    </div>

                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            className="carousel-btn round right"
            onClick={next}
            aria-label="Next review"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
