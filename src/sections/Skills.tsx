import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { skillGroups } from '@/data/skills'
import { cn } from '@/lib/utils'

export function Skills() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.05 })
  const reduced = useReducedMotion()

  return (
    <section id="skills" className="py-28 px-4 sm:px-6" aria-label="Skills">
      <div className="max-w-7xl mx-auto">
        <motion.p
          ref={ref}
          initial={reduced ? false : { opacity: 0, x: -12 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs text-amber-400 tracking-[0.2em] uppercase mb-4"
        >
          / Skills
        </motion.p>
        <motion.h2
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl text-white mb-12 leading-tight"
        >
          The full stack, <em className="text-gradient-cyan not-italic">front to back.</em>
        </motion.h2>

        {/* Bento grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-auto">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.id}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              className={cn(
                'glass rounded-2xl p-5 flex flex-col gap-4 group hover:border-amber-400/15 transition-all duration-300',
                group.span === 'wide' && 'col-span-2',
              )}
            >
              {/* Header */}
              <div className="flex items-center gap-2">
                <span className="text-lg text-amber-400/70 group-hover:text-amber-400 transition-colors duration-200">
                  {group.icon}
                </span>
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  {group.label}
                </span>
              </div>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map(skill => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/4 text-neutral-300 border border-white/6 hover:bg-amber-400/8 hover:text-amber-300 hover:border-amber-400/20 transition-all duration-150 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
