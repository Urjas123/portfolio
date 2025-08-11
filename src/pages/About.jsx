export default function About() {
  return (
    <section className="about">
      <div className="container about-grid">
        <div className="about-photo">
          <img src="/Urja.jpeg" alt="Urja Shah" />
        </div>
        <div className="about-copy">
          <h2>About Me</h2>
          <p>👋 I’m a Computer Engineering student with a deep passion for building smart, scalable, and impactful tech solutions.</p>
          <p>💻 Full-stack web: React, Express, JavaScript, HTML/CSS, Bootstrap. DB: PostgreSQL.</p>
          <p>🧠 Programming: C, C++, Java, Python — I like efficient systems & problem-solving.</p>
          <p>📊 Data & BI: Excel (macros), Python (Pandas, Matplotlib), SQL — dashboards & insights.</p>
          <p>🤖 Recently built an AI-powered app blending intelligent features with clean UX.</p>
          <p>🚀 Open to internships, freelance, and collaborations in software, data/BI, and AI integration.</p>

          <div className="two-col">
            <div>
              <h4>Tech</h4>
              <ul>
                <li>React, Express, Node</li>
                <li>JavaScript, HTML, CSS, Bootstrap</li>
                <li>PostgreSQL, MongoDB basics</li>
                <li>Python, C/C++, Java</li>
              </ul>
            </div>
            <div>
              <h4>Data</h4>
              <ul>
                <li>Excel (pivot, macros)</li>
                <li>Pandas, Matplotlib</li>
                <li>SQL (joins, views)</li>
                <li>Dashboards & reporting</li>
              </ul>
            </div>
          </div>

          <p style={{marginTop:12}}>
            <a href="https://www.linkedin.com/in/urja-shah20" target="_blank" rel="noreferrer">LinkedIn</a> •
            <a href="https://github.com/Urjas123" target="_blank" rel="noreferrer"> GitHub</a>
          </p>
        </div>
      </div>
    </section>
  )
}
