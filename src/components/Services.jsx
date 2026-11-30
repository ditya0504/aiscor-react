
import { useEffect, useRef } from 'react';
import {
  Smartphone,
  AppWindow,
  MonitorCog,
  Globe
} from 'lucide-react';

import { SERVICES } from '../data.js';

const ICONS = {
  mobile: Smartphone,
  web: AppWindow,
  custom: MonitorCog,
  websites: Globe
};

export default function Services({ heading = true }) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;

    if (!track || SERVICES.length === 0) return;

    let frame;
    let previousTime = 0;
    let position = 0;
    let paused = false;
    let loopWidth = 0;

    const speed = 45;

    const calculateWidth = () => {
      const cards = track.children;

      if (cards.length <= SERVICES.length) return;

      // Width of the first complete set, including gaps
      const firstCard = cards[0];
      const lastCard = cards[SERVICES.length - 1];

      loopWidth =
        lastCard.offsetLeft +
        lastCard.offsetWidth -
        firstCard.offsetLeft;
    };

    const pauseScroll = () => {
      paused = true;
    };

    const resumeScroll = () => {
      paused = false;
      previousTime = 0;
    };

    const animate = (time) => {
      if (!paused && previousTime) {
        const distance = speed * (time - previousTime) / 1000;

        position += distance;

        if (loopWidth > 0 && position >= loopWidth) {
          position -= loopWidth;
        }

        track.style.transform = `translate3d(-${position}px, 0, 0)`;
      }

      previousTime = time;
      frame = requestAnimationFrame(animate);
    };

    calculateWidth();

    window.addEventListener('resize', calculateWidth);
    track.addEventListener('mouseenter', pauseScroll);
    track.addEventListener('mouseleave', resumeScroll);

    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', calculateWidth);
      track.removeEventListener('mouseenter', pauseScroll);
      track.removeEventListener('mouseleave', resumeScroll);
    };
  }, []);

  const scrollingServices = [...SERVICES, ...SERVICES, ...SERVICES];

  return (
    <section className="section services" id="services">
      <div className="container">

        {heading && (
          <div className="section-head center">
            <h2 className="h-xl">
              What AISCOR <span>Build</span>
            </h2>

            <p className="lead">
              Off-the-shelf software rarely fits how your business actually runs.
              We design and develop solutions around your goals.
            </p>
          </div>
        )}

        <div className="services-slider">
          <div className="services-track" ref={trackRef}>
            {scrollingServices.map((s, index) => {
              const Icon = ICONS[s.key];

              return (
                <article
                  className="service-card"
                  key={`${s.key}-${index}`}
                  aria-hidden={index >= SERVICES.length}
                >
                  <div className="service-icon">
                    {Icon && <Icon size={46} strokeWidth={1.4} />}
                  </div>

                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
