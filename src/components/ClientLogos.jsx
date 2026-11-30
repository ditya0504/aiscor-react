
import { CLIENT_LOGOS } from '../data.js';

export default function ClientLogos() {
  // Duplicate logos for seamless infinite scrolling
  const scrollingLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="clients" aria-label="Trusted by businesses">
      <div className="container clients-inner">

        <h2 className="clients-title">
          Trusted by <span>Businesses</span>
        </h2>

        <div className="clients-slider">
          <ul className="clients-logos">
            {scrollingLogos.map((c, index) => (
              <li key={`${c.name}-${index}`}>
                <img
                  src={c.img}
                  alt={c.name}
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
