import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Link2, GitBranch, Copy, Check, Download } from 'lucide-react'
import toast from 'react-hot-toast'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { Button } from '@/components/ui/Button'
import { useCv } from '@/hooks/useCv'

export function Contact() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 })
  const reduced = useReducedMotion()
  const { downloadCv } = useCv()
  const [copied, setCopied] = useState(false)

  const email = 'kadakkadanraihan@gmail.com'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      toast('Email copied!', {
        icon: '✓',
        style: { background: '#1A1A1A', color: '#FBBF24', border: '1px solid #2E2E2E' },
      })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Could not copy — try manually.')
    }
  }

  const links = [
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9562492181',
      href: 'tel:+919562492181',
    },
    {
      icon: Link2,
      label: 'LinkedIn',
      value: 'linkedin.com/in/raihan-muhammed',
      href: 'https://linkedin.com/in/raihan-muhammed',
      external: true,
    },
    {
      icon: GitBranch,
      label: 'GitHub',
      value: 'github.com/raihan-muhammed',
      href: 'https://github.com/raihan-muhammed',
      external: true,
    },
  ]

  return (
    <section id="contact" className="py-28 px-4 sm:px-6" aria-label="Contact">
      <div className="max-w-7xl mx-auto">
        <motion.p
          ref={ref}
          initial={reduced ? false : { opacity: 0, x: -12 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs text-amber-400 tracking-[0.2em] uppercase mb-4"
        >
          / Contact
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — headline + email */}
          <div>
            <motion.h2
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-5xl sm:text-6xl text-white leading-[1.05] mb-6"
            >
              Let's build
              <br />
              <em className="text-gradient-amber not-italic">something real.</em>
            </motion.h2>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-neutral-500 text-base leading-relaxed mb-8 max-w-md"
            >
              Open to full-time roles, contracts, and interesting collaborations.
              Drop me a line — I reply within 24 hours.
            </motion.p>

            {/* Email block */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex items-center gap-3 p-4 glass rounded-xl mb-8 group"
            >
              <Mail size={16} className="text-amber-400 flex-shrink-0" />
              <a
                href={`mailto:${email}`}
                className="font-mono text-sm text-neutral-300 hover:text-amber-400 transition-colors flex-1"
              >
                {email}
              </a>
              <button
                onClick={() => void copyEmail()}
                aria-label="Copy email address"
                className="p-1.5 rounded-md text-neutral-600 hover:text-amber-400 hover:bg-amber-400/10 transition-all duration-200"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </motion.div>

            {/* CV button */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button
                variant="primary"
                size="lg"
                magnetic
                onClick={() => void downloadCv()}
                className="w-full sm:w-auto"
              >
                <Download size={15} />
                Download CV
              </Button>
            </motion.div>
          </div>

          {/* Right — links */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col gap-3"
          >
            {links.map(link => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 p-5 glass rounded-xl hover:border-amber-400/20 hover:bg-amber-400/4 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-400/10 transition-colors duration-200">
                  <link.icon size={16} className="text-neutral-500 group-hover:text-amber-400 transition-colors duration-200" />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-neutral-600 tracking-wider uppercase mb-0.5">
                    {link.label}
                  </div>
                  <div className="font-sans text-sm text-neutral-300 group-hover:text-white transition-colors">
                    {link.value}
                  </div>
                </div>
              </a>
            ))}

            {/* Languages */}
            <div className="p-5 glass rounded-xl mt-2">
              <div className="font-mono text-[10px] text-neutral-600 tracking-wider uppercase mb-3">Languages</div>
              <div className="flex flex-wrap gap-2">
                {['English', 'Malayalam', 'Hindi', 'Tamil'].map(lang => (
                  <span
                    key={lang}
                    className="px-3 py-1 rounded-md font-mono text-xs bg-white/4 text-neutral-400 border border-white/6"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
