import { Award, Zap, Apple, Clock, Shield, Target } from 'lucide-react'
import SectionTitle from './SectionTitle'

const features = [
  {
    icon: Award,
    title: 'Certified Trainers',
    desc: 'Our 50+ NASM & ACE certified trainers craft personalized programs to achieve your unique goals faster.',
    color: 'neon-green',
    glow: 'rgba(57,255,20,0.15)',
  },
  {
    icon: Zap,
    title: 'Modern Equipment',
    desc: 'Train with 500+ state-of-the-art machines and free weights from top brands like Life Fitness & Technogym.',
    color: 'neon-orange',
    glow: 'rgba(255,107,0,0.15)',
  },
  {
    icon: Apple,
    title: 'Diet Plans',
    desc: 'Customized nutrition guidance from certified dietitians to fuel your performance and accelerate results.',
    color: 'neon-green',
    glow: 'rgba(57,255,20,0.15)',
  },
  {
    icon: Clock,
    title: 'Open 24/7',
    desc: 'Fitness has no schedule. We\'re open round the clock, 365 days a year for your convenience.',
    color: 'neon-orange',
    glow: 'rgba(255,107,0,0.15)',
  },
  {
    icon: Shield,
    title: 'Safe Environment',
    desc: 'Hygienic, well-maintained facilities with professional staff ensuring your safety at every step.',
    color: 'neon-green',
    glow: 'rgba(57,255,20,0.15)',
  },
  {
    icon: Target,
    title: 'Goal Tracking',
    desc: 'Advanced progress tracking with monthly assessments, body composition analysis, and milestone celebrations.',
    color: 'neon-orange',
    glow: 'rgba(255,107,0,0.15)',
  },
]

export default function About() {
  return (
    <section id="about" className="section-padding section-bg-alt relative overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-neon-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-orange/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <SectionTitle
          badge="About Us"
          title="WHY CHOOSE"
          highlight="FITNESS FACTORY"
          subtitle="We're not just a gym – we're a community dedicated to transforming lives through fitness, nutrition, and unwavering support."
        />

        {/* Intro spotlight */}
        <div className="glass-card p-8 mb-12 max-w-4xl mx-auto text-center neon-border hover:shadow-glow-lg transition-all duration-500">
          <p className="text-gray-300 text-lg leading-relaxed">
            Founded in <span className="text-neon-green font-bold">2009</span>, Fitness Factory Health Club has been the city's
            premier fitness destination for over 15 years. With{' '}
            <span className="text-neon-orange font-bold">5,000+ active members</span> and a team of world-class trainers,
            we have helped thousands achieve extraordinary transformations. Our{' '}
            <span className="text-neon-green font-bold">state-of-the-art facility</span> spans over 20,000 sq ft and
            features everything you need to reach your peak performance.
          </p>
        </div>

        {/* Feature cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon
            const isGreen = feat.color === 'neon-green'
            return (
              <div
                key={i}
                className="group glass-card p-6 cursor-default hover:scale-105 hover:-translate-y-2 transition-all duration-400 hover:border-neon-green/20"
                style={{ '--glow': feat.glow }}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 ${
                  isGreen
                    ? 'bg-neon-green/15 group-hover:bg-neon-green/25 group-hover:shadow-neon-green'
                    : 'bg-neon-orange/15 group-hover:bg-neon-orange/25 group-hover:shadow-neon-orange'
                }`}>
                  <Icon size={28} className={isGreen ? 'text-neon-green' : 'text-neon-orange'} />
                </div>

                {/* Content */}
                <h3 className={`font-bold text-xl mb-3 group-hover:${isGreen ? 'text-neon-green' : 'text-neon-orange'} transition-colors duration-300`}>
                  {feat.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {feat.desc}
                </p>

                {/* Bottom accent */}
                <div className={`mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full ${
                  isGreen ? 'bg-gradient-to-r from-neon-green to-transparent' : 'bg-gradient-to-r from-neon-orange to-transparent'
                }`} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
