function Landing() {
  return (
    <div>
      <section className="hero-section">
        <h1>Know exactly where you stand, every semester</h1>
        <p>SmartTrack turns your credit requirements into a clear visual roadmap.</p>
        <a href="/login">Get started free</a>
      </section>

      <section className="landing-stats">
        <div>
          <h2>124</h2>
          <p>Credits tracked</p>
        </div>
        <div>
          <h2>500+</h2>
          <p>Students using SmartTrack</p>
        </div>
        <div>
          <h2>98%</h2>
          <p>Graduation success rate</p>
        </div>
      </section>

      <section className="features-section">
        <h2>Everything you need to plan smarter</h2>
        <div>
          <h3>Credit Tracking</h3>
          <p>Automatically calculates completed and remaining credits across all baskets.</p>
        </div>
        <div>
          <h3>Semester Planner</h3>
          <p>Plan upcoming semesters and preview your credit load before registration</p>
        </div>
        <div>
          <h3>Basket Analysis</h3>
          <p>Visual breakdown of core, elective, and open elective basket progress.</p>
        </div>
        <div>
          <h3>Grade History</h3>
          <p>Semester by semester record of courses, grades, and earned credits.</p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to take control of your academics?</h2>
        <p>Join students who plan smarter with SmartTrack.</p>
        <a href="/login">Create your account</a>
      </section>
    </div>
  )
}

export default Landing