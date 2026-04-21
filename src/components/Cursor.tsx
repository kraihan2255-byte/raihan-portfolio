import { useCursor } from '@/hooks/useCursor'

export function Cursor() {
  const { dotRef, ringRef } = useCursor()

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden lg:block" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring hidden lg:block" aria-hidden="true" />
    </>
  )
}
