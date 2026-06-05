function Education({ education }) {
  return (
    <section id="education">
      <div className="container">
        <div className="section-title">Education</div>
        <div className="education-grid">
          <article className="education-card card">
            <div className="education-item">
              <div className="education-label">🎓</div>
              <div className="education-meta">
                <strong>{education.school}</strong>
                <span>{education.degree}</span>
                <span>{education.period}</span>
              </div>
            </div>
            <div className="panel-card">
              <ul className="about-list">
                {education.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Education;
