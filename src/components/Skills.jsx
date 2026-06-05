function Skills({ skills }) {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-title">Skills</div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <article key={skill.name} className="skill-card card">
              <div className="skill-header">
                <h3>{skill.name}</h3>
                <span className="skill-percentage">{skill.proficiency}%</span>
              </div>
              <p className="skill-description">{skill.description}</p>
              <div className="skill-bar">
                <div 
                  className="skill-progress" 
                  style={{ width: `${skill.proficiency}%` }}
                ></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
