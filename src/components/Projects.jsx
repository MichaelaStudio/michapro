function Projects({ projects }) {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-title">Projects</div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-footer">
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <a href={project.link}>Explore</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
