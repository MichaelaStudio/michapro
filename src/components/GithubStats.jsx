function GithubStats({ github }) {
  return (
    <section id="stats">
      <div className="container">
        <div className="section-title">GitHub Stats</div>
        <div className="stats-grid">
          {github.stats.map((item) => (
            <article key={item.label} className="github-card card">
              <h3>{item.label}</h3>
              <p>{item.value}</p>
            </article>
          ))}
        </div>
        <div className="github-card card" style={{ marginTop: "24px" }}>
          <h3>Repository progress</h3>
          <p>{github.description}</p>
          <div className="github-graph">
            {github.stats.map((item) => (
              <div key={item.label}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", color: "#c7d4ff" }}>
                  <span>{item.label}</span>
                  <span>{item.percent}%</span>
                </div>
                <div className="github-bar">
                  <div className="github-progress" style={{ width: `${item.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GithubStats;
