import './Projects.css';

export default function Projects({ data }) {
  return (
    <section id="projects" className="section container">
      <h2 className="section-title">Selected Works</h2>
      <div className="projects-grid">
        {data.map(project => (
          <div key={project.id} className="project-card glass-card">
            <div className="project-image-wrapper">
              <img src={project.image} alt={project.title} className="project-image" />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-tag">{t}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Demo</a>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">Source Code</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
