import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { FiInstagram, FiFacebook, FiTwitter, FiYoutube, FiLinkedin } from 'react-icons/fi'
import SectionTitle from './SectionTitle'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Location',
    lines: ['Fitness Factory Health Club', '12, Gym Lane, Banjara Hills', 'Hyderabad, Telangana – 500034'],
    color: 'green',
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+91 98765 43210', '+91 40 2345 6789', 'Mon–Sun: 24/7'],
    color: 'orange',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['info@fitnessfactory.in', 'support@fitnessfactory.in', 'Response within 24 hours'],
    color: 'green',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Monday – Friday: 24/7', 'Saturday: 24/7', 'Sunday: 24/7'],
    color: 'orange',
  },
]

const socials = [
  { icon: FiInstagram, href: '#', label: 'Instagram', color: 'hover:text-pink-400' },
  { icon: FiFacebook, href: '#', label: 'Facebook', color: 'hover:text-blue-400' },
  { icon: FiTwitter, href: '#', label: 'Twitter', color: 'hover:text-sky-400' },
  { icon: FiYoutube, href: '#', label: 'YouTube', color: 'hover:text-red-400' },
  { icon: FiLinkedin, href: '#', label: 'LinkedIn', color: 'hover:text-blue-600' },
]

export default function Contact() {
  return (
    <section id="contact" className="section-padding section-bg-alt relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-neon-orange/30 to-transparent" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-neon-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-neon-orange/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <SectionTitle
          badge="Get In Touch"
          title="CONTACT"
          highlight="US"
          subtitle="Ready to start your transformation? Visit us, call us, or message us anytime."
        />

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {contactInfo.map((info, i) => {
            const Icon = info.icon
            const isGreen = info.color === 'green'
            return (
              <div key={i} className="group glass-card p-6 text-center hover:scale-105 hover:-translate-y-1 transition-all duration-300">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 ${isGreen ? 'bg-neon-green/15 group-hover:shadow-neon-green' : 'bg-neon-orange/15 group-hover:shadow-neon-orange'
                  }`}>
                  <Icon size={26} className={isGreen ? 'text-neon-green' : 'text-neon-orange'} />
                </div>
                <h4 className="font-bold text-white mb-3">{info.title}</h4>
                {info.lines.map((line, j) => (
                  <p key={j} className={`text-sm leading-relaxed ${j === 0 ? 'text-gray-300' : 'text-gray-500'}`}>{line}</p>
                ))}
              </div>
            )
          })}
        </div>

        {/* Map */}
        <div className="map-container mb-10 rounded-2xl overflow-hidden border border-white/10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.7666608695336!2d73.83293987507591!3d19.976312981422563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddebb2673e4a03%3A0x29a4dc00cc1b50e7!2sFitness%20Factory%20Health%20Club!5e0!3m2!1sen!2sin!4v1774700838744!5m2!1sen!2sin"
            height="380"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Fitness Factory Location"
          />
          {/* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.7666608695336!2d73.83293987507591!3d19.976312981422563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddebb2673e4a03%3A0x29a4dc00cc1b50e7!2sFitness%20Factory%20Health%20Club!5e0!3m2!1sen!2sin!4v1774700838744!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
        </div>

        {/* Social media */}
        <div className="text-center">
          <p className="text-gray-400 text-sm mb-5 tracking-wider uppercase">Follow us on social media</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {socials.map((social, i) => {
              const Icon = social.icon
              return (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className={`w-12 h-12 rounded-xl glass-card flex items-center justify-center text-gray-400 ${social.color} border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-110 hover:-translate-y-1`}
                >
                  <Icon size={20} />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
