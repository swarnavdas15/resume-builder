import "../styles/homePage.css";

export default function Templates() {
  return (
    <section className="templates">

      <h2>Resume Templates</h2>

      <div className="template-container">

        {/* TEMPLATE CARD */}
        <div className="template-card">
          <div className="resume-preview">

            {/* LEFT SIDEBAR */}
            <div className="sidebar"></div>

            {/* RIGHT CONTENT */}
            <div className="content">
              <div className="line big"></div>
              <div className="line"></div>
              <div className="line"></div>

              <div className="line big"></div>
              <div className="line"></div>
            </div>

          </div>

          <button className="use-btn">Use Template</button>
        </div>

        {/* Duplicate cards */}
        <div className="template-card">
          <div className="resume-preview light">
            <div className="content full">
              <div className="line big"></div>
              <div className="line"></div>
              <div className="line"></div>
            </div>
          </div>
          <button className="use-btn">Use Template</button>
        </div>

      </div>

    </section>
  );
}