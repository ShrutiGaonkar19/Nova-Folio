import './Landing.css'

function Landing({ onStart }) {
  const handleStart = () => {
    if (onStart) onStart()
  }

  const scrollToId = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <main className="landing">
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <div className="landing-logo">NovaFolio</div>
          <nav className="landing-nav-links">
            <button type="button" onClick={() => scrollToId('home')}>
              Home
            </button>
            <button type="button" onClick={() => scrollToId('about')}>
              About
            </button>
            <button type="button" onClick={() => scrollToId('templates')}>
              Templates
            </button>
            <button type="button" onClick={() => scrollToId('contact')}>
              Contact
            </button>
          </nav>
          <button type="button" className="secondary-button landing-cta" onClick={handleStart}>
            Get Started
          </button>
        </div>
      </header>

      <section id="home" className="hero">
        <span className="badge">NOVA FOLIO</span>
        <h1 className="hero-title">Build a standout portfolio in minutes</h1>
        <p className="hero-subtitle">
          Create a professional student portfolio without coding. Designed for placements and internships.
        </p>
        <div className="hero-actions">
          <button className="primary-button" onClick={handleStart}>
            Create Portfolio
          </button>
          <p className="helper-text">You can customize everything later.</p>
        </div>
      </section>

      <section id="about" className="landing-section">
        <h2 className="landing-section-title">Why NovaFolio</h2>
        <p className="landing-section-text">
          NovaFolio helps students turn their projects, internships, and achievements into a polished
          digital portfolio that looks great on any device.
        </p>
      </section>

      <section id="templates" className="landing-section landing-templates">
        <h2 className="landing-section-title">Templates</h2>
        <div className="landing-template-grid">
          <article className="landing-template-card">
            <h3>Minimalist</h3>
            <p>Clean, resume-inspired layout for campus placements and professional profiles.</p>
          </article>
          <article className="landing-template-card">
            <h3>Tech-Focus</h3>
            <p>Highlight your GitHub, skills, and deployed projects for software and data roles.</p>
          </article>
          <article className="landing-template-card">
            <h3>Creative</h3>
            <p>Bold visuals and storytelling for designers, product thinkers, and creatives.</p>
          </article>
        </div>
      </section>

      <section id="contact" className="landing-section landing-contact">
        <h2 className="landing-section-title">Contact</h2>
        <p className="landing-section-text">
          Ready to build your NovaFolio? Start with a template, add your work, and export a shareable
          portfolio in minutes.
        </p>
      </section>
    </main>
  )
}

export default Landing
