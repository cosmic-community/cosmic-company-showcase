'use client'

export default function GlobalError() {
  return (
    <section className="px-6 py-20 text-center">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="text-slate-600 mt-4">Please refresh the page or try again later.</p>
    </section>
  )
}