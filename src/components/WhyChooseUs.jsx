
import { useState } from 'react';
import { WHY } from '../data.js';

export default function WhyChooseUs() {
  const [flipped, setFlipped] = useState([]);

  const toggleCard = (index) => {
    setFlipped((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="section why" id="why">
      <div className="container">
        <h2 className="h-xl center">
          Why Businesses <span>Choose Us?</span>
        </h2>

        <div className="why-grid">
          {WHY.map((item, i) => (
            <article
              className={`why-card ${flipped.includes(i) ? 'is-flipped' : ''}`}
              key={item.front}
              tabIndex={0}
              role="button"
              aria-label={`${item.front}. Click to flip card`}
              aria-pressed={flipped.includes(i)}
              onClick={() => toggleCard(i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleCard(i);
                }
              }}
            >
              <div className="why-card-inner">

                {/* FRONT */}
                <div className="why-card-face why-card-front">
                  <span className="why-num">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3>{item.front}</h3>
                </div>

                {/* BACK */}
                <div className="why-card-face why-card-back">
                  <span className="why-num">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p>{item.back}</p>
                </div>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
