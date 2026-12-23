export interface ShowcaseItem {
  id: string;
  title: string;
  category: string;
  price: string;
  description: string;
  image: string;
  badge: string;
  badgeBg?: string;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'ube-purple',
    title: 'Layered Purple Ube Taro Drink',
    category: 'Specialty Drink',
    price: '€6.90',
    description: 'Vibrant purple taro milk tea with sweet coconut cream & tapioca pearls.',
    image: '/resources/images/ube-iced-tea.jpg',
    badge: 'Purple Ube',
    badgeBg: 'bg-purple-600 text-white',
  },
  {
    id: 'boba-tea',
    title: 'Brown Sugar Bubble Tea',
    category: 'Bubble Tea',
    price: '€7.50',
    description: 'Milk tea with tiger brown sugar syrup & chewy tapioca boba pearls.',
    image: '/resources/images/boba_tea.png',
    badge: 'Bubble Tea',
    badgeBg: 'bg-amber-600 text-white',
  },
  {
    id: 'waffle-strawberry',
    title: 'Belgian Waffle with Strawberries & Chocolate',
    category: 'Made-to-Order Waffle',
    price: '€9.50',
    description: 'Golden waffle with fresh strawberries, vanilla gelato & warm chocolate drizzle.',
    image: '/resources/images/waffle-strawberry.png',
    badge: 'Hot Waffle',
    badgeBg: 'bg-gold-500 text-choc-900 font-bold',
  },
  {
    id: 'crepe-icecream',
    title: 'French Crepe with Ice Cream & Lemon',
    category: 'French Crepe',
    price: '€9.90',
    description: 'Thin crepe folded with ripe strawberries, gelato & lemon sugar or dark chocolate.',
    image: '/resources/images/crepe_icecream_lemon.jpg',
    badge: 'Sweet Crepe',
    badgeBg: 'bg-rose-500 text-white',
  },
  {
    id: 'pancake-stack',
    title: 'Fluffy Pancakes with Strawberries & Syrup',
    category: 'Pancake Stack',
    price: '€9.50',
    description: 'Stack of fluffy pancakes with fresh strawberries, gelato & maple or chocolate sauce.',
    image: '/resources/images/pancake_stack.jpg',
    badge: 'Pancakes',
    badgeBg: 'bg-amber-500 text-choc-900 font-bold',
  },
  {
    id: 'matcha-latte',
    title: 'Iced Ceremonial Matcha Latte',
    category: 'Specialty Tea',
    price: '€6.90',
    description: 'Japanese ceremonial green tea whisked over ice with creamy milk.',
    image: '/resources/images/iced-matcha.jpg',
    badge: 'Matcha',
    badgeBg: 'bg-emerald-600 text-white',
  },
  {
    id: 'iced-coffee',
    title: 'Creamy Caramel Iced Coffee',
    category: 'Iced Coffee',
    price: '€5.90',
    description: 'Double espresso poured over ice cubes, milk & golden caramel syrup.',
    image: '/resources/images/iced_coffee.jpg',
    badge: 'Iced Coffee',
    badgeBg: 'bg-choc-700 text-cream-50',
  },
  {
    id: 'barraquito-coffee',
    title: 'Traditional Canarian Barraquito',
    category: 'Specialty Coffee',
    price: '€6.90',
    description: 'Layered Canarian coffee with condensed milk, Licor 43, espresso & lemon zest.',
    image: '/resources/ReviewPhotos/p17.jpg',
    badge: 'Canarian Classic',
    badgeBg: 'bg-gold-600 text-white',
  },
  {
    id: 'fruit-tea',
    title: 'Forest Fruit & Passion Iced Tea',
    category: 'Gourmet Fruit Tea',
    price: '€5.90',
    description: 'Chilled berry tea infused with passion fruit, fresh lemon & mint over ice.',
    image: '/resources/images/fruit_tea.jpg',
    badge: 'Fruit Iced Tea',
    badgeBg: 'bg-rose-600 text-white',
  },
  {
    id: 'artisan-gelato',
    title: 'Handcrafted Artisan Gelato Scoops',
    category: 'Artisan Gelato',
    price: '€3.00 / scoop',
    description: 'Pistachio, Hazelnut, Salted Caramel & Mango sorbet made fresh daily.',
    image: '/resources/images/artisan_gelato.jpg',
    badge: 'Artisan Gelato',
    badgeBg: 'bg-choc-900 text-gold-300 font-bold',
  },
];
