import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/homePage.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="logo">
        <Link to="/">Resume Builder</Link>
      </div>

      {/* MENU ICON (Mobile) */}
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* NAV LINKS */}
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li>Resume</li>
        <li><Link to="/templates">Template</Link></li>
        <li><Link to="/about">About</Link></li>
        <li className="login">
          <Link to="/login">Log in</Link>
        </li>
        <li className="signup">Sign up</li>
      </ul>

    </nav>
  );
}