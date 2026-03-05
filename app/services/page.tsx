import PageHero from '@/components/PageHero'
import ServicesGrid from '@/components/ServicesGrid'
import { getServices } from '@/lib/cosmic'

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <div>
      <PageHero
        title="Services"
        image={{
          url: 'https://cdn.cosmicjs.com/74a35e40-18ca-11f1-bf9b-2bec9a762ff6-photo-1553877522-43269d4ea984-1772739324149.jpg',
          imgix_url:
            'https://imgix.cosmicjs.com/74a35e40-18ca-11f1-bf9b-2bec9a762ff6-photo-1553877522-43269d4ea984-1772739324149.jpg'
        }}
      />
      <ServicesGrid services={services} />
    </div>
  )
}