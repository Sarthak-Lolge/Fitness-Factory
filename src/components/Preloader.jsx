import { useEffect, useState } from 'react'

export default function Preloader() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 150)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-dark-900">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-green/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-neon-orange/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-green to-neon-orange flex items-center justify-center shadow-neon-green animate-float">
            <span className="text-black font-display text-2xl font-bold">FF</span>
          </div>
          <div>
            <h1 className="font-display text-3xl tracking-widest gradient-text">FITNESS FACTORY</h1>
            <p className="text-gray-400 text-xs tracking-[0.3em] uppercase">Health Club</p>
          </div>
        </div>

        {/* Spinning dumbbell graphic */}
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 border-4 border-neon-green/20 rounded-full animate-spin-slow" />
          <div className="absolute inset-2 border-4 border-neon-orange/20 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl">🏋️</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-64">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>Loading...</span>
            <span className="text-neon-green">{Math.min(Math.round(progress), 100)}%</span>
          </div>
          <div className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-neon-green to-neon-orange rounded-full transition-all duration-200"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>

        <p className="text-gray-500 text-sm animate-pulse">Preparing your fitness journey...</p>
      </div>
    </div>
  )
}
