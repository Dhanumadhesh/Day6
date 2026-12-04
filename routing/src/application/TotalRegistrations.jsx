import { useEffect, useState } from "react";

function TotalRegistrations() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const loadStudents = () => {
    const data = JSON.parse(
      localStorage.getItem("registrations") || "[]"
    );

    setStudents(data);
  };

  useEffect(() => {
    loadStudents();

    window.addEventListener("storage", loadStudents);
    window.addEventListener("registrationsUpdated", loadStudents);

    return () => {
      window.removeEventListener("storage", loadStudents);
      window.removeEventListener("registrationsUpdated", loadStudents);
    };
  }, []);

  const deleteStudent = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this registration?"
    );

    if (!confirmDelete) return;

    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    localStorage.setItem(
      "registrations",
      JSON.stringify(updatedStudents)
    );

    setStudents(updatedStudents);

    window.dispatchEvent(new Event("registrationsUpdated"));
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section className="section">
      <div className="page-heading">
        <span className="tag">STUDENT DASHBOARD</span>
        <h1>Total Registrations</h1>
        <p>View and manage all registered students.</p>
      </div>

      <div className="count-card">
        <p>Total Registered Students</p>
        <h1>{students.length}</h1>
        <span>🎓 Students enrolled in EduLearn</span>
      </div>

      <div className="dashboard-heading">
        <h2>Registered Students</h2>

        <input
          className="search-box"
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredStudents.length > 0 ? (
        <div className="student-list">
          {filteredStudents.map((student) => (
            <div className="student-card" key={student.id}>
              <div className="student-info">
                <div className="avatar">
                  {student.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3>{student.name}</h3>
                  <p>📧 {student.email}</p>
                  <p>📱 {student.phone}</p>
                  <span className="course-label">
                    {student.course}
                  </span>
                </div>
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteStudent(student.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No registrations found!</h2>
          <p>Students will appear here after registering.</p>
        </div>
      )}
    </section>
  );
}

export default TotalRegistrations;