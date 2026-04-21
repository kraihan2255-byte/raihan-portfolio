import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { motion } from 'framer-motion'
import { ArrowDown, Download, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useCv } from '@/hooks/useCv'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function Hero() {
  const { downloadCv } = useCv()
  const reduced = useReducedMotion()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    if (reduced || !headingRef.current) return

    const chars = headingRef.current.querySelectorAll('.char')
    const tl = gsap.timeline({ delay: 0.3 })
    tlRef.current = tl

    tl.fromTo(
      chars,
      { y: 80, opacity: 0, rotateX: -40 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.9,
        stagger: 0.025,
        ease: 'power4.out',
      },
    )

    return () => { tl.kill() }
  }, [reduced])

  const nameChars = 'Raihan Muhammed'.split('')

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 hero-grid overflow-hidden"
      aria-label="Hero"
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(251,191,36,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto text-center">
        {/* Status pill */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/8 bg-white/3 mb-10"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot" aria-hidden="true" />
          <span className="font-mono text-xs text-neutral-400 tracking-wide">Available for work</span>
        </motion.div>

        {/* Main heading — character stagger */}
        <h1
          ref={headingRef}
          className="font-serif text-[clamp(3rem,10vw,8rem)] leading-[0.92] tracking-[-0.02em] text-white mb-6"
          style={{ perspective: '800px' }}
          aria-label="Raihan Muhammed"
        >
          {nameChars.map((char, i) => (
            <span
              key={i}
              className="char inline-block"
              style={{
                opacity: reduced ? 1 : 0,
                display: char === ' ' ? 'inline' : 'inline-block',
              }}
            >
              {char === ' ' ? ' ' : char}
            </span>
          ))}
        </h1>

        {/* Role */}
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="font-mono text-lg sm:text-xl text-amber-400 tracking-tight mb-4"
        >
          Full-stack React Developer
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="font-sans text-base sm:text-lg text-neutral-500 max-w-xl mx-auto leading-relaxed mb-10"
        >
          5+ years building cross-platform web and mobile apps from Kerala
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          <Button
            variant="primary"
            size="lg"
            magnetic
            onClick={() => {
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            View Projects
            <ExternalLink size={15} />
          </Button>
          <Button
            variant="secondary"
            size="lg"
            magnetic
            onClick={() => void downloadCv()}
          >
            <Download size={15} />
            Download CV
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] text-neutral-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={reduced ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} className="text-neutral-600" />
        </motion.div>
      </motion.div>
    </section>
  )
}
