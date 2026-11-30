import { Fragment } from 'react';
import { PROCESS, TICKER } from '../data.js';

export default function Process() {
  const items = [...TICKER, ...TICKER];
  return (
    <section className="process" id="process">
      <div className="container">
        <div className="process-head">
          <div>
            <p className="eyebrow">YOUR SOFTWARE &amp; DIGITAL PARTNER</p>
            <h2 className="process-title">
              No black box. <span>Just a clear process.</span>
            </h2>
          </div>
          <p className="process-sub">
            Your input at every stage, regular check-ins and no surprises at launch.
          </p>
        </div>
        <div className="process-grid">
          {PROCESS.map((s) => (
            <article className="process-card" key={s.n}>
              <span className="process-num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="ticker" aria-label="Services">
        <div className="ticker-track">
          {items.map((t, i) => (
            <Fragment key={`${t}-${i}`}>
              <span>{t}</span>
              <span className="ticker-star" aria-hidden="true">✦</span>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
