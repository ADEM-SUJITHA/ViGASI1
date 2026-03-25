const FALLBACK = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='520'%3E%3Crect width='100%25' height='100%25' fill='%23060f2a'/%3E%3Ctext x='50%25' y='45%25' font-family='Inter,sans-serif' font-size='48' fill='%232563eb' text-anchor='middle' dominant-baseline='middle'%3E%F0%9F%8F%A2%3C/text%3E%3Ctext x='50%25' y='62%25' font-family='Inter,sans-serif' font-size='22' fill='%238ca0c8' text-anchor='middle'%3EVIGASI Global HQ%3C/text%3E%3C/svg%3E`

export default function HeroImage() {
  return (
    <div className="hero-image-section">
      <div className="hero-image-wrap fade-in">
        <img
          src="/images/hero_banner.png"
          alt="VIGASI Corporate Workspace"
          id="heroBanner"
          onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK }}
        />
        <div className="hero-image-overlay" />
      </div>
    </div>
  )
}
