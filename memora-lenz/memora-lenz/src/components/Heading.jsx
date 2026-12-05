export default function Heading({ eyebrow, title, text, as: Tag = 'h2' }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <Tag className="text-4xl sm:text-5xl">{title}</Tag>
      {text && <p className="mt-4 text-forest/70">{text}</p>}
    </div>
  )
}
