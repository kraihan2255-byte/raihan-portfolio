import { useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, RefreshCw, LogOut, Eye, Download, AlertTriangle, Check } from 'lucide-react'
import { Toaster } from 'react-hot-toast'
import { Button } from '@/components/ui/Button'
import { useCv } from '@/hooks/useCv'
import { useAdminAuth } from '@/hooks/useAdminAuth'
import { cn } from '@/lib/utils'

function LoginForm() {
  const [password, setPassword] = useState('')
  const { login, error } = useAdminAuth()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    login(password)
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
      <Toaster position="top-right" />
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="font-mono text-xs text-amber-400 tracking-[0.2em] uppercase mb-2">Admin Access</div>
          <h1 className="font-serif text-3xl text-white">Portfolio Admin</h1>
        </div>
        <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 flex flex-col gap-4">
          <label className="flex flex-col gap-2">
            <span className="font-mono text-xs text-neutral-500 tracking-wide">Password</span>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="bg-white/5 border border-white/8 rounded-lg px-4 py-2.5 text-sm text-white font-mono placeholder-neutral-700 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-colors"
              placeholder="Enter admin password"
              aria-label="Admin password"
              autoFocus
            />
          </label>
          {error && (
            <p className="font-mono text-xs text-red-400 flex items-center gap-1.5">
              <AlertTriangle size={11} />
              {error}
            </p>
          )}
          <Button type="submit" variant="primary" className="w-full">
            Login
          </Button>
          <p className="font-mono text-[10px] text-neutral-700 text-center leading-relaxed">
            Session is cleared on tab close. Not shared across devices.
          </p>
        </form>
      </div>
    </div>
  )
}

function AdminPanel() {
  const { cvUrl, isCustom, lastUpdated, downloadCount, uploadCv, revertCv, downloadCv } = useCv()
  const { logout } = useAdminAuth()
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files?.length) return
      await uploadCv(files[0])
    },
    [uploadCv],
  )

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragging(false)
      void handleFiles(e.dataTransfer.files)
    },
    [handleFiles],
  )

  return (
    <div className="min-h-screen bg-[#0A0A0A] px-4 py-12">
      <Toaster position="top-right" />
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="font-mono text-xs text-amber-400 tracking-[0.2em] uppercase mb-1">Admin</p>
            <h1 className="font-serif text-3xl text-white">Portfolio Admin</h1>
          </div>
          <button
            onClick={() => { logout(); navigate('/') }}
            className="flex items-center gap-2 font-mono text-xs text-neutral-500 hover:text-red-400 transition-colors"
          >
            <LogOut size={13} />
            Logout
          </button>
        </div>

        {/* Security caveat */}
        <div className="flex items-start gap-3 p-4 bg-amber-400/8 border border-amber-400/20 rounded-xl mb-8">
          <AlertTriangle size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="font-mono text-xs text-amber-400/80 leading-relaxed">
            <strong className="text-amber-400">Frontend-only auth.</strong> The admin password is baked into the
            client bundle and visible to anyone who inspects the source. This is fine for a personal portfolio,
            but wire this to a backend before handling sensitive data.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { label: 'Downloads', value: String(downloadCount) },
            { label: 'CV Source', value: isCustom ? 'Custom (IndexedDB)' : 'Default (/public/cv/)' },
            { label: 'Last Updated', value: lastUpdated ? lastUpdated.toLocaleDateString() : 'Never' },
          ].map(stat => (
            <div key={stat.label} className="glass rounded-xl p-4">
              <div className="font-mono text-[10px] text-neutral-600 tracking-wider uppercase mb-1">{stat.label}</div>
              <div className="font-mono text-sm text-white">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Upload zone */}
        <div
          className={cn(
            'border-2 border-dashed rounded-2xl p-10 flex flex-col items-center gap-4 transition-all duration-200 cursor-pointer mb-4',
            dragging
              ? 'border-amber-400 bg-amber-400/8'
              : 'border-white/10 hover:border-amber-400/30 hover:bg-white/2',
          )}
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          aria-label="Upload CV PDF"
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click() }}
        >
          <div className={cn(
            'w-14 h-14 rounded-2xl flex items-center justify-center transition-colors duration-200',
            dragging ? 'bg-amber-400/20' : 'bg-white/5',
          )}>
            <Upload size={22} className={dragging ? 'text-amber-400' : 'text-neutral-500'} />
          </div>
          <div className="text-center">
            <p className="font-mono text-sm text-neutral-400 mb-1">
              {dragging ? 'Drop to upload' : 'Drag & drop your CV PDF here'}
            </p>
            <p className="font-mono text-xs text-neutral-700">or click to browse · PDF only · max 5MB</p>
          </div>
          {isCustom && (
            <div className="flex items-center gap-1.5 text-emerald-400">
              <Check size={12} />
              <span className="font-mono text-xs">Custom CV active</span>
            </div>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={e => void handleFiles(e.target.files)}
          aria-hidden="true"
        />

        {/* Actions */}
        <div className="flex flex-wrap gap-3 mb-8">
          <Button
            variant="secondary"
            onClick={() => void downloadCv()}
          >
            <Download size={14} />
            Preview Current CV
          </Button>
          {isCustom && (
            <Button
              variant="ghost"
              onClick={() => void revertCv()}
            >
              <RefreshCw size={14} />
              Revert to Default
            </Button>
          )}
          {cvUrl && (
            <Button
              variant="ghost"
              onClick={() => setShowPreview(p => !p)}
            >
              <Eye size={14} />
              {showPreview ? 'Hide' : 'Show'} Preview
            </Button>
          )}
        </div>

        {/* Inline PDF preview */}
        {showPreview && cvUrl && (
          <div className="glass rounded-2xl overflow-hidden" style={{ height: '70vh' }}>
            <iframe
              src={cvUrl}
              title="CV Preview"
              className="w-full h-full"
              aria-label="CV PDF preview"
            />
          </div>
        )}
      </div>
    </div>
  )
}

export function AdminPage() {
  const { isAuthenticated } = useAdminAuth()
  return isAuthenticated ? <AdminPanel /> : <LoginForm />
}
