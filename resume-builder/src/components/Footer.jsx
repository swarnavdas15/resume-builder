import "../styles/homePage.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-left">
          <h2>Resume Builder</h2>
          <p>
            Create professional resumes easily and get hired faster.
          </p>
        </div>

        {/* CENTER */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Templates</li>
            <li>About</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="footer-links">
          <h3>Support</h3>
          <ul>
            <li>Help</li>
            <li>Privacy Policy</li>
            <li>Contact</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        © 2026 Resume Builder | All rights reserved
      </div>

    </footer>
  );
}