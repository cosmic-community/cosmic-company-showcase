// app/categories/[slug]/page.tsx
import PageHero from '@/components/PageHero'
import PostsGrid from '@/components/PostsGrid'
import { getCategoryBySlug, getPostsByCategory } from '@/lib/cosmic'

export default async function CategoryPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="text-3xl font-semibold">Category not found</h1>
      </section>
    )
  }

  const posts = await getPostsByCategory(category.id)

  return (
    <div>
      <PageHero
        title={category.title}
        image={{
          url: 'https://cdn.cosmicjs.com/74896da0-18ca-11f1-bf9b-2bec9a762ff6-photo-1522071820081-009f0129c71c-1772739323528.jpg',
          imgix_url:
            'https://imgix.cosmicjs.com/74896da0-18ca-11f1-bf9b-2bec9a762ff6-photo-1522071820081-009f0129c71c-1772739323528.jpg'
        }}
      />
      <section className="px-6 py-12 max-w-6xl mx-auto">
        <PostsGrid posts={posts} />
      </section>
    </div>
  )
}