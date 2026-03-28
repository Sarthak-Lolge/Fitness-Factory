import { ArrowUp, Heart, MapPin, Dumbbell } from 'lucide-react'
import logo from '../assets/logo.png'
import { FiInstagram, FiFacebook, FiTwitter, FiYoutube, FiLinkedin } from 'react-icons/fi'

const footerLinks = {
  'Quick Links': [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Membership', href: '#membership' },
    { label: 'Gallery', href: '#gallery' },
  ],
  'Programs': [
    { label: 'Personal Training', href: '#services' },
    { label: 'Weight Loss', href: '#services' },
    { label: 'Strength Training', href: '#services' },
    { label: 'Cardio Programs', href: '#services' },
    { label: 'Group Classes', href: '#services' },
  ],
  'Support': [
    { label: 'Contact Us', href: '#contact' },
    { label: 'Feedback', href: '#feedback' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Refund Policy', href: '#' },
  ],
}

const socials = [
  { icon: FiInstagram, href: '#', label: 'Instagram', color: 'hover:text-pink-400 hover:border-pink-400/30' },
  { icon: FiFacebook, href: '#', label: 'Facebook', color: 'hover:text-blue-400 hover:border-blue-400/30' },
  { icon: FiTwitter, href: '#', label: 'Twitter', color: 'hover:text-sky-400 hover:border-sky-400/30' },
  { icon: FiYoutube, href: '#', label: 'YouTube', color: 'hover:text-red-400 hover:border-red-400/30' },
  { icon: FiLinkedin, href: '#', label: 'LinkedIn', color: 'hover:text-blue-500 hover:border-blue-500/30' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const handleNav = (href) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-dark-950 border-t border-white/5 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-green/30 to-transparent" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-neon-green/3 rounded-full blur-3xl" />

      <div className="container-custom section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              {/* <img
                src={logo}
                alt="Fitness Factory Logo"
                className="h-12 w-auto object-contain drop-shadow-[0_0_8px_rgba(57,255,20,0.4)]"
              /> */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-green to-neon-orange flex items-center justify-center shadow-neon-green group-hover:shadow-neon-orange transition-all duration-300 group-hover:scale-110">
                <Dumbbell size={20} className="text-black" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg tracking-widest text-white leading-tight">FITNESS FACTORY</span>
                <span className="text-[10px] tracking-[0.3em] text-neon-green uppercase">Health Club</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-xs">
              Your ultimate fitness destination since 2009. Transforming lives through world-class training, nutrition guidance, and community support.
            </p>
            <a
              href="https://maps.app.goo.gl/76s7adPEyhPMYpas8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-neon-green transition-colors duration-300 mb-6 group"
            >
              <MapPin size={15} className="text-neon-green flex-shrink-0" />
              <span className="group-hover:underline underline-offset-4">View on Google Maps</span>
            </a>

            {/* Social icons */}
            <div className="flex gap-3 flex-wrap">
              {socials.map((social, i) => {
                const Icon = social.icon
                return (
                  <a
                    key={i}
                    href={social.href}
                    aria-label={social.label}
                    className={`w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 ${social.color}`}
                  >
                    <Icon size={17} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-bold text-white text-sm tracking-wider uppercase mb-5 flex items-center gap-2">
                <div className="w-4 h-0.5 bg-neon-green rounded-full" />
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link, i) => (
                  <li key={i}>
                    <button
                      onClick={() => handleNav(link.href)}
                      className="text-gray-400 text-sm hover:text-neon-green transition-colors duration-300 hover:translate-x-1 inline-flex items-center gap-1 group"
                    >
                      <span className="w-0 group-hover:w-3 h-0.5 bg-neon-green rounded-full transition-all duration-300 overflow-hidden" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="glass-card p-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-bold text-white">📬 Stay Updated</h4>
            <p className="text-gray-400 text-sm">Get fitness tips, offers, and news delivered to your inbox.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="form-input flex-1 md:w-64"
            />
            <button className="bg-neon-green text-black font-bold px-6 py-3 rounded-xl hover:bg-neon-orange hover:text-white transition-all duration-300 hover:scale-105 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © 2026 <span className="text-neon-green font-semibold">Fitness Factory Health Club</span>. All rights reserved.
            Made by
            <Heart size={14} className="inline text-red-500 fill-red-500" />
            <a
              href="https://www.linkedin.com/in/sarthak-lolge-7a8625280/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-green font-semibold hover:text-neon-orange transition-colors duration-300 underline underline-offset-4"
            >
              Sarthak Lolge
            </a>.
          </p>
          <p className="text-gray-600 text-xs">
            Designed & Developed with passion 💪
          </p>
        </div>
      </div>

      {/* Back to top */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-6 z-50 w-12 h-12 bg-neon-green text-black rounded-xl flex items-center justify-center shadow-neon-green hover:bg-neon-orange hover:text-white hover:shadow-neon-orange transition-all duration-300 hover:scale-110 hover:-translate-y-1 active:scale-95"
        title="Back to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  )
}
