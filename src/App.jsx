import { useEffect } from 'react'
import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import About      from './components/About'
import HeroImage  from './components/HeroImage'
import Values     from './components/Values'
import Timeline   from './components/Timeline'
import Leadership from './components/Leadership'
import CTA        from './components/CTA'
import Footer     from './components/Footer'

export default function App() {
  /* Fade-in on scroll using IntersectionObserver */
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    const els = document.querySelectorAll('.fade-in')
    els.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="stars" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <HeroImage />
        <Values />
        <Timeline />
        <Leadership />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
