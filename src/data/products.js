export const products = [
  {
    id: 'hoodie',
    name: 'Premium Hoodie',
    price: 450,
    hasSizes: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    description: 'Branded EduPro winter jersey with a premium finish and everyday comfort.',
    image: new URL('@/assets/hoodies.png', import.meta.url).href,
  },
 /* {
    id: 'golf',
    name: 'Legacy Golf Shirt',
    price: 300,
    hasSizes: true,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    description: 'Classic EduPro golf shirt for formal presentation, staff wear, and branded events.',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=1974'
  },*/
  {
    id: 'tshirt',
    name: 'Essential T-Shirt',
    price: 300,
    hasSizes: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    description: 'Soft cotton EduPro T-shirt designed for comfort, casual wear, and brand pride.',
    image: new URL('@/assets/t-shirts.png', import.meta.url).href,
  },
  {
    id: 'mug',
    name: 'Innovation Mug',
    price: 60,
    hasSizes: false,
    sizes: [],
    description: 'Ceramic mug for study sessions, office desks, and branded gifting.',
    image: new URL('@/assets/mugs.png', import.meta.url).href,
  }
]
