export default function SectionTitle({ badge, title, highlight, subtitle, center = true, light = false }) {
  return (
    <div className={`mb-16 ${center ? 'text-center' : ''}`}>
      {badge && (
        <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-[0.3em] uppercase text-neon-green bg-neon-green/10 border border-neon-green/30 rounded-full mb-4">
          {badge}
        </span>
      )}
      <h2 className={`font-display text-5xl md:text-6xl lg:text-7xl tracking-wider mb-4 ${light ? 'text-white' : 'text-white'}`}>
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={`mt-6 flex gap-2 ${center ? 'justify-center' : ''}`}>
        <div className="h-1 w-16 bg-gradient-to-r from-neon-green to-neon-orange rounded-full" />
        <div className="h-1 w-4 bg-neon-orange/40 rounded-full" />
        <div className="h-1 w-2 bg-neon-green/20 rounded-full" />
      </div>
    </div>
  )
}
