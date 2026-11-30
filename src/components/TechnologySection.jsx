
import { TECHNOLOGIES } from '../data.js';

export default function TechnologySection() {
  const scrollingTechnologies = [...TECHNOLOGIES, ...TECHNOLOGIES];

  return (
    <section
      className="tech-section"
      aria-label="Technologies and platforms"
    >
      <div className="tech-inner">

        {/* LEFT SIDE - TITLE */}
        <div className="tech-heading">
          <h2 className="tech-title">
            Technologies &amp; Platforms We Work With
          </h2>
        </div>

        {/* RIGHT SIDE - SCROLLING LOGOS */}
        <div className="tech-slider">
          <ul className="tech-logos">
            {scrollingTechnologies.map((t, index) => (
              <li key={`${t.name}-${index}`}>
                <img
                  src={t.img}
                  alt={t.name}
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
