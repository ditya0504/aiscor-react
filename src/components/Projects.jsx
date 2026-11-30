import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS } from '../data.js';
import { useCarousel, useVisibleCount } from '../hooks/useCarousel.js';

export default function Projects() {
  const visible = useVisibleCount(3, 2, 1);
  const { index, next, prev, pause, resume } = useCarousel(PROJECTS.length, visible, 6000);
  const step = 100 / visible;

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <h2 className="h-xl center">
          Projects <span>We Served</span>
        </h2>
        <div className="carousel" onMouseEnter={pause} onMouseLeave={resume}>
          <button type="button" className="carousel-btn left" onClick={prev} aria-label="Previous project">
            <ChevronLeft size={22} />
          </button>
          <div className="carousel-viewport">
            <div className="carousel-track" style={{ transform: `translateX(-${index * step}%)` }}>
              {PROJECTS.map((p) => (
                <div className="carousel-slide" style={{ flex: `0 0 ${step}%` }} key={p.name}>
                  <article className="project-card">
                    <img src={p.img} alt={`${p.name} website preview`} loading="lazy" />
                    <div className="project-body">
                      <h3>{p.name}</h3>
                      <p>{p.text}</p>
                      <a href={p.url} target="_blank" rel="noreferrer" className="visit-link">
                        Visit Website
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
          <button type="button" className="carousel-btn right" onClick={next} aria-label="Next project">
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
