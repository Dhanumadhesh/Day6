import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Registration() {
  const location = useLocation();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState(
    location.state?.selectedCourse || ""
  );

  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim().length < 3) {
      setMessage("Name must contain at least 3 characters.");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!course) {
      setMessage("Please select a course.");
      return;
    }

    const registrations = JSON.parse(
      localStorage.getItem("registrations") || "[]"
    );

    const duplicate = registrations.some(
      (student) => student.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (duplicate) {
      setMessage("This email is already registered!");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      phone,
      course
    };

    registrations.push(newStudent);

    localStorage.setItem(
      "registrations",
      JSON.stringify(registrations)
    );

    window.dispatchEvent(new Event("registrationsUpdated"));

    setMessage("Registration successful! 🎉");

    setName("");
    setEmail("");
    setPhone("");
    setCourse("");

    setTimeout(() => {
      navigate("/total-registrations");
    }, 1200);
  };

  return (
    <section className="registration-section">
      <div className="registration-card">
        <span className="tag">JOIN OUR LEARNING COMMUNITY</span>

        <h1>Student Registration</h1>

        <p>Fill in your details to enroll in a course.</p>

        {message && (
          <div className="message">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={3}
          />

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Phone Number</label>

          <input
            type="tel"
            placeholder="Enter 10-digit phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            maxLength={10}
          />

          <label>Select Course</label>

          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          >
            <option value="">Choose a course</option>
            <option value="React JS">React JS</option>
            <option value="Python Programming">Python Programming</option>
            <option value="Java Programming">Java Programming</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Artificial Intelligence">
              Artificial Intelligence
            </option>
            <option value="Data Science">Data Science</option>
          </select>

          <button type="submit" className="submit-btn">
            Complete Registration →
          </button>
        </form>
      </div>
    </section>
  );
}

export default Registration;