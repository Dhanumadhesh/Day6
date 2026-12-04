import { Link } from "react-router-dom";

function About() {
  return (
    <section className="section">
      <div className="about-banner">
        <span className="tag">ABOUT OUR PLATFORM</span>
        <h1>Learn Today, Lead Tomorrow!</h1>

        <p>
          EduLearn is an online learning platform designed to
          help students develop technical and professional skills.
        </p>
      </div>

      <div className="card-grid">
        <div className="info-card">
          <h2>🎯 Our Mission</h2>
          <p>
            To make quality education accessible and affordable
            for every student.
          </p>
        </div>

        <div className="info-card">
          <h2>🌟 Our Vision</h2>
          <p>
            To create a community of skilled learners who are
            ready to succeed in the digital world.
          </p>
        </div>
      </div>

      <div className="about-details">
        <h2>What Makes Us Different?</h2>

        <ul>
          <li>Interactive learning experience</li>
          <li>Industry-relevant courses</li>
          <li>Flexible learning opportunities</li>
          <li>Practical knowledge and skill development</li>
          <li>Student-focused learning environment</li>
        </ul>

        <Link to="/courses" className="btn primary">
          Discover Our Courses
        </Link>
      </div>
    </section>
  );
}

export default About;