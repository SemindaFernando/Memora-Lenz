// src නැත්නම් හෝ load නොවුණොත් placeholder එකක්
import { useState } from 'react'
import Logo from './Logo'

export default function Photo({ src, alt = '', className = '' }) {
  const [failed, setFailed] = useState('')
  if (src && failed !== src)
    return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(src)} className={`object-cover ${className}`} />
  return (
    <div role="img" aria-label={alt} className={`flex items-center justify-center bg-mist ${className}`}>
      <Logo className="w-1/4 max-w-24 opacity-25" />
    </div>
  )
}
