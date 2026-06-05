function About({ about }) {
  return (
    <section id="about">
      <div className="container">
        <div className="section-title">About</div>
        <div className="about-grid">
          <div className="panel-card card">
            <h2>Professional introduction</h2>
            <p>{about.description}</p>
            <ul className="about-list">
              {about.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="panel-card card">
            <h3>Academic profile</h3>
            <p>
              <strong>University:</strong> {about.university}
            </p>
            <p>
              <strong>Email:</strong> <a href={`mailto:${about.email}`}>{about.email}</a>
            </p>
            <p>
              <strong>GitHub:</strong> <a href={about.github} target="_blank" rel="noreferrer">
                MichaelaStudio
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
