import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react"

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#work' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const [scrolled, setScrolled] = useState(false)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scrollspy: highlight the section currently crossing the middle of the viewport
  useEffect(() => {
    const sections = [...navLinks.map((l) => l.href), '#contact']
      .map((href) => document.querySelector(href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Scroll progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-emerald-400 via-accent to-teal-300"
      />

      <div className="container-x pt-4">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`flex items-center justify-between rounded-full border pl-5 pr-2 py-2 transition-all duration-300 ${
            scrolled || isOpen
              ? 'border-white/10 bg-primary/70 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(0,0,0,0.8)]'
              : 'border-transparent bg-transparent'
          }`}
        >
          <a href="#home" className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white">
            <span className="grid place-items-center w-8 h-8 rounded-full bg-gradient-to-br from-emerald-300 to-teal-500 text-black text-xs font-bold">
              ZL
            </span>
            <span className="hidden md:inline">Zhaoheng Li</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden sm:flex items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.02] p-1">
            {navLinks.map((link) => (
              <li key={link.name} className="relative">
                <a
                  href={link.href}
                  className={`relative z-10 block px-4 py-1.5 text-sm transition-colors duration-200 ${
                    active === link.href ? 'text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
                {active === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white/10"
                  />
                )}
              </li>
            ))}
          </ul>

          <a href="#contact" className="hidden sm:inline-flex btn-primary h-9 px-5">
            Let's talk
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            className="sm:hidden grid place-items-center w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] cursor-pointer"
          >
            <img src={isOpen ? 'assets/close.svg' : 'assets/menu.svg'} className="w-5 h-5" alt="" />
          </button>
        </motion.nav>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="sm:hidden mt-2 rounded-3xl border border-white/10 bg-primary/90 backdrop-blur-xl p-3"
            >
              <nav className="flex flex-col">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 rounded-2xl text-base transition-colors ${
                      active === link.href ? 'bg-white/[0.06] text-white' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                <a href="#contact" onClick={() => setIsOpen(false)} className="btn-primary mt-2">
                  Let's talk
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

export default Navbar
