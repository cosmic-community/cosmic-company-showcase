import Link from 'next/link'
import type { Post } from '@/types'

export default function PostCard({ post }: { post: Post }) {
  const image = post.metadata?.hero?.imgix_url
  const author = post.metadata?.author?.title || 'Unknown Author'
  return (
    <article className="bg-white border border-steel rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {image && (
        <img
          src={`${image}?w=800&h=500&fit=crop&auto=format,compress`}
          alt={post.title}
          width={400}
          height={250}
          className="w-full h-52 object-cover"
        />
      )}
      <div className="p-6">
        <p className="text-xs uppercase tracking-wide text-slate-400">
          {post.metadata?.published_date} • {author}
        </p>
        <h3 className="text-xl font-semibold text-ink mt-2 mb-3">{post.title}</h3>
        <div
          className="text-slate-600 line-clamp-3"
          dangerouslySetInnerHTML={{ __html: post.metadata?.teaser || '' }}
        />
        <Link href={`/blog/${post.slug}`} className="text-sm font-semibold text-primary mt-4 inline-block">
          Read more →
        </Link>
      </div>
    </article>
  )
}