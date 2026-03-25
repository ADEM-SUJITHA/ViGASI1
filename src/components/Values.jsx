const values = [
  { icon: '🧠', iconClass: 'icon-purple', title: 'Super Intelligence',  desc: 'We build systems that think, learn, and evolve — placing artificial intelligence at the core of everything we do.' },
  { icon: '📈', iconClass: 'icon-cyan',   title: 'Visionary Growth',    desc: 'We pursue exponential growth, not incremental improvements. Our ambition shapes industries, not just companies.' },
  { icon: '🌐', iconClass: 'icon-blue',   title: 'Global Impact',       desc: 'From Silicon Valley to Singapore, our technology powers enterprises across every continent.' },
  { icon: '🏆', iconClass: 'icon-amber',  title: 'Excellence First',    desc: 'We hold ourselves to the highest standards in engineering, design, security, and client success.' },
]

export default function Values() {
  return (
    <section id="values">
      <div className="container">
        <div className="section-header">
          <div className="section-badge fade-in">Core Values</div>
          <h2 className="section-title fade-in fade-in-delay-1">
            What Drives <span className="gradient-text">VIGASI</span>
          </h2>
          <p className="section-sub fade-in fade-in-delay-2">
            Four pillars that define our character and guide every decision we make.
          </p>
        </div>
        <div className="grid-4">
          {values.map((v, i) => (
            <div key={v.title} className={`glass-card fade-in fade-in-delay-${i + 1}`}>
              <div className={`card-icon ${v.iconClass}`}>{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
