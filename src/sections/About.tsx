import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const principles = [
  {
    title: 'Ship fast, ship clean',
    body: 'Pragmatic velocity without sacrificing quality. Every feature ships with types, tests, and docs.',
    icon: '⚡',
  },
  {
    title: 'Real-time or bust',
    body: 'Production systems demand live data. Socket.IO, MQTT, and WebSockets are first-class tools, not afterthoughts.',
    icon: '⟁',
  },
  {
    title: 'Lead by mentoring',
    body: 'A team that learns together ships faster. Code reviews, pair programming, and documentation are investments.',
    icon: '◈',
  },
]

const stats = [
  { value: '5+', label: 'Years' },
  { value: '20+', label: 'Projects' },
  { value: '4', label: 'Companies' },
  { value: '1', label: 'Leadership Award' },
]

function AnimatedSection({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const reduced = useReducedMotion()
  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function About() {
  const { ref: sectionRef, inView } = useInView<HTMLDivElement>({ threshold: 0.05 })
  const reduced = useReducedMotion()

  return (
    <section id="about" className="py-28 px-4 sm:px-6" aria-label="About me">
      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <motion.p
          ref={sectionRef}
          initial={reduced ? false : { opacity: 0, x: -12 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs text-amber-400 tracking-[0.2em] uppercase mb-6"
        >
          / About
        </motion.p>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-24 items-start">
          {/* Portrait placeholder */}
          <AnimatedSection>
            <div className="relative">
              <div
                className="w-full aspect-[3/4] max-w-sm rounded-2xl border border-white/6 overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #1A1A1A 0%, #111111 50%, #1A1A1A 100%)',
                }}
                aria-label="Portrait of Raihan Muhammed — placeholder"
              >
                {/* Placeholder grid pattern */}
                <div className="absolute inset-0 hero-grid opacity-30" aria-hidden="true" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <div className="font-serif text-[5rem] text-white/10 leading-none">RM</div>
                  <p className="font-mono text-xs text-neutral-700">[ portrait placeholder ]</p>
                </div>
                {/* Amber corner accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500/50 via-amber-400/30 to-transparent" />
              </div>
              {/* Award badge */}
              <div className="absolute -bottom-5 -right-5 bg-[#1A1A1A] border border-white/8 rounded-xl px-4 py-3 shadow-2xl">
                <div className="font-mono text-xs text-amber-400">🏆 Best Leader</div>
                <div className="font-mono text-[10px] text-neutral-600 mt-0.5">HowinCloud · 2022</div>
              </div>
            </div>
          </AnimatedSection>

          {/* Bio + content */}
          <div className="flex flex-col gap-8">
            <AnimatedSection delay={0.1}>
              <h2 className="font-serif text-4xl sm:text-5xl text-white leading-tight">
                Developer, team lead,{' '}
                <em className="text-gradient-amber not-italic">problem solver.</em>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <p className="text-neutral-400 text-lg leading-relaxed">
                Full-stack React developer with 5+ years building production apps across
                e-commerce, healthcare, fleet management, and SaaS. Strong in real-time systems,
                performance optimization, and leading small teams. Promoted from intern to Team Lead
                in under 2 years at HowinCloud.
              </p>
            </AnimatedSection>

            {/* Principle cards */}
            <AnimatedSection delay={0.2}>
              <div className="grid sm:grid-cols-3 gap-3">
                {principles.map(p => (
                  <div
                    key={p.title}
                    className="glass rounded-xl p-4 hover:border-amber-400/15 transition-all duration-300 group"
                  >
                    <div className="text-xl mb-3 group-hover:scale-110 transition-transform duration-200">
                      {p.icon}
                    </div>
                    <h3 className="font-mono text-xs font-semibold text-white mb-2 tracking-wide">
                      {p.title}
                    </h3>
                    <p className="text-neutral-600 text-xs leading-relaxed">{p.body}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Stats */}
            <AnimatedSection delay={0.25}>
              <div className="grid grid-cols-4 gap-4 pt-4 border-t border-white/5">
                {stats.map(s => (
                  <div key={s.label} className="text-center sm:text-left">
                    <div className="font-serif text-3xl text-amber-400">{s.value}</div>
                    <div className="font-mono text-[10px] text-neutral-600 tracking-wide mt-1">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
