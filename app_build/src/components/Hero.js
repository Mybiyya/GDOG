import './Hero.css';

export default function Hero({ data }) {
  return (
    <section className="hero-section container">
      <div className="hero-content animate-fade-in">
        <h1 className="hero-title">
          Hi, I'm <span className="highlight">{data.name}</span>
        </h1>
        <h2 className="hero-role">{data.role}</h2>
        <p className="hero-description">{data.description}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">{data.cta1}</a>
          <a href="#contact" className="btn btn-outline">{data.cta2}</a>
        </div>
      </div>
    </section>
  );
}
