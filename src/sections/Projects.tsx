import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { projects, type ProjectCategory } from '@/data/projects'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

type FilterTab = 'All' | ProjectCategory

const tabs: FilterTab[] = ['All', 'Web', 'Mobile', 'Realtime']

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 })
  const reduced = useReducedMotion()

  return (
    <motion.article
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group relative rounded-2xl border border-white/6 overflow-hidden flex flex-col cursor-pointer',
        'hover:border-amber-400/25 transition-all duration-300',
        project.featured && 'md:col-span-2',
      )}
      style={{ background: '#111111' }}
    >
      {/* Gradient image placeholder */}
      <div
        className={cn(
          'relative overflow-hidden',
          project.featured ? 'h-56 sm:h-72' : 'h-44',
        )}
      >
        <div
          className={cn(
            'absolute inset-0 bg-gradient-to-br transition-transform duration-500 group-hover:scale-105',
            project.gradient,
          )}
          aria-hidden="true"
        />
        {/* Grid overlay */}
        <div className="absolute inset-0 hero-grid opacity-30" aria-hidden="true" />

        {/* Project name overlay */}
        <div className="absolute inset-0 flex items-end p-5">
          <span className="font-serif text-2xl text-white/20 font-light">{project.title}</span>
        </div>

        {/* Category badges top-right */}
        <div className="absolute top-4 right-4 flex gap-1.5 flex-wrap justify-end">
          {project.category.map(cat => (
            <Badge
              key={cat}
              variant={cat === 'Realtime' ? 'cyan' : cat === 'Mobile' ? 'amber' : 'neutral'}
            >
              {cat}
            </Badge>
          ))}
        </div>

        {/* Hover arrow */}
        <motion.div
          className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          whileHover={reduced ? {} : { scale: 1.1 }}
        >
          <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center">
            <ArrowUpRight size={14} className="text-[#0A0A0A]" />
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="font-mono text-sm font-semibold text-white tracking-wide group-hover:text-amber-400 transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-neutral-500 text-sm leading-relaxed flex-1">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map(tech => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/4 text-neutral-600 border border-white/6"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export function Projects() {
  const [activeTab, setActiveTab] = useState<FilterTab>('All')
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.05 })
  const reduced = useReducedMotion()

  const filtered = activeTab === 'All'
    ? projects
    : projects.filter(p => p.category.includes(activeTab))

  return (
    <section id="projects" className="py-28 px-4 sm:px-6" aria-label="Projects">
      <div className="max-w-7xl mx-auto">
        <motion.p
          ref={ref}
          initial={reduced ? false : { opacity: 0, x: -12 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs text-amber-400 tracking-[0.2em] uppercase mb-4"
        >
          / Projects
        </motion.p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl text-white leading-tight"
          >
            Things I've{' '}
            <em className="text-gradient-amber not-italic">shipped.</em>
          </motion.h2>

          {/* Filter tabs */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex gap-1 p-1 bg-white/4 rounded-lg border border-white/6 self-start sm:self-auto"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {tabs.map(tab => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'px-3 py-1.5 rounded-md font-mono text-xs tracking-wide transition-all duration-200',
                  activeTab === tab
                    ? 'bg-amber-400 text-[#0A0A0A] font-semibold'
                    : 'text-neutral-500 hover:text-white',
                )}
              >
                {tab}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
