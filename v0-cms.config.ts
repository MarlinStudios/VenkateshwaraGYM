import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    gallery: defineCollection({
      label: 'Gym gallery',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        image: fields.image(),
        alt: z.string().min(1),
        category: z.enum(['TRAINING', 'EQUIPMENT', 'GROUP', 'COACHING', 'COMMUNITY']),
        order: z.number().default(0),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
    events: defineCollection({
      label: 'Club events',
      schema: z.object({
        title: z.string().min(1),
        eventDate: fields.date(),
        eventTime: z.string().optional(),
        description: fields.textarea(),
        image: fields.image().optional(),
        location: z.string().default('Venkateshwara Health & Fitness Club, Ichalkaranji'),
        type: z.enum(['WORKSHOP', 'COMMUNITY', 'CHALLENGE', 'OPEN DAY']).default('COMMUNITY'),
        status: z.enum(['draft', 'published']).default('draft'),
      }),
    }),
  },
})
