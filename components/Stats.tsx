import AnimatedCounter from './AnimatedCounter'

const stats = [
  { value: 2,    suffix: '',  label: 'Products',     sub: 'in development' },
  { value: 1,    suffix: '',  label: 'Live Product', sub: 'carely.co.in'   },
  { value: 100,  suffix: '%', label: 'Healthcare',   sub: 'focused'        },
  { value: 2024, suffix: '',  label: 'Founded',      sub: 'India'          },
]

export default function Stats() {
  return (
    <section className="py-20 px-6 border-y border-[#2A2A38]/40 bg-gradient-to-r from-[#2DD4C4]/[0.02] via-transparent to-[#A78BFA]/[0.02]">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(({ value, suffix, label, sub }) => (
          <div key={label} className="text-center">
            <div style={{ fontFamily: 'var(--font-display)' }} className="text-4xl sm:text-5xl text-[#2DD4C4] mb-1">
              <AnimatedCounter target={value} suffix={suffix} />
            </div>
            <p className="text-[#F0F0F8] text-sm font-medium mb-0.5">{label}</p>
            <p style={{ fontFamily: 'var(--font-mono)' }} className="text-[11px] text-[#5A5A7A] tracking-wider uppercase">{sub}</p>
          </div>
        ))}
      </div>
    </section>
  )
}