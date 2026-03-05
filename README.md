# Cosmic Company Showcase
![App Preview](https://imgix.cosmicjs.com/750861a0-18ca-11f1-bf9b-2bec9a762ff6-photo-1521737604893-d14cc237f11d-1772739324581.jpg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive company website powered by Cosmic. It showcases services, editorial posts, and dynamic pages, all managed through your Cosmic bucket.

## Features
- Dynamic Home and About pages from Cosmic
- Service listings and detailed service pages
- Blog with categories and author attribution
- Global site settings for site title and tagline
- Responsive UI with modern layout and navigation

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6788e1c3c41bec43e433027b&clone_repository=69a9dca28bdbb2f2019742fb)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a company website with service"

### Code Generation Prompt

> "Based on the content model I created for "Create a content model for a company website with service", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Cosmic SDK
- Marked (Markdown rendering)

## Getting Started

### Prerequisites
- Bun installed on your machine
- A Cosmic bucket with the content models from this project

### Installation
```bash
bun install
bun run dev
```

Create environment variables in your hosting dashboard:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

## Cosmic SDK Examples
```ts
const { objects } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1);
```

## Cosmic CMS Integration
This app uses the [Cosmic SDK](https://www.cosmicjs.com/docs) to fetch globals, pages, services, posts, authors, and categories. All content is loaded server-side with safe error handling and strict TypeScript types.

## Deployment Options
- **Vercel**: Great for Next.js hosting
- **Netlify**: Works for static builds
- **Environment Variables**: Add Cosmic keys in your deployment dashboard

<!-- README_END -->