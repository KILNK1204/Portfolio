import React, { useState } from 'react'
import { motion } from "motion/react"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
  ]

  return (
    <div className="fixed inset-x-0 top-0 z-20 w-full backdrop-blur-lg bg-primary/60 border-b border-neutral-800/50">
      <div className="mx-auto px-8 sm:px-12 lg:px-20 max-w-[90rem]">
        <div className="flex items-center justify-between py-4">

          {/* Logo + Desktop nav links — left side */}
          <div className="hidden sm:flex items-center gap-10">
            <a href="#home" className="text-2xl font-black tracking-tight text-white hover:text-emerald-100 transition-colors">
              ZL<span className="text-emerald-100">.</span>
            </a>
            <nav className="flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-neutral-400 hover:text-white text-sm font-medium tracking-wide uppercase transition-colors duration-200 relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-100 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>
          </div>

          {/* Contact button — right side */}
          <a
            href="#contact"
            className="hidden sm:flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-100/10 border border-emerald-100/30 text-emerald-100 hover:bg-emerald-100 hover:text-primary font-medium text-sm transition-all duration-300"
          >
            Contact Me
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex cursor-pointer text-neutral-300 hover:text-white focus:outline-none sm:hidden"
          >
            <img src={isOpen ? 'assets/close.svg' : 'assets/menu.svg'} className="w-6 h-6" alt="toggle" />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {isOpen && (
        <motion.div
          className="block overflow-hidden sm:hidden border-t border-neutral-800"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <nav className="c-space py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-neutral-300 hover:text-white text-base font-semibold transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-5 py-2 rounded-full border border-emerald-100 text-emerald-100 hover:bg-emerald-100 hover:text-primary font-semibold text-sm transition-all"
            >
              Contact Me
            </a>
          </nav>
        </motion.div>
      )}
    </div>
  )
}

export default Navbar
