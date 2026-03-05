import PageHero from '@/components/PageHero'
import CTASection from '@/components/CTASection'
import ServicesGrid from '@/components/ServicesGrid'
import { getPageBySlug } from '@/lib/cosmic'
import type { Page } from '@/types'
import { marked } from 'marked'

export default async function HomePage() {
  const page = await getPageBySlug('home')

  if (!page) {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="text-3xl font-semibold">Home page not found</h1>
      </section>
    )
  }

  const htmlContent = page.metadata?.body_content
    ? marked.parse(page.metadata.body_content)
    : ''

  return (
    <div>
      <PageHero title={page.metadata?.page_title || page.title} image={page.metadata?.hero_image} />
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <p className="text-lg text-slate-600">{page.metadata?.intro_text}</p>
        {htmlContent && (
          <div
            className="prose-content mt-8 text-slate-700"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        )}
      </section>
      <ServicesGrid services={page.metadata?.featured_services || []} />
      <CTASection
        title={page.metadata?.cta_text}
        url={page.metadata?.cta_url}
        subtitle="Let’s create something remarkable together."
      />
    </div>
  )
}