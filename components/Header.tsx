import Link from 'next/link'
import type { Global } from '@/types'

export default function Header({ globals }: { globals: Global | null }) {
  const siteTitle = globals?.metadata?.site_title || 'Company'
  const siteTag = globals?.metadata?.site_tag || 'Creative studio'

  return (
    <header className="border-b border-steel bg-white">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <Link href="/" className="text-2xl font-semibold text-ink">
            {siteTitle}
          </Link>
          <p className="text-sm text-slate-500">{siteTag}</p>
        </div>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <Link href="/about" className="hover:text-ink">
            About
          </Link>
          <Link href="/services" className="hover:text-ink">
            Services
          </Link>
          <Link href="/blog" className="hover:text-ink">
            Blog
          </Link>
        </nav>
      </div>
    </header>
  )
}