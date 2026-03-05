import Link from 'next/link'

export default function CTASection({
  title,
  url,
  subtitle
}: {
  title?: string
  url?: string
  subtitle: string
}) {
  if (!title || !url) {
    return null
  }

  return (
    <section className="px-6 py-16 bg-primary text-white">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h2 className="text-3xl font-semibold">{title}</h2>
          <p className="text-white/80 mt-2">{subtitle}</p>
        </div>
        <Link
          href={url}
          className="px-6 py-3 bg-white text-primary font-semibold rounded-full inline-flex items-center gap-2"
        >
          Get Started
        </Link>
      </div>
    </section>
  )
}