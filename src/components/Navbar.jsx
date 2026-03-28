import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Sun, Moon, Zap, Dumbbell } from 'lucide-react'
// import logo from '../assets/logo.png'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Plans', href: '#membership' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      // Active section detection
      const sections = navLinks.map(l => l.href.replace('#', ''))
      for (const sec of [...sections].reverse()) {
        const el = document.getElementById(sec)
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(sec)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href) => {
    setIsOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-500 ${
      scrolled || isOpen
        ? 'bg-black/90 backdrop-blur-xl border-b border-white/10 shadow-glass'
        : 'bg-transparent'
      }`}>
      <div className="container-custom px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" onClick={() => handleNavClick('#home')} className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-green to-neon-orange flex items-center justify-center shadow-neon-green group-hover:shadow-neon-orange transition-all duration-300 group-hover:scale-110">
              <Dumbbell size={20} className="text-black" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-sm md:text-lg tracking-widest text-white leading-tight">FITNESS FACTORY</span>
              <span className="text-[8px] md:text-[10px] tracking-[0.25em] md:tracking-[0.3em] text-neon-green uppercase">Health Club</span>
            </div>
            {/* <img
              src={logo}
              alt="Fitness Factory Logo"
              className="h-10 w-auto object-contain group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(57,255,20,0.4)]"
            /> */}
          </a>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${activeSection === link.href.replace('#', '')
                    ? 'text-neon-green bg-neon-green/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Dark mode toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-neon-green hover:border-neon-green/30 transition-all duration-300 hover:scale-110"
              title="Toggle theme"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* CTA */}
            <button
              onClick={() => handleNavClick('#membership')}
              className="flex items-center gap-2 bg-neon-green text-black text-sm font-bold px-4 py-2 rounded-xl hover:bg-neon-orange hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-neon-green hover:shadow-neon-orange"
            >
              <Zap size={15} />
              <span className="hidden xs:inline">Join Now</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-neon-green transition-all duration-300"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="py-4 border-t border-white/10">
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium mb-1 transition-all duration-300 ${activeSection === link.href.replace('#', '')
                  ? 'text-neon-green bg-neon-green/10'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('#membership')}
              className="w-full mt-3 flex items-center justify-center gap-2 bg-neon-green text-black font-bold py-3.5 rounded-xl hover:bg-neon-orange hover:text-white transition-all duration-300 text-sm"
            >
              <Zap size={16} />
              Join Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
