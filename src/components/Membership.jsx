import { Check, Zap, Star, Crown } from 'lucide-react'
import SectionTitle from './SectionTitle'
import Button from './Button'

const plans = [
  {
    name: 'Basic',
    icon: Zap,
    price: 999,
    duration: 'month',
    popular: false,
    color: 'green',
    description: 'Perfect for beginners starting their fitness journey',
    features: [
      'Gym Floor Access',
      'Basic Cardio Equipment',
      'Locker Room Access',
      '2 Group Classes/Week',
      'Fitness Assessment',
      'Mobile App Access',
    ],
    missing: ['Personal Training', 'Nutrition Consultation', 'Pool & Spa Access'],
  },
  {
    name: 'Standard',
    icon: Star,
    price: 1999,
    duration: 'month',
    popular: true,
    color: 'orange',
    description: 'Most chosen plan for serious fitness enthusiasts',
    features: [
      'Full Gym Access (24/7)',
      'All Cardio & Weight Equipment',
      'Unlimited Group Classes',
      '4 PT Sessions/Month',
      'Nutrition Consultation',
      'Body Composition Analysis',
      'Pool & Steam Room Access',
      'Priority Booking',
    ],
    missing: ['Personal Chef Consultation'],
  },
  {
    name: 'Premium',
    icon: Crown,
    price: 3499,
    duration: 'month',
    popular: false,
    color: 'green',
    description: 'Elite experience for peak performance athletes',
    features: [
      'Everything in Standard',
      'Unlimited PT Sessions',
      'Custom Meal Planning',
      'Personal Chef Consultation',
      'Cryotherapy Access',
      'VIP Locker Suite',
      'Recovery & Wellness Zone',
      'Priority Support 24/7',
      'Guest Passes (4/month)',
    ],
    missing: [],
  },
]

export default function Membership() {
  const handleJoin = (plan) => {
    alert(`🎉 Welcome to ${plan.name} Plan! Our team will contact you shortly.`)
  }

  return (
    <section id="membership" className="section-padding section-bg-alt relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-neon-green/30 to-transparent" />
      <div className="absolute top-1/3 left-0 w-64 h-64 bg-neon-orange/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-64 h-64 bg-neon-green/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <SectionTitle
          badge="Pricing"
          title="MEMBERSHIP"
          highlight="PLANS"
          subtitle="Flexible pricing plans designed to fit every lifestyle and budget. No hidden fees, cancel anytime."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan, i) => {
            const Icon = plan.icon
            const isGreen = plan.color === 'green'
            return (
              <div
                key={i}
                className={`relative glass-card p-8 transition-all duration-400 hover:-translate-y-2 ${
                  plan.popular
                    ? 'scale-105 border-neon-orange/40 shadow-neon-orange ring-1 ring-neon-orange/20'
                    : 'hover:scale-105 hover:border-white/20'
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-orange text-black text-xs font-black px-6 py-1.5 rounded-full uppercase tracking-widest whitespace-nowrap">
                    ⭐ Most Popular
                  </div>
                )}

                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isGreen ? 'bg-neon-green/15' : 'bg-neon-orange/15'
                  }`}>
                    <Icon size={24} className={isGreen ? 'text-neon-green' : 'text-neon-orange'} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl tracking-wider">{plan.name}</h3>
                    <p className="text-gray-500 text-xs">{plan.description}</p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6 pb-6 border-b border-white/10">
                  <div className="flex items-end gap-2">
                    <span className="text-gray-400 text-lg">₹</span>
                    <span className={`font-display text-5xl ${isGreen ? 'text-neon-green' : 'text-neon-orange'}`}>
                      {plan.price.toLocaleString()}
                    </span>
                    <span className="text-gray-400 text-sm mb-1">/{plan.duration}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <Check size={16} className={`flex-shrink-0 mt-0.5 ${isGreen ? 'text-neon-green' : 'text-neon-orange'}`} />
                      {feat}
                    </li>
                  ))}
                  {plan.missing.map((feat, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm text-gray-600 line-through">
                      <span className="w-4 h-4 flex-shrink-0 rounded-full border border-gray-700 inline-block" />
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  onClick={() => handleJoin(plan)}
                  variant={plan.popular ? 'orange' : isGreen ? 'secondary' : 'secondary'}
                  className="w-full justify-center"
                >
                  Get {plan.name} Plan
                </Button>
              </div>
            )
          })}
        </div>

        {/* Trail note */}
        <p className="text-center text-gray-500 text-sm mt-10">
          💳 All plans include a <span className="text-neon-green">7-day free trial</span>. No credit card required to start.
          Cancel anytime, no questions asked.
        </p>
      </div>
    </section>
  )
}
