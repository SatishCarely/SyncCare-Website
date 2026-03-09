export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-[#2A2A38]/40">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-[#2DD4C4] to-[#14B8A6] flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" stroke="#0A0A0F" strokeWidth="1.5" fill="none"/>
              <path d="M8 5L11 6.75V10.25L8 12L5 10.25V6.75L8 5Z" fill="#0A0A0F"/>
            </svg>
          </div>
          <div>
            <p style={{ fontFamily: 'var(--font-display)' }} className="text-sm text-[#F0F0F8]">SyncCare Technologies</p>
            <p style={{ fontFamily: 'var(--font-mono)' }} className="text-[10px] text-[#5A5A7A] tracking-wide">© {new Date().getFullYear()} · All rights reserved</p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <a href="https://www.carely.co.in/" target="_blank" rel="noopener noreferrer" className="text-sm text-[#5A5A7A] hover:text-[#2DD4C4] transition-colors">Carely</a>
          <span className="w-1 h-1 rounded-full bg-[#2A2A38]" />
          <span className="text-sm text-[#5A5A7A]/40 cursor-not-allowed">Convexa</span>
          <span className="w-1 h-1 rounded-full bg-[#2A2A38]" />
          <a href="mailto:hello@synccare.in" className="text-sm text-[#5A5A7A] hover:text-[#F0F0F8] transition-colors">Contact</a>
        </div>

        <div className="tag bg-[#1A1A24] border border-[#2A2A38] text-[#5A5A7A]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4C4]" style={{ animation: 'pulse-dot 2s ease infinite' }} />
          Building in India
        </div>
      </div>
    </footer>
  )
}