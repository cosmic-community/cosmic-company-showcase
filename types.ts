export interface CosmicImage {
  url: string
  imgix_url: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata?: Record<string, unknown> | null
  type?: string
  created_at?: string
  modified_at?: string
}

export interface Global extends CosmicObject {
  type?: 'globals'
  metadata?: {
    site_title?: string
    site_tag?: string
  }
}

export interface Category extends CosmicObject {
  type?: 'categories'
  metadata?: Record<string, unknown> | null
}

export interface Author extends CosmicObject {
  type?: 'authors'
  metadata?: {
    image?: CosmicImage
  }
}

export interface Service extends CosmicObject {
  type?: 'services'
  metadata?: {
    service_name?: string
    short_summary?: string
    full_description?: string
    featured_image?: CosmicImage
  }
}

export interface Page extends CosmicObject {
  type?: 'pages'
  metadata?: {
    page_title?: string
    hero_image?: CosmicImage
    intro_text?: string
    body_content?: string
    cta_text?: string
    cta_url?: string
    featured_services?: Service[]
  }
}

export interface Post extends CosmicObject {
  type?: 'posts'
  metadata?: {
    hero?: CosmicImage
    content?: string
    teaser?: string
    author?: Author
    published_date?: string
    categories?: Category[]
  }
}

export interface CosmicResponse<T> {
  objects: T[]
  total?: number
  limit?: number
  skip?: number
}