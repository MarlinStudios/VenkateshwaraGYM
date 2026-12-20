import type { MetadataRoute } from 'next'

const siteUrl = 'https://gym-website-build-psi.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteUrl}/club-life`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]
}
