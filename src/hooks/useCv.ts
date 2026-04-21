import { useState, useEffect, useCallback } from 'react'
import { get, set, del } from 'idb-keyval'
import toast from 'react-hot-toast'

const IDB_KEY = 'raihan-cv-blob'
const IDB_TS_KEY = 'raihan-cv-updated-at'
const IDB_COUNT_KEY = 'raihan-cv-download-count'
const DEFAULT_CV_PATH = '/cv/raihan-muhammed-cv.pdf'
const LS_COUNT_KEY = 'cv-download-count'

interface UseCvReturn {
  cvUrl: string | null
  isCustom: boolean
  lastUpdated: Date | null
  downloadCount: number
  downloadCv: () => Promise<void>
  uploadCv: (file: File) => Promise<void>
  revertCv: () => Promise<void>
}

export function useCv(): UseCvReturn {
  const [cvUrl, setCvUrl] = useState<string | null>(null)
  const [isCustom, setIsCustom] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [downloadCount, setDownloadCount] = useState(0)

  useEffect(() => {
    const storedCount = parseInt(localStorage.getItem(LS_COUNT_KEY) ?? '0', 10)
    setDownloadCount(storedCount)

    void (async () => {
      try {
        const blob = await get<Blob>(IDB_KEY)
        const ts = await get<string>(IDB_TS_KEY)
        if (blob) {
          const url = URL.createObjectURL(blob)
          setCvUrl(url)
          setIsCustom(true)
          if (ts) setLastUpdated(new Date(ts))
        } else {
          setCvUrl(DEFAULT_CV_PATH)
        }
      } catch {
        setCvUrl(DEFAULT_CV_PATH)
      }
    })()

    return () => {
      if (cvUrl && cvUrl.startsWith('blob:')) {
        URL.revokeObjectURL(cvUrl)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const downloadCv = useCallback(async () => {
    const url = cvUrl ?? DEFAULT_CV_PATH

    if (!isCustom) {
      try {
        const res = await fetch(DEFAULT_CV_PATH, { method: 'HEAD' })
        if (!res.ok) {
          toast('CV coming soon — check back shortly.', {
            icon: '📄',
            style: { background: '#1A1A1A', color: '#F5F5F5', border: '1px solid #2E2E2E' },
          })
          return
        }
      } catch {
        toast('CV coming soon — check back shortly.', {
          icon: '📄',
          style: { background: '#1A1A1A', color: '#F5F5F5', border: '1px solid #2E2E2E' },
        })
        return
      }
    }

    const a = document.createElement('a')
    a.href = url
    a.download = 'raihan-muhammed-cv.pdf'
    a.click()

    const newCount = downloadCount + 1
    setDownloadCount(newCount)
    localStorage.setItem(LS_COUNT_KEY, String(newCount))

    try {
      await set(IDB_COUNT_KEY, newCount)
    } catch {
      // non-critical
    }

    toast('CV downloaded. Let\'s talk soon.', {
      icon: '✓',
      style: { background: '#1A1A1A', color: '#FBBF24', border: '1px solid #2E2E2E' },
    })
  }, [cvUrl, isCustom, downloadCount])

  const uploadCv = useCallback(async (file: File) => {
    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files are accepted.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File must be under 5MB.')
      return
    }

    const now = new Date().toISOString()
    await set(IDB_KEY, file)
    await set(IDB_TS_KEY, now)

    if (cvUrl && cvUrl.startsWith('blob:')) URL.revokeObjectURL(cvUrl)
    const url = URL.createObjectURL(file)
    setCvUrl(url)
    setIsCustom(true)
    setLastUpdated(new Date(now))

    toast.success('CV updated successfully!')
  }, [cvUrl])

  const revertCv = useCallback(async () => {
    await del(IDB_KEY)
    await del(IDB_TS_KEY)

    if (cvUrl && cvUrl.startsWith('blob:')) URL.revokeObjectURL(cvUrl)
    setCvUrl(DEFAULT_CV_PATH)
    setIsCustom(false)
    setLastUpdated(null)

    toast('Reverted to default CV.', {
      icon: '↩',
      style: { background: '#1A1A1A', color: '#F5F5F5', border: '1px solid #2E2E2E' },
    })
  }, [cvUrl])

  return { cvUrl, isCustom, lastUpdated, downloadCount, downloadCv, uploadCv, revertCv }
}
