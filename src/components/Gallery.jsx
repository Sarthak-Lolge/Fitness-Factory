import ff2 from '../assets/FF-2.jpg'
import ff3 from '../assets/FF-3.jpg'
import ff4 from '../assets/FF-4.jpg'
import SectionTitle from './SectionTitle'

const images = [
  {
    src: ff2,
    alt: 'Fitness Factory Gym Floor',
    label: 'Training Arena',
    span: 'lg:col-span-2',
  },
  {
    src: ff3,
    alt: 'Fitness Factory Equipment',
    label: 'Premium Equipment',
    span: '',
  },
  {
    src: ff4,
    alt: 'Fitness Factory Facility',
    label: 'World-Class Facility',
    span: '',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-dark-950 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-neon-green/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-neon-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionTitle
          badge="Inside Look"
          title="OUR"
          highlight="GALLERY"
          subtitle="Take a tour of our state-of-the-art facility — built to inspire, equipped to deliver results."
        />

        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {images.map((img, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${img.span}`}
              style={{ minHeight: '260px' }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                style={{ minHeight: '260px', maxHeight: i === 0 ? '520px' : '360px' }}
                loading="lazy"
              />

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-400" />

              {/* Neon colour flash on hover */}
              <div
                className={`absolute inset-0 transition-opacity duration-400 opacity-0 group-hover:opacity-100 ${
                  i % 2 === 0 ? 'bg-neon-green/10' : 'bg-neon-orange/10'
                }`}
              />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      i % 2 === 0 ? 'bg-neon-green' : 'bg-neon-orange'
                    }`}
                  />
                  <span
                    className={`text-sm font-bold tracking-wider uppercase ${
                      i % 2 === 0 ? 'text-neon-green' : 'text-neon-orange'
                    }`}
                  >
                    {img.label}
                  </span>
                </div>
                <p className="text-white/80 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  Fitness Factory Health Club
                </p>
              </div>

              {/* Corner accent */}
              <div
                className={`absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400 scale-75 group-hover:scale-100 ${
                  i % 2 === 0
                    ? 'bg-neon-green/20 border border-neon-green/40'
                    : 'bg-neon-orange/20 border border-neon-orange/40'
                }`}
              >
                <span className={`text-xs font-bold ${i % 2 === 0 ? 'text-neon-green' : 'text-neon-orange'}`}>
                  ↗
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-10 text-center">
          <p className="text-gray-400 text-sm">
            Come experience it in person —{' '}
            <a
              href="https://maps.app.goo.gl/76s7adPEyhPMYpas8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-green font-semibold hover:text-neon-orange transition-colors duration-300 underline underline-offset-4"
            >
              Find us on Google Maps
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
