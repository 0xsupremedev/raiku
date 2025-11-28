'use client'

export default function HeroGraphics() {
  return (
    <div className="relative w-full h-full">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid grid-cols-8 gap-4 h-full">
          {Array.from({ length: 64 }).map((_, i) => (
            <div
              key={i}
              className="border border-neon-purple/20 rounded"
              style={{
                animation: `pulse ${2 + Math.random() * 2}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Network lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        {Array.from({ length: 15 }).map((_, i) => {
          const x1 = Math.random() * 400
          const y1 = Math.random() * 400
          const x2 = Math.random() * 400
          const y2 = Math.random() * 400
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="url(#lineGradient)"
              strokeWidth="1"
              opacity="0.3"
            />
          )
        })}
      </svg>

      {/* Floating cubes */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-neon-cyan rounded-sm"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
            opacity: 0.6,
          }}
        />
      ))}

      {/* Chart lines overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-40">
        <svg viewBox="0 0 400 100" className="w-full h-full">
          <path
            d="M 0,80 Q 50,60 100,70 T 200,50 T 300,40 T 400,30"
            fill="none"
            stroke="#ec4899"
            strokeWidth="2"
          />
          <path
            d="M 0,90 Q 50,70 100,80 T 200,60 T 300,50 T 400,40"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="2"
          />
        </svg>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}

