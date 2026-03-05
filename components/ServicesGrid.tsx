import type { Service } from '@/types'
import ServiceCard from '@/components/ServiceCard'

export default function ServicesGrid({ services }: { services: Service[] }) {
  if (!services || services.length === 0) {
    return (
      <section className="px-6 py-16 text-center">
        <p className="text-slate-500">No services available yet.</p>
      </section>
    )
  }

  return (
    <section className="px-6 py-16 max-w-6xl mx-auto">
      <h2 className="text-3xl font-semibold text-ink mb-8">Featured Services</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  )
}