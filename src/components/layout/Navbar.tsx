import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Button } from '@/components/ui/Button'
import { useCv } from '@/hooks/useCv'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { downloadCv } = useCv()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[rgba(10,10,10,0.85)] backdrop-blur-md border-b border-white/5'
          : 'bg-transparent',
      )}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between"
        aria-label="Primary navigation"
      >
        {/* Logo */}
        <a href="#hero" className="font-mono text-sm font-bold text-amber-400 tracking-wider underline-reveal">
          RM_
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-xs text-neutral-500 hover:text-white transition-colors underline-reveal tracking-wide"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            variant="outline"
            size="sm"
            onClick={() => void downloadCv()}
            className="hidden md:inline-flex"
          >
            Download CV
          </Button>
          <button
            className="md:hidden p-2 text-neutral-400 hover:text-white"
            aria-label="Toggle menu"
            onClick={() => setOpen(o => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden bg-[#0D0D0D] border-b border-white/5 px-4 pb-4"
          >
            <ul className="flex flex-col gap-3 pt-3">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block font-mono text-sm text-neutral-400 hover:text-white transition-colors py-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => { setOpen(false); void downloadCv() }}
                  className="w-full mt-1"
                >
                  Download CV
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
