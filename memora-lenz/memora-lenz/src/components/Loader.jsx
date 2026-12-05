import { useEffect, useState } from 'react'
import mark from '../assets/mark-light.png'
import { site } from '../data/site'

export default function Loader() {
  const [stage, setStage] = useState('loading') // loading → leaving → done

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const leave = setTimeout(() => {
      setStage('leaving')
      document.body.style.overflow = ''
    }, 1800)
    const done = setTimeout(() => setStage('done'), 2500)
    return () => { clearTimeout(leave); clearTimeout(done); document.body.style.overflow = '' }
  }, [])

  if (stage === 'done') return null
  return (
    <div role="status" aria-label="Loading"
      className={`on-dark fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand transition-opacity duration-700 ${stage === 'leaving' ? 'pointer-events-none opacity-0' : ''}`}>
      <div className="flex flex-col items-center [animation:loader-in_.8s_ease-out_both]">
        <img src={mark} alt="" className="w-28" />
        <p className="mt-8 font-serif text-3xl uppercase tracking-[0.2em]">{site.name}</p>
        <p className="font-serif italic text-bone/75">{site.tagline}</p>
        <div className="mt-8 h-px w-48 bg-bone/25">
          <div className="h-full origin-left bg-bone [animation:loader-bar_1.7s_ease-in-out_both]" />
        </div>
      </div>
    </div>
  )
}
