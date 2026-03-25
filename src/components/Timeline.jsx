const milestones = [
  {
    year: '2019',
    title: 'Company Founded',
    desc: 'VIGASI was established with a vision to revolutionize enterprise technology across multiple high-growth industries.',
    dotStyle: {},
    cardStyle: {},
    yearStyle: {},
  },
  {
    year: '2020',
    title: 'Finance Platform Launch',
    desc: 'Launched our flagship AI-powered financial management platform, outperforming traditional accounting software.',
    dotStyle: { background: 'var(--accent-cyan)', boxShadow: '0 0 16px var(--accent-glow-cyan),0 0 32px var(--accent-glow-cyan)' },
    cardStyle: {},
    yearStyle: {},
  },
  {
    year: '2021',
    title: 'Medical Division',
    desc: 'Entered the healthcare space with AI diagnostic tools, partnering with leading hospitals across three continents.',
    dotStyle: { background: 'var(--accent-purple)', boxShadow: '0 0 16px var(--accent-glow-purple),0 0 32px var(--accent-glow-purple)' },
    cardStyle: {},
    yearStyle: {},
  },
  {
    year: '2022',
    title: 'Global Expansion',
    desc: 'Opened offices in 12 countries, scaling to serve enterprise clients across Europe, Asia, and the Americas.',
    dotStyle: { background: 'var(--accent-cyan)', boxShadow: '0 0 16px var(--accent-glow-cyan),0 0 32px var(--accent-glow-cyan)' },
    cardStyle: {},
    yearStyle: {},
  },
  {
    year: '2023',
    title: 'Semiconductor Division',
    desc: 'Launched our proprietary AI chip design division, pushing the boundaries of hardware intelligence.',
    dotStyle: {},
    cardStyle: {},
    yearStyle: {},
  },
  {
    year: '2024',
    title: 'AI Supremacy',
    desc: 'Released VIGASI CoreAI — our unified intelligence platform, setting industry benchmarks in autonomous enterprise systems.',
    dotStyle: { background: 'var(--accent-purple)', boxShadow: '0 0 16px var(--accent-glow-purple),0 0 32px var(--accent-glow-purple)' },
    cardStyle: {},
    yearStyle: {},
  },
  {
    year: '2026',
    title: 'The Future ✦',
    desc: 'VIGASI becomes the world\'s first Omniscient Enterprise Platform — where every business runs on VIGASI intelligence.',
    dotStyle: { background: 'linear-gradient(135deg,#2563eb,#8b5cf6)', boxShadow: '0 0 24px rgba(139,92,246,0.6),0 0 48px rgba(37,99,235,0.4)' },
    cardStyle: { borderColor: 'rgba(139,92,246,0.4)', boxShadow: '0 0 30px rgba(139,92,246,0.15)' },
    yearStyle: { color: 'var(--accent-purple)' },
  },
]

export default function Timeline() {
  return (
    <section id="timeline">
      <div className="container">
        <div className="section-header">
          <div className="section-badge fade-in">Our Journey</div>
          <h2 className="section-title fade-in fade-in-delay-1">
            Milestones &amp; <span className="gradient-text">Roadmap</span>
          </h2>
          <p className="section-sub fade-in fade-in-delay-2">
            From a single idea to a global powerhouse — our story in milestones.
          </p>
        </div>
        <div className="timeline-wrap">
          <div className="timeline-line" />
          {milestones.map((m, i) => (
            <div
              key={m.year}
              className={`timeline-item fade-in${i % 3 === 0 ? '' : i % 3 === 1 ? ' fade-in-delay-1' : ' fade-in-delay-2'}`}
            >
              <div className="tl-dot" style={m.dotStyle} />
              <div className="tl-card" style={m.cardStyle}>
                <div className="tl-year" style={m.yearStyle}>{m.year}</div>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
