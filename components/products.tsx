export default function Products() {
  return (
    <section id="products" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <p style={{ fontFamily: 'var(--font-mono)' }} className="text-xs tracking-[0.2em] uppercase text-[#5A5A7A] mb-4">Our Products</p>
          <h2 style={{ fontFamily: 'var(--font-display)' }} className="text-4xl sm:text-5xl text-[#F0F0F8]">
            Built for the future<br /><span className="text-[#5A5A7A]">of healthcare</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Carely — live */}
          <a href="https://www.carely.co.in/" target="_blank" rel="noopener noreferrer"
            className="card-glow group bg-[#1A1A24] rounded-3xl p-8 block transition-all duration-500 hover:-translate-y-1"
            style={{ boxShadow: '0 0 60px rgba(45,212,196,0.06)' }}>
            <div className="flex items-start justify-between mb-8">
              <div>
                <div className="tag bg-[#2DD4C4]/10 text-[#2DD4C4] border border-[#2DD4C4]/20 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4C4]" style={{ animation: 'pulse-dot 2s ease infinite' }} />
                  Live · Visit Now
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-4xl text-[#F0F0F8] mb-1">Carely</h3>
                <p className="text-[#A0A0C0] text-sm">by SyncCare Technologies</p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-[#2DD4C4]/10 border border-[#2DD4C4]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#2DD4C4]">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <p className="text-[#A0A0C0] leading-relaxed mb-8 text-sm">
              A comprehensive healthcare companion that bridges the gap between patients and care providers.
              Smart scheduling, health tracking, and real-time communication — all in one place.
            </p>
            <div className="grid grid-cols-3 gap-2 mb-8">
              {['Smart Scheduling', 'Health Tracking', 'Care Connect'].map((f) => (
                <div key={f} className="bg-[#0A0A0F]/60 rounded-xl px-3 py-2.5 border border-[#2A2A38]/50">
                  <p style={{ fontFamily: 'var(--font-mono)' }} className="text-[10px] text-[#2DD4C4]/70 tracking-wide">{f}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 text-[#2DD4C4] text-sm font-medium group-hover:gap-3 transition-all duration-300">
              <span>Visit carely.co.in</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </a>

          {/* Convexa — coming soon */}
          <div className="card-glow bg-[#1A1A24] rounded-3xl p-8"
            style={{ boxShadow: '0 0 60px rgba(167,139,250,0.04)' }}>
            <div className="flex items-start justify-between mb-8">
              <div>
                <div className="tag bg-[#A78BFA]/10 text-[#A78BFA] border border-[#A78BFA]/20 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] opacity-70" />
                  Coming Soon
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-4xl text-[#F0F0F8] mb-1">Convexa</h3>
                <p className="text-[#A0A0C0] text-sm">by SyncCare Technologies</p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-[#A78BFA]/10 border border-[#A78BFA]/20 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#A78BFA]">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
            <p className="text-[#A0A0C0] leading-relaxed mb-8 text-sm">
              The intelligent communication layer for modern healthcare. Convexa connects care teams,
              streamlines clinical conversations, and ensures nothing falls through the cracks.
            </p>
            <div className="grid grid-cols-3 gap-2 mb-8">
              {['Clinical Chat', 'Team Sync', 'AI Insights'].map((f) => (
                <div key={f} className="bg-[#0A0A0F]/60 rounded-xl px-3 py-2.5 border border-[#2A2A38]/50 opacity-50">
                  <p style={{ fontFamily: 'var(--font-mono)' }} className="text-[10px] text-[#A78BFA]/70 tracking-wide">{f}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 text-[#5A5A7A] text-sm">
              <div className="w-4 h-4 rounded-full border border-[#5A5A7A]/50 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#5A5A7A]/50" />
              </div>
              <span>In development — stay tuned</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}