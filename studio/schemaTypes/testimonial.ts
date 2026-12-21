import { defineField, defineType } from 'sanity';

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Customer Review',
  type: 'document',
  fields: [
    defineField({
      name: 'authorLabel',
      title: 'Customer Name or Label',
      type: 'string',
      description: 'Example: "Homeowner" or customer name with permission.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'area',
      title: 'Area in Lahore',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'quote',
      title: 'Review Quote',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'projectImage',
      title: 'Project Photo (optional)',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'permissionConfirmed',
      title: 'Customer Permission Confirmed',
      type: 'boolean',
      description: 'Only reviews with this box checked will appear on the website.',
      initialValue: false,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'authorLabel',
      subtitle: 'area',
      media: 'projectImage',
      permissionConfirmed: 'permissionConfirmed',
    },
    prepare({ title, subtitle, media, permissionConfirmed }) {
      return {
        title: permissionConfirmed ? title : `[Draft / No Permission] ${title}`,
        subtitle,
        media,
      };
    },
  },
});
