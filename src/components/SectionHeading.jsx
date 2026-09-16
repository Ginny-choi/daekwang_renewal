export default function SectionHeading({ title, description }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-bold tracking-tight text-ink lg:text-4xl">{title}</h2>
      {description && (
        <p className="mt-4 text-lg text-ink-soft lg:text-xl">{description}</p>
      )}
    </div>
  )
}
