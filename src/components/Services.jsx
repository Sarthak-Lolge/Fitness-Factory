import { User2, Scale, Flame, Heart, Target, Bike } from 'lucide-react'
import SectionTitle from './SectionTitle'

const services = [
  {
    icon: User2,
    title: 'Personal Training',
    desc: 'One-on-one sessions tailored to your specific goals and fitness level with certified personal trainers.',
    tag: 'Most Popular',
    color: 'green',
    features: ['Custom workout plans', '1:1 coaching sessions', 'Progress tracking', 'Nutritional guidance'],
  },
  {
    icon: Scale,
    title: 'Weight Loss',
    desc: 'Science-backed fat burning programs combining cardio, strength, and nutrition for lasting results.',
    tag: null,
    color: 'orange',
    features: ['HIIT workouts', 'Body composition analysis', 'Diet consultation', 'Weekly check-ins'],
  },
  {
    icon: Flame,
    title: 'Strength Training',
    desc: 'Build muscle, increase Power, and sculpt your physique with progressive overload programs.',
    tag: null,
    color: 'green',
    features: ['Powerlifting basics', 'Muscle hypertrophy', 'Form correction', 'Periodization plans'],
  },
  {
    icon: Heart,
    title: 'Cardio Programs',
    desc: 'Improve endurance, heart health, and calorie burn with our diverse cardio training methodologies.',
    tag: null,
    color: 'orange',
    features: ['Treadmill intervals', 'Cycling classes', 'Jump rope training', 'Zone 2 training'],
  },
  {
    icon: Target,
    title: 'Functional Fitness',
    desc: 'Real-world movement training that improves balance, flexibility, and everyday performance.',
    tag: null,
    color: 'green',
    features: ['Mobility work', 'Core stability', 'TRX training', 'Kettlebell circuits'],
  },
  {
    icon: Bike,
    title: 'Group Classes',
    desc: 'High-energy group sessions including Zumba, Yoga, CrossFit, and Spin for every fitness level.',
    tag: 'New',
    color: 'orange',
    features: ['20+ class types', 'Expert instructors', 'Community vibe', 'All skill levels'],
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-72 h-72 bg-neon-green/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-neon-orange/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <SectionTitle
          badge="Our Services"
          title="WHAT WE"
          highlight="OFFER"
          subtitle="From beginner-friendly classes to elite athletic training, we have a program perfectly matched to your goals."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => {
            const Icon = svc.icon
            const isGreen = svc.color === 'green'
            return (
              <div
                key={i}
                className="group relative glass-card p-6 overflow-hidden hover:scale-105 hover:-translate-y-2 transition-all duration-400 cursor-default"
              >
                {/* Tag */}
                {svc.tag && (
                  <span className={`absolute top-4 right-4 px-2.5 py-1 text-xs font-bold rounded-full ${
                    svc.tag === 'New'
                      ? 'bg-neon-orange/20 text-neon-orange border border-neon-orange/30'
                      : 'bg-neon-green/20 text-neon-green border border-neon-green/30'
                  }`}>
                    {svc.tag}
                  </span>
                )}

                {/* Animated background glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  isGreen ? 'bg-gradient-to-br from-neon-green/5 to-transparent' : 'bg-gradient-to-br from-neon-orange/5 to-transparent'
                }`} />

                {/* Icon */}
                <div className={`relative w-16 h-16 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                  isGreen
                    ? 'bg-neon-green/15 group-hover:shadow-neon-green'
                    : 'bg-neon-orange/15 group-hover:shadow-neon-orange'
                }`}>
                  <Icon size={32} className={isGreen ? 'text-neon-green' : 'text-neon-orange'} />
                </div>

                <h3 className="font-bold text-xl mb-3 group-hover:text-white transition-colors">{svc.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 group-hover:text-gray-300 transition-colors">{svc.desc}</p>

                {/* Features list */}
                <ul className="space-y-1.5">
                  {svc.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-xs text-gray-500 group-hover:text-gray-400 transition-colors">
                      <div className={`w-1.5 h-1.5 rounded-full ${isGreen ? 'bg-neon-green' : 'bg-neon-orange'}`} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Bottom line */}
                <div className={`mt-5 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full ${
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
