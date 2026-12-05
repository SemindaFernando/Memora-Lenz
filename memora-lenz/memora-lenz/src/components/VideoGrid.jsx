import { videos } from '../data/site'

export default function VideoGrid({ limit }) {
  const list = videos.slice(0, limit)
  if (!list.length)
    return <div className="flex aspect-video max-w-3xl items-center justify-center bg-mist"><p className="font-serif text-2xl italic text-forest">Films coming soon</p></div>
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {list.map((v) => (
        <figure key={v.title}>
          {v.youtubeId
            ? <iframe className="aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`} title={v.title} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            : <video className="aspect-video w-full bg-mist" src={v.src} controls preload="metadata" />}
          <figcaption className="mt-3 font-serif text-2xl">{v.title}</figcaption>
        </figure>
      ))}
    </div>
  )
}
