import { useEffect, useRef, useState } from 'react';
import { FileSearch, Users } from 'lucide-react';
import { STATS } from '../data.js';

function useCountUp(target, start, duration = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return undefined;
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / duration, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return n;
}

function Logo() {
  return (
    <svg width="46" height="38" viewBox="0 0 46 38" aria-hidden="true">
      <path d="M2 30 L24 4 L40 14 L16 34 Z" fill="#101D73" />
      <path d="M24 4 L44 22 L30 24 Z" fill="#101D73" opacity=".75" />
    </svg>
  );
}

function StatCard({ stat, featured, start }) {
  const n = useCountUp(stat.value, start);
  const Icon = stat.icon === 'search' ? FileSearch : stat.icon === 'users' ? Users : null;
  return (
    <div className={`stat-card ${featured ? 'is-featured' : ''}`}>
      <div className="stat-icon">{Icon ? <Icon size={46} strokeWidth={1.3} /> : <Logo />}</div>
      <div className="stat-value">
        {n}
        {stat.suffix}
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

export default function Statistics() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="stats-section" ref={ref} aria-label="Company statistics">
      <div className="container stats-grid">
        {STATS.map((s, i) => (
          <StatCard key={s.label} stat={s} featured={i === 0} start={seen} />
        ))}
      </div>
    </section>
  );
}
