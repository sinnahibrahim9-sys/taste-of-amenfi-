// Restaurant contact details are centralised here so they can be updated easily.
export const WHATSAPP_NUMBER = '233596652651'
export const CONTACT_EMAIL = 'sinnahibrahim9@gmail.com'
export const RESTAURANT_NAME = 'Taste of Amenfi'
export const RESTAURANT_LOCATION = 'Wassa Akropong, Western Region, Ghana'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export type Dish = {
  name: string
  local: string
  description: string
  price: number | null
  image: string
  tag: string
}

export const dishes: Dish[] = [
  {
    name: 'Jollof Rice',
    local: 'Party Jollof',
    description: 'Tomato-seasoned Ghanaian rice served with grilled chicken and sweet fried plantain.',
    price: 85,
    image: '/images/jollof.png',
    tag: 'Signature',
  },
  {
    name: 'Waakye',
    local: 'Rice & beans',
    description: 'Waakye served with the classic accompaniments: shito, gari, egg and your choice of protein.',
    price: 65,
    image: '/images/waakye.png',
    tag: 'Local favourite',
  },
  {
    name: 'Banku & Tilapia',
    local: 'Grilled fish',
    description: 'Soft fermented-corn banku with grilled tilapia and fresh pepper sauce.',
    price: 120,
    image: '/images/banku.png',
    tag: "Chef's pick",
  },
  {
    name: 'Fufu',
    local: 'Light soup & goat',
    description: 'Traditional cassava-and-plantain fufu served with aromatic light soup.',
    price: 95,
    image: '/images/fufu.png',
    tag: 'Traditional',
  },
]

// Additional Ghanaian favourites are listed without invented prices or availability claims.
export const localFavourites = [
  { name: 'Red Red', description: 'Ghana-style black-eyed beans stew with ripe fried plantain.' },
  { name: 'Kenkey & Fried Fish', description: 'Ga kenkey with crispy fish, fresh pepper and sliced onions.' },
  { name: 'Omo Tuo', description: 'Soft rice balls served with groundnut soup or palm-nut soup.' },
  { name: 'Ampesi & Kontomire', description: 'Boiled yam or plantain with rich kontomire stew.' },
  { name: 'Tuo Zaafi', description: 'Northern Ghanaian TZ served with ayoyo or green leafy soup.' },
  { name: 'Kelewele', description: 'Ripe plantain cubes seasoned with ginger, pepper and spices.' },
  { name: 'Gari Foto', description: 'A savoury gari dish cooked with tomato, onion, egg and vegetables.' },
  { name: 'Boiled Yam & Palava Sauce', description: 'Tender yam served with a flavourful kontomire-based sauce.' },
]
