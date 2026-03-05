export default function Footer() {
  return (
    <footer className="border-t border-steel bg-white">
      <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-slate-500 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <span>© {new Date().getFullYear()} Cosmic Company Showcase</span>
        <span>Built with Cosmic</span>
      </div>
    </footer>
  )
}