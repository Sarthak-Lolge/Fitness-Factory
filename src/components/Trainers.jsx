import { FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi'
import SectionTitle from './SectionTitle'

const trainers = [
  {
    name: 'Arjun Sharma',
    role: 'Head Strength Coach',
    specialty: 'Powerlifting & Muscle Building',
    exp: '12 Years',
    image: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400&q=80&auto=format',
    clients: '300+',
    certifications: ['NSCA-CSCS', 'ACE-CPT'],
    color: 'green',
  },
  {
    name: 'Priya Kapoor',
    role: 'Cardio & HIIT Specialist',
    specialty: 'Weight Loss & Endurance',
    exp: '9 Years',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80&auto=format',
    clients: '250+',
    certifications: ['NASM-CPT', 'CrossFit L2'],
    color: 'orange',
  },
  {
    name: 'Rahul Mehta',
    role: 'Functional Fitness Coach',
    specialty: 'Athletic Performance',
    exp: '8 Years',
    image: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=400&q=80&auto=format',
    clients: '200+',
    certifications: ['ACSM-CPT', 'TRX-STC'],
    color: 'green',
  },
  {
    name: 'Sneha Reddy',
    role: 'Yoga & Wellness Coach',
    specialty: 'Flexibility & Mind-Body',
    exp: '10 Years',
    image: 'https://images.unsplash.com/photo-1609899517608-5a9b6957a7c3?w=400&q=80&auto=format',
    clients: '400+',
    certifications: ['RYT-500', 'ACE-CPT'],
    color: 'orange',
  },
]

export default function Trainers() {
  return (
    <section id="trainers" className="section-padding bg-dark-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-neon-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-neon-orange/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <SectionTitle
          badge="Expert Team"
          title="MEET OUR"
          highlight="TRAINERS"
          subtitle="Our certified trainers bring years of expertise and passion to help you achieve extraordinary results."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, i) => {
            const isGreen = trainer.color === 'green'
            return (
              <div key={i} className="group relative rounded-2xl overflow-hidden cursor-default">
                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Gradient overlay always */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />

                  {/* Hover overlay */}
                  <div className={`absolute inset-0 transition-opacity duration-400 opacity-0 group-hover:opacity-100 ${
                    isGreen ? 'bg-neon-green/20' : 'bg-neon-orange/20'
                  }`} />

                  {/* Social icons on hover */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-16 group-hover:translate-x-0 transition-transform duration-400">
                    {[FiInstagram, FiTwitter, FiFacebook].map((SocialIcon, j) => (
                      <button key={j} className={`w-9 h-9 rounded-full bg-dark-900/80 backdrop-blur flex items-center justify-center text-white hover:text-neon-green transition-colors border border-white/10`}>
                        <SocialIcon size={15} />
                      </button>
                    ))}
                  </div>

                  {/* Certifications */}
                  <div className="absolute top-4 left-4 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    {trainer.certifications.map((cert, j) => (
                      <span key={j} className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                        isGreen ? 'bg-neon-green/20 text-neon-green border border-neon-green/30' : 'bg-neon-orange/20 text-neon-orange border border-neon-orange/30'
                      }`}>{cert}</span>
                    ))}
                  </div>
                </div>

                {/* Card info */}
                <div className="absolute bottom-0 left-0 right-0 p-5 glass-card-dark rounded-b-2xl border-t-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-white text-lg leading-tight">{trainer.name}</h3>
                      <p className={`text-xs font-semibold mt-0.5 ${isGreen ? 'text-neon-green' : 'text-neon-orange'}`}>{trainer.role}</p>
                      <p className="text-gray-400 text-xs mt-1">{trainer.specialty}</p>
                    </div>
                    <div className="text-right">
                      <div className={`font-display text-xl ${isGreen ? 'text-neon-green' : 'text-neon-orange'}`}>{trainer.clients}</div>
                      <div className="text-gray-500 text-xs">Clients</div>
                    </div>
                  </div>

                  {/* Exp bar */}
                  <div className="mt-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">Experience</span>
                      <span className={isGreen ? 'text-neon-green' : 'text-neon-orange'}>{trainer.exp}</span>
                    </div>
                    <div className="h-1 bg-dark-600 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all duration-1000 ${isGreen ? 'bg-neon-green' : 'bg-neon-orange'}`}
                        style={{ width: trainer.exp === '12 Years' ? '95%' : trainer.exp === '10 Years' ? '85%' : trainer.exp === '9 Years' ? '75%' : '70%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
