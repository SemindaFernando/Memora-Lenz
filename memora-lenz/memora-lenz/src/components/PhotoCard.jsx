import Photo from './Photo'

export default function PhotoCard({ photo, onClick }) {
  return (
    <button onClick={onClick} aria-label={`Open ${photo.alt}`} className="group block w-full overflow-hidden">
      <Photo src={photo.src} alt={photo.alt} className="aspect-[4/5] w-full transition duration-500 group-hover:scale-[1.03]" />
    </button>
  )
}
