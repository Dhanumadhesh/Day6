import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <span className="tag">LEARN • GROW • SUCCEED</span>

          <h1>
            Unlock Your Potential With <span>EduLearn</span>
          </h1>

          <p>
            Discover new skills, learn from experts and build
            your future with our professional courses.
          </p>

          <div className="hero-buttons">
            <Link to="/courses" className="btn primary">
              Explore Courses
            </Link>

            <Link to="/registration" className="btn secondary">
              Register Now
            </Link>
          </div>
        </div>
      </section>

      <section className="stats">
        <div>
          <h2>20+</h2>
          <p>Courses</p>
        </div>

        <div>
          <h2>500+</h2>
          <p>Students</p>
        </div>

        <div>
          <h2>15+</h2>
          <p>Expert Mentors</p>
        </div>

        <div>
          <h2>95%</h2>
          <p>Satisfaction</p>
        </div>
      </section>

      <section className="section">
        <h2>Why Choose EduLearn?</h2>

        <div className="card-grid">
          <div className="info-card">
            <h3>📚 Quality Courses</h3>
            <p>Learn practical skills through structured courses.</p>
          </div>

          <div className="info-card">
            <h3>👨‍🏫 Expert Mentors</h3>
            <p>Get guidance from experienced instructors.</p>
          </div>

          <div className="info-card">
            <h3>🚀 Career Growth</h3>
            <p>Improve your skills and prepare for your career.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;