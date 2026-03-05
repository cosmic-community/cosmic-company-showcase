import Link from 'next/link'
import type { Category } from '@/types'

export default function CategoryBadge({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="px-4 py-2 rounded-full bg-white border border-steel text-sm text-slate-600 hover:text-ink"
    >
      {category.title}
    </Link>
  )
}