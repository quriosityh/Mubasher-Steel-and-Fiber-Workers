import { defineArrayMember, defineField, defineType } from 'sanity';

export const PROJECT_CATEGORIES = [
  { title: 'Gates', value: 'gates' },
  { title: 'Grills & Windows', value: 'grills-windows' },
  { title: 'Railings & Stairs', value: 'railings-stairs' },
  { title: 'Shades', value: 'shades' },
  { title: 'Furniture', value: 'furniture' },
  { title: 'Repairs', value: 'repairs' },
  { title: 'Metal Art & Decor', value: 'art-decor' },
] as const;

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'businessName',
      title: 'Business Name',
      type: 'string',
      description: 'Must match Google Business Profile word for word.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Short Tagline',
      type: 'string',
      description: 'One plain-English sentence describing your Lahore metalwork.',
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      description: 'Example: 0300-1234567. Must match Google Business Profile.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp Number',
      type: 'string',
      description: 'Example: 0300-1234567 or +92 300 1234567.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'address',
      title: 'Workshop Address',
      type: 'text',
      rows: 2,
      description: 'Must match Google Business Profile word for word.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'mapsUrl',
      title: 'Google Maps Link',
      type: 'url',
      description: 'Share link to your workshop pin on Google Maps.',
    }),
    defineField({
      name: 'mapsCoords',
      title: 'Map Coordinates (optional)',
      type: 'string',
      description: 'Format: latitude,longitude (for example 31.4697,74.2728).',
    }),
    defineField({
      name: 'hours',
      title: 'Working Hours',
      type: 'string',
      description: 'Example: Mon–Sat, 9:00 AM – 7:00 PM',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'serviceAreas',
      title: 'Areas Served in Lahore',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'yearsInBusiness',
      title: 'Years of Metalworking Experience',
      type: 'number',
      description: 'Update this confirmed figure as the team gains experience.',
      validation: (rule) => rule.integer().min(1).max(150),
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Photo (Best Finished Work)',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'Short description of the gate or metalwork shown.',
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'ownerPhoto',
      title: 'Owner Photo (optional)',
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
      name: 'workshopPhoto',
      title: 'Workshop Photo (optional)',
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
      name: 'qualityPromise',
      title: 'Quality Promise',
      type: 'text',
      rows: 3,
      description: 'How welds, primer, and paint are checked before delivery.',
    }),
    defineField({
      name: 'warrantyNote',
      title: 'Warranty Note',
      type: 'text',
      rows: 2,
      description: 'Only include terms the owner puts in writing.',
    }),
    defineField({
      name: 'googleReviewsUrl',
      title: 'Google Reviews Link (optional)',
      type: 'url',
      description: 'Leave blank until Google Business Profile verification completes.',
    }),
    defineField({
      name: 'services',
      title: 'Services List',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'serviceItem',
          fields: [
            defineField({
              name: 'title',
              title: 'Service Title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'slug',
              title: 'Slug',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'summary',
              title: 'Short Summary',
              type: 'text',
              rows: 2,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'categoryKey',
              title: 'Gallery Category',
              type: 'string',
              options: { list: [...PROJECT_CATEGORIES] },
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'processSteps',
      title: 'Process Steps (01–07)',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'processStep',
          fields: [
            defineField({
              name: 'title',
              title: 'Step Title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Step Description',
              type: 'text',
              rows: 2,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'timelineNote',
              title: 'Timeline Note (optional)',
              type: 'string',
              description: 'Only add timelines the owner stands behind.',
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'pricingFactors',
      title: 'What Affects the Price (no prices)',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'pricingFactor',
          fields: [
            defineField({
              name: 'title',
              title: 'Factor',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Plain-English Explanation',
              type: 'text',
              rows: 2,
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'businessName',
      subtitle: 'address',
    },
  },
});
