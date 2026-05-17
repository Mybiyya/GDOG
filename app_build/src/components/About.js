import './About.css';

export default function About({ data }) {
  return (
    <section id="about" className="section container">
      <h2 className="section-title">About Me</h2>
      <div className="about-grid">
        <div className="about-bio glass-card">
          <p>{data.bio}</p>
        </div>
        <div className="about-skills">
          {data.skills.map((skillGroup, idx) => (
            <div key={idx} className="skill-group glass-card">
              <h3>{skillGroup.category}</h3>
              <div className="skill-tags">
                {skillGroup.items.map((skill, i) => (
                  <span key={i} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
