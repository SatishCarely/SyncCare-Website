export default function Mission() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#2DD4C4]/[0.04] blur-[100px] pointer-events-none" />
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <p style={{ fontFamily: 'var(--font-mono)' }} className="text-xs tracking-[0.2em] uppercase text-[#5A5A7A] mb-6">Our Mission</p>
        <blockquote style={{ fontFamily: 'var(--font-display)' }}
          className="text-3xl sm:text-4xl md:text-5xl text-[#F0F0F8] leading-[1.15] mb-10">
          "Healthcare should be{' '}
          <span className="text-[#2DD4C4]">seamless</span>,{' '}
          <span className="text-[#A78BFA]">intelligent</span>, and{' '}
          <span className="text-[#F0F0F8]">human-first</span>."
        </blockquote>
        <p className="text-[#A0A0C0] text-lg leading-relaxed max-w-2xl mx-auto">
          We're a small team with a big conviction: that technology can remove friction from care, not add to it.
          Every product we build starts with the patient, the provider, and the moment that matters most.
        </p>
      </div>
    </section>
  )
}