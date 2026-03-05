import type { Post } from '@/types'
import PostCard from '@/components/PostCard'

export default function PostsGrid({ posts }: { posts: Post[] }) {
  if (!posts || posts.length === 0) {
    return (
      <section className="px-6 py-16 text-center">
        <p className="text-slate-500">No posts published yet.</p>
      </section>
    )
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}