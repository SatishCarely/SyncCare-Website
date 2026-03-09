'use client'

import { useState, useEffect } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 ${
      scrolled ? 'py-3 bg-[#0A0A0F]/80 backdrop-blur-xl border-b border-[#2A2A38]/50' : 'py-6'
    }`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2DD4C4] to-[#14B8A6] flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" stroke="#0A0A0F" strokeWidth="1.5" fill="none"/>
              <path d="M8 5L11 6.75V10.25L8 12L5 10.25V6.75L8 5Z" fill="#0A0A0F"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'var(--font-display)' }} className="text-lg text-[#F0F0F8]">SyncCare</span>
          <span style={{ fontFamily: 'var(--font-mono)' }} className="hidden sm:block text-[10px] text-[#5A5A7A] tracking-widest uppercase pt-0.5">Technologies</span>
        </div>
        <div className="flex items-center gap-2">
          <a href="#products" className="btn-outline text-xs py-2 px-4">Products</a>
          <a href="#waitlist" className="btn-primary text-xs py-2 px-4">Join Waitlist</a>
        </div>
      </div>
    </nav>
  )
}