import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { education } from '@/data/education'

export function Education() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 })
  const reduced = useReducedMotion()

  return (
    <section id="education" className="py-20 px-4 sm:px-6" aria-label="Education">
      <div className="max-w-7xl mx-auto">
        <motion.p
          ref={ref}
          initial={reduced ? false : { opacity: 0, x: -12 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs text-amber-400 tracking-[0.2em] uppercase mb-10"
        >
          / Education
        </motion.p>

        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
          {education.map((item, i) => (
            <motion.div
              key={item.id}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 hover:border-amber-400/15 transition-all duration-300"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-amber-400/10 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={16} className="text-amber-400" />
                </div>
                <div>
                  <h3 className="font-mono text-xs font-semibold text-white tracking-wide leading-snug">
                    {item.degree}
                  </h3>
                </div>
              </div>
              <p className="font-sans text-sm text-neutral-400 mb-1">{item.institution}</p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                <span className="font-mono text-xs text-neutral-600">{item.location}</span>
                <span className="font-mono text-xs text-amber-400/60">{item.period}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
