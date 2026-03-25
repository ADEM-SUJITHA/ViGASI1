function handleAnchor(e, href) {
  e.preventDefault()
  const target = document.querySelector(href)
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Footer() {
  return (
    <footer id="contact">
      <div className="footer-top">
        {/* Brand */}
        <div className="footer-brand">
          <a href="#home" className="nav-logo" onClick={e => handleAnchor(e, '#home')}>
            <div className="logo-icon">V</div>
            <span className="logo-text">VIGASI</span>
          </a>
          <p>Building the future of intelligent finance and technology. VIGASI powers enterprises across Finance, IT, Medical, and Semiconductor industries.</p>
          <div className="footer-socials">
            <a href="#" title="LinkedIn" aria-label="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            <a href="#" title="Twitter" aria-label="Twitter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
              </svg>
            </a>
            <a href="#" title="Website" aria-label="Website">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Company */}
        <div className="footer-links-group">
          <h4>Company</h4>
          <ul>
            <li><a href="#about"      onClick={e => handleAnchor(e, '#about')}>About Us</a></li>
            <li><a href="#timeline"   onClick={e => handleAnchor(e, '#timeline')}>Careers</a></li>
            <li><a href="#values"     onClick={e => handleAnchor(e, '#values')}>Partners</a></li>
            <li><a href="#leadership" onClick={e => handleAnchor(e, '#leadership')}>Leadership</a></li>
          </ul>
        </div>

        {/* Solutions */}
        <div className="footer-links-group">
          <h4>Solutions</h4>
          <ul>
            <li><a href="#values" onClick={e => handleAnchor(e, '#values')}>Finance Platform</a></li>
            <li><a href="#values" onClick={e => handleAnchor(e, '#values')}>IT Services</a></li>
            <li><a href="#values" onClick={e => handleAnchor(e, '#values')}>Medical Consultation</a></li>
            <li><a href="#values" onClick={e => handleAnchor(e, '#values')}>Semiconductor Tech</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-links-group">
          <h4>Support</h4>
          <ul>
            <li><a href="#contact" onClick={e => handleAnchor(e, '#contact')}>Contact Us</a></li>
            <li><a href="#">Documentation</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-contact-bar">
        <span className="footer-contact-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          contact@vigasi.com
        </span>
        <span className="footer-contact-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.1 6.1l.96-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          +1 (800) VIGASI-0
        </span>
        <span className="footer-contact-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          Global Headquarters
        </span>
      </div>

      <div className="footer-bottom">
        <p>© 2026 VIGASI Corporation. All rights reserved.</p>
        <p className="footer-tagline">Super Intelligence · Visionary Growth · Technology Driven Future</p>
      </div>
    </footer>
  )
}
