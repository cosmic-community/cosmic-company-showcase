// app/services/[slug]/page.tsx
import PageHero from '@/components/PageHero'
import { getServiceBySlug } from '@/lib/cosmic'
import { marked } from 'marked'

export default async function ServiceDetailPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await getServiceBySlug(slug)

  if (!service) {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="text-3xl font-semibold">Service not found</h1>
      </section>
    )
  }

  const htmlContent = service.metadata?.full_description
    ? marked.parse(service.metadata.full_description)
    : ''

  return (
    <div>
      <PageHero title={service.metadata?.service_name || service.title} image={service.metadata?.featured_image} />
      <section className="px-6 py-16 max-w-4xl mx-auto">
        <p className="text-lg text-slate-600">{service.metadata?.short_summary}</p>
        {htmlContent && (
          <div
            className="prose-content mt-8 text-slate-700"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        )}
      </section>
    </div>
  )
}