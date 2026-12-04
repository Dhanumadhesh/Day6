import { useState } from "react";
import { Link } from "react-router-dom";

const courses = [
  {
    id: 1,
    name: "React JS",
    category: "Web Development",
    duration: "8 Weeks",
    level: "Beginner",
    icon: "⚛️",
    description: "Learn to build interactive user interfaces."
  },
  {
    id: 2,
    name: "Python Programming",
    category: "Programming",
    duration: "6 Weeks",
    level: "Beginner",
    icon: "🐍",
    description: "Learn Python programming from the basics."
  },
  {
    id: 3,
    name: "Java Programming",
    category: "Programming",
    duration: "10 Weeks",
    level: "Intermediate",
    icon: "☕",
    description: "Understand Java and object-oriented programming."
  },
  {
    id: 4,
    name: "UI/UX Design",
    category: "Design",
    duration: "5 Weeks",
    level: "Beginner",
    icon: "🎨",
    description: "Design attractive and user-friendly interfaces."
  },
  {
    id: 5,
    name: "Artificial Intelligence",
    category: "AI & ML",
    duration: "12 Weeks",
    level: "Intermediate",
    icon: "🤖",
    description: "Explore AI concepts and machine learning."
  },
  {
    id: 6,
    name: "Data Science",
    category: "AI & ML",
    duration: "10 Weeks",
    level: "Intermediate",
    icon: "📊",
    description: "Learn data analysis and visualization."
  }
];

function Courses() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    "Web Development",
    "Programming",
    "Design",
    "AI & ML"
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      category === "All" || course.category === category;

    const matchesSearch = course.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="section">
      <div className="page-heading">
        <span className="tag">EXPLORE AND LEARN</span>
        <h1>Our Popular Courses</h1>
        <p>Choose the right course to build your future.</p>
      </div>

      <input
        className="search-box"
        type="text"
        placeholder="🔍 Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filters">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "filter active" : "filter"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div className="course-card" key={course.id}>
              <div className="course-icon">{course.icon}</div>

              <span className="tag">{course.category}</span>

              <h2>{course.name}</h2>

              <p>{course.description}</p>

              <div className="course-meta">
                <span>⏳ {course.duration}</span>
                <span>📌 {course.level}</span>
              </div>

              <Link
                to="/registration"
                state={{ selectedCourse: course.name }}
                className="btn primary full-btn"
              >
                Enroll Now →
              </Link>
            </div>
          ))
        ) : (
          <p className="empty">No courses found!</p>
        )}
      </div>
    </section>
  );
}

export default Courses;