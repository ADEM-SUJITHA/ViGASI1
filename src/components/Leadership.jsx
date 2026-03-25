const leaders = [
  {
    img: '/images/leader_ceo.png',
    alt: 'CEO',
    name: 'Arjun Vikram',
    role: 'Chief Executive Officer',
    roleColor: 'var(--accent-cyan)',
    desc: '20+ years of enterprise technology leadership. Previously scaled three Fortune 500 tech divisions globally.',
    circleStyle: {},
  },
  {
    img: '/images/leader_cto.png',
    alt: 'CTO',
    name: 'Dr. Priya Nair',
    role: 'Chief Technology Officer',
    roleColor: 'var(--accent-purple)',
    desc: 'PhD in AI Systems, MIT. Architect of VIGASI CoreAI and pioneer of autonomous enterprise intelligence.',
    circleStyle: { borderColor: 'rgba(139,92,246,0.6)', boxShadow: '0 0 28px rgba(139,92,246,0.45)' },
  },
  {
    img: '/images/leader_coo.png',
    alt: 'COO',
    name: 'Marcus Chen',
    role: 'Chief Operating Officer',
    roleColor: 'var(--accent-cyan)',
    desc: 'Global operations strategist with a 25-year track record of scaling enterprise platforms across 40+ markets.',
    circleStyle: { borderColor: 'rgba(6,182,212,0.6)', boxShadow: '0 0 28px rgba(6,182,212,0.4)' },
  },
]

// Duplicate for seamless infinite scroll
const allLeaders = [...leaders, ...leaders]

function imgFallback(e, alt) {
  const grad = alt === 'CEO'
    ? 'linear-gradient(135deg,#0d1b4b,#1e3a8a)'
    : alt === 'CTO'
    ? 'linear-gradient(135deg,#0d1b4b,#4c1d95)'
    : 'linear-gradient(135deg,#0d1b4b,#0e7490)'
  e.currentTarget.parentElement.style.background = grad
  e.currentTarget.style.display = 'none'
}

export default function Leadership() {
  return (
    <section id="leadership">
      <div className="container">
        <div className="section-header">
          <div className="section-badge fade-in">Leadership</div>
          <h2 className="section-title fade-in fade-in-delay-1">
            Visionary <span className="gradient-text">Leaders</span>
          </h2>
          <p className="section-sub fade-in fade-in-delay-2">
            The minds architecting the future of enterprise intelligence.
          </p>
        </div>
      </div>

      <div className="leaders-scroll-outer" id="leadersOuter">
        <div className="leaders-fade-left" />
        <div className="leaders-fade-right" />
        <div className="leaders-track" id="leadersTrack">
          {allLeaders.map((leader, i) => (
            <div className="leader-card" key={i}>
              <div className="leader-img-circle" style={leader.circleStyle}>
                <img
                  src={leader.img}
                  alt={leader.alt}
                  onError={e => imgFallback(e, leader.alt)}
                />
              </div>
              <div className="leader-info">
                <h3>{leader.name}</h3>
                <div className="leader-role" style={{ color: leader.roleColor }}>{leader.role}</div>
                <p>{leader.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
