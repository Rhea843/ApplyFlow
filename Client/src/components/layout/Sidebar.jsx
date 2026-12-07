import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside>
     
      <nav>
        <div>
          <ul>
            <li>
              <NavLink to="/dashboard">Overview</NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/applications">Applications</NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/companies">Companies</NavLink>
            </li>
          </ul>
        </div>
        <div>
          <ul>
            <li>
              <NavLink to="/dashboard/settings">Settings</NavLink>
            </li>

            <li>
              <NavLink to="/logout">Logout</NavLink>
            </li>
          </ul>

          <div>
            <img src="https://via.placeholder.com/150" alt="User Avatar" />
            <div>
              <p>{user.name}</p>
              <p>{user.email}</p>
            </div>
          </div>
          
        </div>
     </nav>
     
    </aside>
  );
}

export default Sidebar;