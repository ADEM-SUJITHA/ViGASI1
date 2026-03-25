export default function CTA() {
  function handleAnchor(e, href) {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="cta-section fade-in">
      <h2>Ready to <span className="gradient-text">Transform</span> Your Business?</h2>
      <p>Join thousands of enterprises already powered by VIGASI Super Intelligence.</p>
      <div className="cta-btns">
        <button className="btn-cta-primary" onClick={e => handleAnchor(e, '#contact')}>
          Contact Us →
        </button>
        <button className="btn-cta-secondary" onClick={e => handleAnchor(e, '#values')}>
          Explore Products
        </button>
      </div>
    </div>
  )
}
