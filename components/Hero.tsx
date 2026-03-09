export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#2DD4C4]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full bg-[#A78BFA]/5 blur-[100px] pointer-events-none" />

      {/* Orbit rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[500, 650, 800, 950].map((size, i) => (
          <div key={size} className="absolute rounded-full"
            style={{
              width: size, height: size,
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              border: `1px solid ${i % 2 === 0 ? 'rgba(45,212,196,0.06)' : 'rgba(167,139,250,0.04)'}`,
            }}
          />
        ))}
        <div className="absolute rounded-full" style={{
          width: 900, height: 900,
          top: '50%', left: '50%',
          border: '1px solid rgba(45,212,196,0.1)',
          animation: 'spin-orbit 20s linear infinite',
        }}>
          <div style={{
            position: 'absolute', top: -4, left: '50%',
            transform: 'translateX(-50%)',
            width: 8, height: 8, borderRadius: '50%',
            background: 'rgba(45,212,196,0.8)',
            boxShadow: '0 0 12px rgba(45,212,196,0.9)',
          }} />
        </div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24">
        <div className="tag bg-[#2DD4C4]/10 text-[#2DD4C4] border border-[#2DD4C4]/20 mb-8 text-sm px-5 py-2"
          style={{ animation: 'fadeUp 0.8s ease forwards', opacity: 0 }}>
          <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4C4]" style={{ animation: 'pulse-dot 2s ease infinite' }} />
          Coming Soon
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', animation: 'fadeUp 0.8s ease 0.15s forwards', opacity: 0 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.92] mb-8">
          <span className="text-[#F0F0F8]">Where Technology</span><br />
          <span className="shimmer-text">Meets</span><br />
          <span className="text-[#F0F0F8]">Care.</span>
        </h1>

        <p className="text-base sm:text-lg text-[#A0A0C0] max-w-xl mx-auto leading-relaxed mb-12"
          style={{ animation: 'fadeUp 0.8s ease 0.3s forwards', opacity: 0 }}>
          We build intelligent technology that transforms how care is delivered —
          for patients, providers, and the systems that connect them.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animation: 'fadeUp 0.8s ease 0.45s forwards', opacity: 0 }}>
          <a href="#waitlist" className="btn-primary">
            Join the Waitlist
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#products" className="btn-outline">Explore Products</a>
        </div>
      </div>
    </section>
  )
}