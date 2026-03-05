import type { CosmicImage } from '@/types'

export default function PageHero({ title, image }: { title: string; image?: CosmicImage }) {
  const imgix = image?.imgix_url
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      {imgix && (
        <img
          src={`${imgix}?w=2400&h=1200&fit=crop&auto=format,compress`}
          alt={title}
          width={1200}
          height={600}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
      )}
      <div className="relative max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-semibold">{title}</h1>
      </div>
    </section>
  )
}