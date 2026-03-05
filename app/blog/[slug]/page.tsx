// app/blog/[slug]/page.tsx
import PageHero from '@/components/PageHero'
import { getPostBySlug } from '@/lib/cosmic'

export default async function PostDetailPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="text-3xl font-semibold">Post not found</h1>
      </section>
    )
  }

  return (
    <div>
      <PageHero title={post.title} image={post.metadata?.hero} />
      <section className="px-6 py-12 max-w-4xl mx-auto">
        <div className="flex items-center gap-4 text-sm text-slate-500">
          <span>{post.metadata?.author?.title}</span>
          <span>•</span>
          <span>{post.metadata?.published_date}</span>
        </div>
        <div
          className="prose-content mt-8 text-slate-700"
          dangerouslySetInnerHTML={{ __html: post.metadata?.content || '' }}
        />
      </section>
    </div>
  )
}