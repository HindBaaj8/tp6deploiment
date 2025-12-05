import { NavLink } from "react-router-dom";


export default function NavBar() {
  return (
    <nav>
      <ul>
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) =>
              isActive ? "active-link" : "inactive-link"
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink 
            to="/contact" 
            className={({ isActive }) =>
              isActive ? "active-link" : "inactive-link"
            }
          >
            Contact
          </NavLink>
        </li>

        <li>
          <NavLink to="/profile/:userId/:nom">Profile</NavLink>
        </li>
      </ul>
    </nav>
  );
}
