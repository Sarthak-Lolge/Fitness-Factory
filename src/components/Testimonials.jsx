import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import SectionTitle from './SectionTitle'

const testimonials = [
  {
    name: 'Vikram Singh',
    role: 'Software Engineer',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format',
    rating: 5,
    text: 'Fitness Factory completely transformed my life. Lost 22kg in 6 months with personalized training and diet plans. The coaches here are absolutely world-class. Worth every rupee!',
    result: 'Lost 22kg',
    duration: '6 months',
  },
  {
    name: 'Ananya Bose',
    role: 'Marketing Manager',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80&auto=format',
    rating: 5,
    text: 'The atmosphere at Fitness Factory is unmatched. From day one, I felt welcomed and motivated. My trainer Priya helped me build a sustainable fitness routine. 10/10 recommend!',
    result: 'Gained strength',
    duration: '4 months',
  },
  {
    name: 'Karan Oberoi',
    role: 'Business Analyst',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80&auto=format',
    rating: 5,
    text: 'Best investment I have ever made for my health. Went from struggling with basic exercises to lifting 100kg. The 24/7 access is a game-changer for my busy schedule.',
    result: 'Lifted 100kg',
    duration: '8 months',
  },
  {
    name: 'Meera Nair',
    role: 'Doctor',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format',
    rating: 5,
    text: 'As a doctor, I appreciate the scientific approach Fitness Factory takes to training. The certified trainers use evidence-based methods and the results speak for themselves.',
    result: 'Marathon runner',
    duration: '1 year',
  },
  {
    name: 'Rohan Gupta',
    role: 'Entrepreneur',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format',
    rating: 5,
    text: 'Premium experience from the moment you walk in. State-of-the-art equipment, professional staff, and incredible results. My body transformation has boosted my confidence immensely.',
    result: '15% body fat',
    duration: '5 months',
  },
]

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
        />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(null)

  const prev = () => {
    setDirection('left')
    setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)
  }
  const next = () => {
    setDirection('right')
    setCurrent(c => (c + 1) % testimonials.length)
  }

  const visible = [
    testimonials[(current - 1 + testimonials.length) % testimonials.length],
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
  ]

  return (
    <section id="testimonials" className="section-padding section-bg-alt relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-neon-green/5 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-neon-orange/5 rounded-full blur-3xl -translate-y-1/2" />
      </div>

      <div className="container-custom relative z-10">
        <SectionTitle
          badge="Success Stories"
          title="WHAT MEMBERS"
          highlight="SAY"
          subtitle="Real transformations, real people. Join thousands of members who've changed their lives at Fitness Factory."
        />

        {/* Desktop: 3 cards */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 mb-10">
          {visible.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className={`glass-card p-6 transition-all duration-300 ${
                i === 1 ? 'scale-105 border-neon-green/25 shadow-neon-green ring-1 ring-neon-green/10' : 'opacity-70 hover:opacity-100'
              }`}
            >
              <Quote size={32} className="text-neon-green/30 mb-4" />
              <p className="text-gray-300 text-sm leading-relaxed mb-5">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-neon-green/30" />
                <div className="flex-1">
                  <div className="font-bold text-white text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.role}</div>
                  <StarRating rating={t.rating} />
                </div>
                <div className="text-right">
                  <div className="text-neon-green font-bold text-sm">{t.result}</div>
                  <div className="text-gray-500 text-xs">{t.duration}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: single card */}
        <div className="md:hidden mb-8">
          <div className="glass-card p-6 border-neon-green/25">
            <Quote size={32} className="text-neon-green/30 mb-4" />
            <p className="text-gray-300 text-sm leading-relaxed mb-5">"{testimonials[current].text}"</p>
            <div className="flex items-center gap-3 pt-4 border-t border-white/10">
              <img src={testimonials[current].image} alt={testimonials[current].name} className="w-12 h-12 rounded-full object-cover border-2 border-neon-green/30" />
              <div className="flex-1">
                <div className="font-bold text-white text-sm">{testimonials[current].name}</div>
                <div className="text-gray-500 text-xs">{testimonials[current].role}</div>
                <StarRating rating={testimonials[current].rating} />
              </div>
              <div className="text-right">
                <div className="text-neon-green font-bold text-sm">{testimonials[current].result}</div>
                <div className="text-gray-500 text-xs">{testimonials[current].duration}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button onClick={prev} className="w-12 h-12 rounded-full border border-neon-green/30 flex items-center justify-center text-neon-green hover:bg-neon-green hover:text-black transition-all duration-300 hover:scale-110">
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === current ? 'w-8 h-2.5 bg-neon-green' : 'w-2.5 h-2.5 bg-gray-600 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
          <button onClick={next} className="w-12 h-12 rounded-full border border-neon-green/30 flex items-center justify-center text-neon-green hover:bg-neon-green hover:text-black transition-all duration-300 hover:scale-110">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
