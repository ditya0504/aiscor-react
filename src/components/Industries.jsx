
import {
  Monitor,
  HeartPulse,
  GraduationCap,
  Landmark,
  ShoppingCart,
  Plane,
  Building2,
  UtensilsCrossed,
  Factory,
  Briefcase,
  Rocket,
} from 'lucide-react';

import { INDUSTRIES } from '../data.js';

const MAP = {
  Monitor,
  HeartPulse,
  GraduationCap,
  Landmark,
  ShoppingCart,
  Plane,
  Building2,
  UtensilsCrossed,
  Factory,
  Briefcase,
  Rocket,
};

// Honeycomb rows: 3 / 4 / 4
const ROWS = [
  INDUSTRIES.slice(0, 3),
  INDUSTRIES.slice(3, 7),
  INDUSTRIES.slice(7, 11),
];

export default function Industries() {
  return (
    <section className="section industries" id="industries">
      <div className="industries-inner">

        <div className="industries-copy">
          <h2 className="h-xl">
            Industries We <span>Empower</span> Through Technology
          </h2>

          <p>
            AISCOR partners with startups, small and medium-sized businesses,
            and enterprises across diverse industries. We combine website
            development, digital marketing, SEO, and innovative technology
            solutions to help businesses improve operations, strengthen their
            digital presence, and achieve sustainable growth.
          </p>
        </div>

        <div className="hex-grid" role="list">
          {ROWS.map((row, r) => (
            <div
              className={`hex-row ${row.length === 3 ? 'is-short' : ''}`}
              key={r}
            >
              {row.map((ind) => {
                const Icon = MAP[ind.icon];

                return (
                  <div className="hex" role="listitem" key={ind.name}>
                    <div className="hex-inner">
                      <Icon size={30} strokeWidth={1.6} />
                      <span>{ind.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
