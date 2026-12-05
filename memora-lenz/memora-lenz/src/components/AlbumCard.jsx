import Photo from './Photo'

export default function AlbumCard({ album }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-forest/15 bg-mist">
      <Photo src={album.cover} alt={album.title} className="aspect-[4/3] w-full" />
      <div className="flex flex-1 flex-col items-start gap-4 p-6">
        <div>
          <h3 className="text-3xl">{album.title}</h3>
          {album.date && <p className="text-sm text-forest/70">{album.date}</p>}
        </div>
        {album.link ? (
          <a href={album.link} target="_blank" rel="noreferrer" aria-label={`View album: ${album.title}`} className="btn btn-solid mt-auto rounded-full">
            View album ↗
          </a>
        ) : (
          <span className="mt-auto inline-block rounded-full border border-forest/30 px-7 py-3 text-xs uppercase tracking-[0.2em] text-forest/60">
            Link coming soon
          </span>
        )}
      </div>
    </article>
  )
}
