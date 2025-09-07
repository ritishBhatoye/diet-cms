import {createClient} from '@sanity/client'

const client = createClient({
  projectId: 'arqvnvf5',
  dataset: 'production',
  useCdn: false,
  apiVersion: '2023-01-01',
  token:
    'skfZ0LhwBfh5YOeqP1opp2KG1K3GSyZIuZC5cRRVRxkBRWipfd3ukKwMDejMRE8U5svYreKO1if7IT4bJk2EqCVWdbh3BpSgxnO4SqBGnLLRIgaz01lKE5OP9Gxt3jy0jx5OQLSQprDPyEesiErmurY2VvEhDGSQiUEGkt0TkaeuaxruckPK', // Add a token with write access if required
})

const foodItems = [
  {
    name: 'Quinoa Salad',
    description: 'A protein-rich grain salad with fresh vegetables.',
    calories: 220,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Bowl of quinoa salad',
    },
  },
  {
    name: 'Grilled Salmon',
    description: 'Omega-3 rich grilled salmon fillet.',
    calories: 250,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Grilled salmon fillet',
    },
  },
  {
    name: 'Greek Yogurt',
    description: 'High-protein, low-fat Greek yogurt.',
    calories: 100,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Cup of Greek yogurt',
    },
  },
  {
    name: 'Avocado Toast',
    description: 'Whole grain toast topped with fresh avocado.',
    calories: 180,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Avocado on toast',
    },
  },
  {
    name: 'Berry Smoothie',
    description: 'Mixed berries blended with yogurt.',
    calories: 150,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Glass of berry smoothie',
    },
  },
  {
    name: 'Kale Chips',
    description: 'Crispy baked kale chips, a healthy snack.',
    calories: 90,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Bowl of kale chips',
    },
  },
  {
    name: 'Chia Pudding',
    description: 'Chia seeds soaked in almond milk with fruit.',
    calories: 120,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Glass of chia pudding',
    },
  },
  {
    name: 'Lentil Soup',
    description: 'Hearty soup made with lentils and vegetables.',
    calories: 180,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Bowl of lentil soup',
    },
  },
  {
    name: 'Spinach Omelette',
    description: 'Egg omelette with fresh spinach and herbs.',
    calories: 160,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Spinach omelette',
    },
  },
  {
    name: 'Hummus & Veggies',
    description: 'Classic hummus served with assorted vegetables.',
    calories: 130,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Hummus and vegetables',
    },
  },
  {
    name: 'Brown Rice Bowl',
    description: 'Brown rice with grilled chicken and veggies.',
    calories: 300,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Brown rice bowl',
    },
  },
  {
    name: 'Edamame',
    description: 'Steamed edamame pods sprinkled with sea salt.',
    calories: 110,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Bowl of edamame',
    },
  },
  {
    name: 'Roasted Chickpeas',
    description: 'Crunchy roasted chickpeas, a protein snack.',
    calories: 140,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Roasted chickpeas',
    },
  },
  {
    name: 'Sweet Potato Fries',
    description: 'Baked sweet potato fries, lightly seasoned.',
    calories: 170,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Sweet potato fries',
    },
  },
  {
    name: 'Broccoli Stir Fry',
    description: 'Broccoli and mixed veggies stir-fried in olive oil.',
    calories: 130,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Broccoli stir fry',
    },
  },
  {
    name: 'Fruit Salad',
    description: 'A mix of seasonal fresh fruits.',
    calories: 90,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Bowl of fruit salad',
    },
  },
  {
    name: 'Tofu Stir Fry',
    description: 'Tofu cubes stir-fried with vegetables.',
    calories: 200,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Tofu stir fry',
    },
  },
  {
    name: 'Oatmeal',
    description: 'Warm oatmeal with berries and honey.',
    calories: 160,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Bowl of oatmeal',
    },
  },
  {
    name: 'Veggie Wrap',
    description: 'Whole wheat wrap filled with fresh veggies.',
    calories: 210,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Veggie wrap',
    },
  },
  {
    name: 'Miso Soup',
    description: 'Traditional Japanese soup with tofu and seaweed.',
    calories: 80,
    image: {
      asset: {_type: 'reference', _ref: 'image-placeholder'},
      alt: 'Bowl of miso soup',
    },
  },
]

async function importFoodItems() {
  for (const item of foodItems) {
    const {image, ...rest} = item
    await client.create({
      _type: 'foodItem',
      ...rest,
    })
    console.log(`Created: ${item.name}`)
  }
  console.log('All food items imported!')
}

importFoodItems().catch(console.error)
