export default function PageHero({ eyebrow, title, accent, text }) {
  return (
    <section className="page-hero">
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="h-xxl">
          {title} {accent && <span>{accent}</span>}
        </h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </section>
  );
}
