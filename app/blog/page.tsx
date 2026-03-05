import PageHero from '@/components/PageHero'
import PostsGrid from '@/components/PostsGrid'
import CategoryBadge from '@/components/CategoryBadge'
import { getPosts, getCategories } from '@/lib/cosmic'

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()])

  return (
    <div>
      <PageHero
        title="Insights"
        image={{
          url: 'https://cdn.cosmicjs.com/74ba68b0-18ca-11f1-bf9b-2bec9a762ff6-photo-1504384308090-c894fdcc538d-1772739323822.jpg',
          imgix_url:
            'https://imgix.cosmicjs.com/74ba68b0-18ca-11f1-bf9b-2bec9a762ff6-photo-1504384308090-c894fdcc538d-1772739323822.jpg'
        }}
      />
      <section className="px-6 py-10 max-w-6xl mx-auto">
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <CategoryBadge key={category.id} category={category} />
          ))}
        </div>
        <PostsGrid posts={posts} />
      </section>
    </div>
  )
}