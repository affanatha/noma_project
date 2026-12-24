export const featuredProducts = [
  {
    id: 'lacey-lounge-chair',
    name: 'Lacey Lounge Chair',
    price: 2499000,
    rating: 4.8,
    reviews: 120,
    image: '/assets/featured-lacey-lounge-chair.jpg',
    description: 'A low-slung lounge chair with a solid wood frame and a soft linen-blend cushion. Made for slow mornings and long reads.',
    details: ['Solid oak frame', 'Removable linen-blend cushions', 'W 72 × D 78 × H 70 cm'],
  },
  {
    id: 'aura-table-lamp',
    name: 'Aura Table Lamp',
    price: 799000,
    rating: 4.9,
    reviews: 98,
    image: '/assets/featured-aura-table-lamp.jpg',
    description: 'A ceramic base topped with a warm fabric shade that casts a soft, golden glow. Sits happily on a bedside or console.',
    details: ['Ceramic base, fabric shade', 'E27 bulb socket (bulb not included)', 'Height 42 cm'],
  },
  {
    id: 'olive-tree-pot',
    name: 'Olive Tree Pot',
    price: 549000,
    rating: 4.7,
    reviews: 76,
    image: '/assets/featured-olive-tree-pot.jpg',
    description: 'A faux olive tree in a matte ceramic pot. All the calm of a Mediterranean courtyard, none of the watering.',
    details: ['Realistic faux foliage', 'Matte ceramic pot', 'Height 110 cm'],
  },
  {
    id: 'nordic-shelf',
    name: 'Nordic Shelf',
    price: 1899000,
    rating: 4.8,
    reviews: 64,
    image: '/assets/featured-nordic-shelf.jpg',
    description: 'A four-tier open shelf in natural wood. Plenty of room for books, plants and the objects you love.',
    details: ['Solid pine with oak veneer', '4 shelves, up to 10 kg each', 'W 70 × D 30 × H 160 cm'],
  },
];

export const bestSellers = [
  {
    id: 'madera-dining-table',
    name: 'Madera Dining Table',
    price: 3499000,
    rating: 4.8,
    reviews: 200,
    image: '/assets/bestseller-madera-dining-table.jpg',
    description: 'A dining table with tapered wooden legs and a smooth natural top that comfortably seats four to six.',
    details: ['Solid oak top and legs', 'Seats 4 to 6', 'W 160 × D 80 × H 75 cm'],
  },
  {
    id: 'virela-armchair',
    name: 'Virela Armchair',
    price: 2299000,
    rating: 4.8,
    reviews: 176,
    image: '/assets/bestseller-virela-armchair.jpg',
    description: 'A deep olive armchair with a curved back and slim black legs. Comfortable enough that you may never leave.',
    details: ['Olive fabric upholstery', 'Powder-coated steel legs', 'W 70 × D 75 × H 80 cm'],
  },
  {
    id: 'lume-pendant-lamp',
    name: 'Lume Pendant Lamp',
    price: 1299000,
    rating: 4.7,
    reviews: 142,
    image: '/assets/bestseller-lume-pendant-lamp.jpg',
    description: 'A dome pendant with a matte finish and a warm inner glow. Hang it over a dining table or a reading corner.',
    details: ['Matte metal shade', 'Adjustable cord, up to 120 cm', 'Shade Ø 40 cm'],
  },
  {
    id: 'rattan-basket',
    name: 'Rattan Basket',
    price: 299000,
    rating: 4.9,
    reviews: 118,
    image: '/assets/bestseller-rattan-basket.jpg',
    description: 'A hand-woven rattan basket with sturdy handles. Great for blankets, laundry or a leafy plant.',
    details: ['Hand-woven natural rattan', 'Two carry handles', 'Ø 38 × H 40 cm'],
  },
];

export const allProducts = [...featuredProducts, ...bestSellers];

export const getProductById = (id) => allProducts.find((product) => product.id === id);
