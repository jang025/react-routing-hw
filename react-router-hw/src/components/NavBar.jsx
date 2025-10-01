import { NavLink } from "react-router";
const NavBar = () => {
  return (
    <nav>
      <ul>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/mailboxes">Mailboxes</NavLink>
        </li>
        <li>
          <NavLink to="/new-mailbox">New mailbox</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
