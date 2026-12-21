import { defineArrayMember, defineField, defineType } from 'sanity';
import { PROJECT_CATEGORIES } from './siteSettings';

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      description: 'Example: Sliding Steel Main Gate',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [...PROJECT_CATEGORIES],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'area',
      title: 'Area in Lahore (optional)',
      type: 'string',
      description: 'Example: Johar Town, Lahore (no house numbers). Helpful for local trust.',
    }),
    defineField({
      name: 'year',
      title: 'Year Completed (optional)',
      type: 'number',
      validation: (rule) => rule.integer().min(2000).max(new Date().getFullYear()),
    }),
    defineField({
      name: 'featured',
      title: 'Show on Home Page',
      type: 'boolean',
      description: 'Featured projects also appear first in the gallery.',
      initialValue: false,
    }),
    defineField({
      name: 'displayOrder',
      title: 'Priority / Order (optional)',
      type: 'number',
      description: 'Lower numbers appear first (e.g. 1, 2, 3). Leave blank to sort by newest.',
      validation: (rule) => rule.integer().min(1),
    }),
    defineField({
      name: 'coverImage',
      title: 'Main Finished Photo',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text (optional)',
          type: 'string',
          description: 'Leave blank to auto-generate from the project title.',
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'beforeImage',
      title: 'Before / Fabrication Photo (optional)',
      type: 'image',
      description: 'If set, used in the Compare Slider on the home page.',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text (optional)',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'extraImages',
      title: 'Extra Photos (optional, max 5)',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text (optional)',
              type: 'string',
            }),
          ],
        }),
      ],
      validation: (rule) => rule.max(5),
    }),
    defineField({
      name: 'note',
      title: 'One-Line Note (optional)',
      type: 'string',
      description: 'Short factual note about the build or finish.',
      validation: (rule) => rule.max(300),
    }),
  ],
  orderings: [
    {
      title: 'Newest First',
      name: 'yearDesc',
      by: [
        { field: 'year', direction: 'desc' },
        { field: '_createdAt', direction: 'desc' },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'area',
      media: 'coverImage',
      year: 'year',
    },
    prepare({ title, subtitle, media, year }) {
      return {
        title,
        subtitle: [subtitle, year].filter(Boolean).join(' · '),
        media,
      };
    },
  },
});
