import { motion } from 'framer-motion'
import { Trophy, MapPin, Calendar } from 'lucide-react'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { experience } from '@/data/experience'

function TimelineItem({ item, index }: { item: typeof experience[0]; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 })
  const reduced = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-8 pb-12 last:pb-0"
    >
      {/* Connector line */}
      <div
        className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-amber-400/30 via-white/8 to-transparent"
        aria-hidden="true"
      />

      {/* Dot */}
      <div
        className="absolute left-[-4px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-amber-400 bg-[#0A0A0A]"
        aria-hidden="true"
      />

      <div className="glass rounded-2xl p-6 hover:border-amber-400/15 transition-all duration-300">
        {/* Header */}
        <div className="flex flex-wrap items-start gap-3 justify-between mb-4">
          <div>
            <h3 className="font-mono text-sm font-semibold text-white tracking-wide">
              {item.company}
            </h3>
            <p className="font-sans text-neutral-400 text-sm mt-0.5">{item.role}</p>
          </div>
          {item.award && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/20">
              <Trophy size={11} className="text-amber-400" />
              <span className="font-mono text-[10px] text-amber-400 tracking-wide">{item.award}</span>
            </div>
          )}
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 mb-5">
          <span className="flex items-center gap-1.5 font-mono text-xs text-neutral-600">
            <Calendar size={11} />
            {item.period}
          </span>
          <span className="flex items-center gap-1.5 font-mono text-xs text-neutral-600">
            <MapPin size={11} />
            {item.location}
          </span>
        </div>

        {/* Highlights */}
        <ul className="flex flex-col gap-2" aria-label={`Highlights at ${item.company}`}>
          {item.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-500 leading-relaxed">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-amber-400/50 flex-shrink-0" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export function Experience() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.05 })
  const reduced = useReducedMotion()

  return (
    <section id="experience" className="py-28 px-4 sm:px-6" aria-label="Work experience">
      <div className="max-w-7xl mx-auto">
        <motion.p
          ref={ref}
          initial={reduced ? false : { opacity: 0, x: -12 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs text-amber-400 tracking-[0.2em] uppercase mb-4"
        >
          / Experience
        </motion.p>
        <motion.h2
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl text-white mb-14 leading-tight"
        >
          Where I've{' '}
          <em className="text-gradient-amber not-italic">built.</em>
        </motion.h2>

        <div className="max-w-3xl">
          {experience.map((item, i) => (
            <TimelineItem key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
