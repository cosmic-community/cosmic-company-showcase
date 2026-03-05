import Link from 'next/link'
import type { Service } from '@/types'

export default function ServiceCard({ service }: { service: Service }) {
  const image = service.metadata?.featured_image?.imgix_url
  return (
    <article className="bg-white border border-steel rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {image && (
        <img
          src={`${image}?w=800&h=500&fit=crop&auto=format,compress`}
          alt={service.title}
          width={400}
          height={250}
          className="w-full h-52 object-cover"
        />
      )}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-ink mb-2">{service.metadata?.service_name}</h3>
        <p className="text-slate-600 mb-4">{service.metadata?.short_summary}</p>
        <Link href={`/services/${service.slug}`} className="text-sm font-semibold text-primary">
          View service →
        </Link>
      </div>
    </article>
  )
}