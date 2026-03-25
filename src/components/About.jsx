const cards = [
  {
    icon: '👁️',
    iconClass: 'icon-blue',
    title: 'Our Vision',
    desc: 'To become the world\'s most intelligent enterprise technology platform — a company synonymous with innovation, power, and the relentless pursuit of progress.',
  },
  {
    icon: '🎯',
    iconClass: 'icon-cyan',
    title: 'Our Mission',
    desc: 'To deliver AI-powered solutions across Finance, IT, Healthcare, and Semiconductor Technology that fundamentally transform how enterprises operate globally.',
  },
  {
    icon: '🚀',
    iconClass: 'icon-purple',
    title: 'Our Future',
    desc: 'A world where every business decision is guided by intelligent systems. Where VIGASI\'s AI is the invisible layer powering the global economy.',
  },
]

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="grid-3">
          {cards.map((card, i) => (
            <div key={card.title} className={`glass-card fade-in fade-in-delay-${i + 1}`}>
              <div className={`card-icon ${card.iconClass}`}>{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
