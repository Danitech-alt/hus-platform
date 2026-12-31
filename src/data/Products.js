// price : nombre en FCFA, ou null = "Prix sur demande".
// Photos stockées dans public/images/

const make = (
  slug,
  category,
  usage,
  name,
  price = null,
  extra = {}
) => {
  const {
    imageExtension = 'jpg',
    ...other
  } = extra

  return {
    slug,
    category,
    usage,
    name,
    ref: 'HUS-' + slug.toUpperCase(),
    image: `/images/${slug}.${imageExtension}`,
    price,
    promo: null,
    condition: 'used',
    stock: null,
    warranty: null,
    added: '2026-01-01',

    description: {
      fr: 'Description à compléter',
      en: 'Description to be completed',
    },

    specs: {
      fr: [],
      en: [],
    },

    ...other,
  }
}

export default [
  // ORDINATEURS
  make('pc-1', 'computers', 'civil', 'HP Latitude 15', 450000, {
    imageExtension: 'jpeg',
  }),

  make('pc-2', 'computers', 'office', 'Ordinateur à compléter', null, {
    imageExtension: 'JPG',
  }),

  // TÉLÉPHONES
  make('iphone-13', 'phones', null, 'iPhone 13', 250000, {
    brand: 'apple',
    condition: 'used',
  }),

  // ACCESSOIRES
  make('ecouteurs-1', 'accessories', null, 'Écouteurs Bluetooth', 12000, {
    type: 'earphones',
    condition: 'new',
  }),

  make('clavier-1', 'accessories', null, 'Clavier sans fil', 15000, {
    type: 'keyboard',
    condition: 'new',
  }),

  make('souris-1', 'accessories', null, 'Souris sans fil', 8000, {
    type: 'mouse',
    condition: 'new',
  }),

  make('powerbank-1', 'accessories', null, 'Power Bank', 18000, {
    type: 'powerbank',
    condition: 'new',
  }),
]