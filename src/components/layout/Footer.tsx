import { ArrowUp, Download } from 'lucide-react'
import { useCv } from '@/hooks/useCv'

export function Footer() {
  const { downloadCv } = useCv()

  return (
    <footer className="border-t border-white/5 py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-mono text-xs text-neutral-600">
            Raihan Muhammed · Malappuram, Kerala · {new Date().getFullYear()}
          </p>
          <p className="font-mono text-xs text-neutral-700 mt-1">
            Built with React + Framer Motion
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => void downloadCv()}
            className="flex items-center gap-1.5 font-mono text-xs text-neutral-500 hover:text-amber-400 transition-colors"
          >
            <Download size={12} />
            Download CV
          </button>
          <a
            href="#hero"
            aria-label="Back to top"
            className="flex items-center gap-1.5 font-mono text-xs text-neutral-500 hover:text-white transition-colors"
          >
            <ArrowUp size={12} />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
