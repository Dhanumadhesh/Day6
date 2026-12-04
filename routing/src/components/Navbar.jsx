import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav aria-label="Primary navigation">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/courses">Courses</NavLink>
      <NavLink to="/registration">Registration</NavLink>
      <NavLink to="/registrations">Total Registrations</NavLink>
    </nav>
  )
}

export default Navbar