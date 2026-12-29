import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    work: defineCollection({
      label: 'Work',
      body: false,
      schema: z.object({
        title: fields.text(),
        client: fields.text(),
        sector: fields.text().meta({ description: 'Industry or type of business, e.g. Retail' }),
        description: fields
          .textarea()
          .meta({ description: 'Short summary shown on the project card.' }),
        outcome: fields
          .textarea()
          .meta({ description: 'One line on what changed for the client after launch.' }),
        date: fields.date(),
        status: z.enum(['draft', 'published']).default('published'),
        tags: fields.tags().meta({ description: 'Services used on this project.' }),
        cover: z
          .enum(['primary', 'accent', 'ink'])
          .default('primary')
          .meta({
            description: 'Card illustration color. Used when no screenshot image is uploaded.',
          }),
        site: fields
          .text()
          .optional()
          .meta({ description: 'Domain shown in the card illustration, e.g. example.com' }),
        url: fields
          .url()
          .optional()
          .meta({
            description:
              'Full link opened when the project card is clicked, e.g. https://example.com',
          }),
        image: fields.image().optional().meta({ description: 'Screenshot or cover photo.' }),
      }),
      sortBy: 'date',
      sortOrder: 'desc',
    }),
  },
})
