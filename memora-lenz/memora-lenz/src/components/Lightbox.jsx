import { useEffect, useRef } from 'react'
import Photo from './Photo'

export default function Lightbox({ photos, index, onChange, onClose }) {
  const ref = useRef(null)
  const touch = useRef(0)
  const step = (d) => onChange((index + d + photos.length) % photos.length)

  // <dialog> මගින් focus trap සහ Esc support ලැබේ
  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const photo = photos[index]
  const control = 'px-4 py-3 text-xs uppercase tracking-[0.2em] text-bone hover:underline'

  return (
    <dialog ref={ref} onClose={onClose} aria-label="Photo viewer"
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) }}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) step(d > 0 ? -1 : 1) }}
      className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-brand p-0 text-bone">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-2">
          <span className="px-4 text-sm text-bone/70">{index + 1} / {photos.length}</span>
          <button className={control} onClick={onClose}>Close ✕</button>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center px-4">
          <Photo key={index} src={photo.src} alt={photo.alt} className={photo.src ? 'max-h-full max-w-full !object-contain' : 'aspect-[4/5] h-full max-w-full'} />
        </div>
        <div className="flex justify-between p-2">
          <button className={control} onClick={() => step(-1)}>← Previous</button>
          <button className={control} onClick={() => step(1)}>Next →</button>
        </div>
      </div>
    </dialog>
  )
}
