export default function Hero() {
  function handleAnchor(e, href) {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-badge fade-in">✦ About VIGASI</div>
        <h1 className="fade-in fade-in-delay-1">
          We Are the <span className="gradient-text">Future of<br />Enterprise</span>
        </h1>
        <p className="fade-in fade-in-delay-2">
          VIGASI is a global technology company on a mission to infuse Super Intelligence
          into every industry we touch — Finance, IT, Medical, and Semiconductor Technology.
        </p>
        <div className="hero-cta fade-in fade-in-delay-3">
          <button className="btn-hero-primary" onClick={e => handleAnchor(e, '#contact')}>
            Get Started →
          </button>
          <button className="btn-secondary" onClick={e => handleAnchor(e, '#values')}>
            Explore Products
          </button>
        </div>
      </div>
    </section>
  )
}
