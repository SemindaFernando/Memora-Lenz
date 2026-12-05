import { useState } from 'react'
import PhotoCard from './PhotoCard'
import Lightbox from './Lightbox'

export default function Gallery({ photos }) {
  const [index, setIndex] = useState(null)
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {photos.map((p, i) => <PhotoCard key={i} photo={p} onClick={() => setIndex(i)} />)}
      </div>
      {index !== null && <Lightbox photos={photos} index={index} onChange={setIndex} onClose={() => setIndex(null)} />}
    </>
  )
}
