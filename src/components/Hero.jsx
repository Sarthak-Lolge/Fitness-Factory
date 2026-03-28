import { useEffect, useRef } from 'react'
import { ChevronDown, Play, ArrowRight, Zap, Trophy, Users } from 'lucide-react'
import Button from './Button'

const stats = [
  { value: '5000+', label: 'Active Members' },
  { value: '50+', label: 'Expert Trainers' },
  { value: '15+', label: 'Years Experience' },
  { value: '200+', label: 'Programs' },
]

export default function Hero() {
  const titleRef = useRef(null)

  const handleScroll = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient-bg"
    >
      {/* Background layers */}
      <div className="absolute inset-0 z-0">
        {/* Gradient overlay for gym image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80&auto=format')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-dark-900/40 to-dark-900" />

        {/* Animated orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/8 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-neon-orange/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-neon-green/5 rounded-full blur-3xl animate-float" />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(57,255,20,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,20,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 container-custom section-padding text-center pt-28 sm:pt-32">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-neon-green/10 border border-neon-green/30 rounded-full mb-8 animate-fade-in">
          <Zap size={14} className="text-neon-green" />
          <span className="text-neon-green text-sm font-semibold tracking-wider uppercase">
            #1 Premium Fitness Club
          </span>
        </div>

        {/* Main heading */}
        <h1
          ref={titleRef}
          className="font-display text-5xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider mb-6 leading-none animate-slide-up"
        >
          <span className="block text-white">TRANSFORM</span>
          <span className="block gradient-text">YOUR BODY</span>
          <span className="block text-white text-4xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-8xl">
            TRANSFORM YOUR <span className="neon-text-orange">LIFE</span>
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: '0.3s' }}>
          Join Fitness Factory Health Club and unlock your true potential.
          World-class equipment, certified trainers, and personalized programs
          designed for <span className="text-neon-green font-semibold">YOUR goals</span>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-12 sm:mb-16 animate-slide-up px-2 sm:px-0" style={{ animationDelay: '0.5s' }}>
          <Button
            onClick={() => handleScroll('membership')}
            variant="primary"
            size="lg"
            className="group"
          >
            <Zap size={20} className="group-hover:rotate-12 transition-transform" />
            Join Now
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            onClick={() => handleScroll('membership')}
            variant="secondary"
            size="lg"
            className="group"
          >
            View Plans
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="group"
          >
            <Play size={20} className="group-hover:scale-110 transition-transform text-neon-orange" />
            Watch Tour
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.7s' }}>
          {stats.map((stat, i) => (
            <div key={i} className="glass-card p-4 hover:scale-105 transition-transform duration-300 hover:border-neon-green/30">
              <div className="font-display text-3xl gradient-text">{stat.value}</div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => handleScroll('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 hover:text-neon-green transition-colors duration-300 group"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={24} className="animate-bounce group-hover:text-neon-green" />
      </button>
    </section>
  )
}
