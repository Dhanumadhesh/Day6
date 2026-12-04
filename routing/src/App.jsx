// import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import Users from "./components/Users";

// import Home from "./application/Home";
// import About from "./application/About";
// import Courses from "./application/Courses";
// import Registration from "./application/Registration";
// import TotalRegistrations from "./application/TotalRegistrations";

// import "./App.css";

// function App() {
//   return (
//     <BrowserRouter>
//       <nav className="navbar">
//         <h2 className="logo">EduLearn<span>.</span></h2>


//         <div className="nav-links">
//           <NavLink to="/">Home</NavLink>
//           <NavLink to="/about">About</NavLink>
//           <NavLink to="/courses">Courses</NavLink>
//           <NavLink to="/registration">Registration</NavLink>
//           <NavLink to="/total-registrations">Registrations</NavLink>
//         </div>
//       </nav>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/courses" element={<Courses />} />
//         <Route path="/registration" element={<Registration />} />
//         <Route path="/total-registrations" element={<TotalRegistrations />} />
//       </Routes>

//       <footer>
//         <p>© 2026 EduLearn. All Rights Reserved.</p>
//       </footer>
//     </BrowserRouter>
//   );
// }

// export default App;

import StudentCard from "./components/StudentCard";
function App() {
  return (
    <div>
      <StudentCard />
    </div>
  );
}

export default App;