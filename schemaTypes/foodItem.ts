import {defineType} from 'sanity'

export default defineType({
  name: 'foodItem',
  title: 'Food Item',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          description: 'Description of the image for accessibility and SEO.',
        },
      ],
    },
    {
      name: 'calories',
      title: 'Calories',
      type: 'number',
    },
  ],
})
