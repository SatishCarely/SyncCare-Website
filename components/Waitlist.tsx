'use client'

import { useState } from 'react'

export default function Waitlist() {
  const [email, setEmail]     = useState('')
  const [name, setName]       = useState('')
  const [product, setProduct] = useState('general')
  const [status, setStatus]   = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const submit = async () => {
    if (!email) return
    setStatus('loading')
    try {
      const res  = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, product }),
      })
      const data = await res.json()
      if (res.ok) { setStatus('success'); setMessage(data.message); setEmail(''); setName('') }
      else        { setStatus('error');   setMessage(data.error || 'Something went wrong.') }
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  return (
    <section id="waitlist" className="py-32 px-6 relative overflow-hidden grid-bg">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#2DD4C4]/[0.04] blur-[120px] pointer-events-none" />
      <div className="max-w-lg mx-auto relative z-10">
        <div className="card-glow bg-[#1A1A24] rounded-3xl p-10" style={{ boxShadow: '0 0 60px rgba(45,212,196,0.06)' }}>
          <div className="text-center mb-8">
            <div className="tag bg-[#2DD4C4]/10 text-[#2DD4C4] border border-[#2DD4C4]/20 mb-5 mx-auto w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4C4]" style={{ animation: 'pulse-dot 2s ease infinite' }} />
              Early Access
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)' }} className="text-4xl text-[#F0F0F8] mb-3">Get early access</h2>
            <p className="text-[#A0A0C0] text-sm leading-relaxed">Be among the first to experience SyncCare products. We'll reach out when we're ready for you.</p>
          </div>

          {status === 'success' ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-[#2DD4C4]/10 border border-[#2DD4C4]/30 flex items-center justify-center mx-auto mb-4">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-[#2DD4C4]">
                  <path d="M5 14l6 6 12-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p style={{ fontFamily: 'var(--font-display)' }} className="text-2xl text-[#F0F0F8] mb-2">You're on the list!</p>
              <p className="text-[#A0A0C0] text-sm">{message}</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label style={{ fontFamily: 'var(--font-mono)' }} className="text-[10px] text-[#5A5A7A] tracking-widest uppercase block mb-1.5">Name</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your name"
                    className="w-full bg-[#0A0A0F] border border-[#2A2A38] rounded-xl px-4 py-3 text-sm text-[#F0F0F8] placeholder:text-[#5A5A7A] outline-none focus:border-[#2DD4C4]/50 transition-colors" />
                </div>
                <div>
                  <label style={{ fontFamily: 'var(--font-mono)' }} className="text-[10px] text-[#5A5A7A] tracking-widest uppercase block mb-1.5">Email *</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"
                    onKeyDown={e => e.key === 'Enter' && submit()}
                    className="w-full bg-[#0A0A0F] border border-[#2A2A38] rounded-xl px-4 py-3 text-sm text-[#F0F0F8] placeholder:text-[#5A5A7A] outline-none focus:border-[#2DD4C4]/50 transition-colors" />
                </div>
              </div>

              <div>
                <label style={{ fontFamily: 'var(--font-mono)' }} className="text-[10px] text-[#5A5A7A] tracking-widest uppercase block mb-1.5">Interested in</label>
                <div className="grid grid-cols-3 gap-2">
                  {[['general','Everything'],['carely','Carely'],['convexa','Convexa']].map(([val, label]) => (
                    <button key={val} onClick={() => setProduct(val)}
                      className={`py-2.5 px-3 rounded-xl border text-sm transition-all duration-200 ${
                        product === val
                          ? 'bg-[#2DD4C4]/10 border-[#2DD4C4]/40 text-[#2DD4C4]'
                          : 'bg-[#0A0A0F] border-[#2A2A38] text-[#5A5A7A] hover:text-[#A0A0C0]'
                      }`}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {status === 'error' && (
                <p style={{ fontFamily: 'var(--font-mono)' }} className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">{message}</p>
              )}

              <button onClick={submit} disabled={status === 'loading' || !email}
                className="btn-primary w-full justify-center py-3.5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
                {status === 'loading'
                  ? <><div className="w-4 h-4 border-2 border-[#0A0A0F]/30 border-t-[#0A0A0F] rounded-full animate-spin" /><span>Joining...</span></>
                  : <><span>Join the Waitlist</span><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></>
                }
              </button>
              <p style={{ fontFamily: 'var(--font-mono)' }} className="text-[10px] text-[#5A5A7A] text-center tracking-wide">No spam, ever. We respect your inbox.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}