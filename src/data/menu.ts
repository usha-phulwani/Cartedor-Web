import type { LucideIcon } from 'lucide-react';
import { Croissant, CakeSlice, Sandwich, Coffee, GlassWater, Wine } from 'lucide-react';

// ─── Shared types ────────────────────────────────────────────────────────────

export type BadgeVariant =
  | 'veg' | 'vegan' | 'nuts' | 'signature' | 'popular' | 'alcoholic' | 'available-till';

export interface LineItem {
  name: string;
  price: string;
  note?: string;
  badges?: BadgeVariant[];
}

export interface SubSection {
  heading?: string;
  note?: string;
  items: LineItem[];
}

export interface MenuCategory {
  id: string;
  label: string;
  shortLabel?: string;
  icon: LucideIcon;
  callout?: string;
  sections: SubSection[];
  extras?: LineItem[];
  extrasNote?: string;
}

// ─── Categories ──────────────────────────────────────────────────────────────

export const menuCategories: MenuCategory[] = [
  // ── 1. THE IRRESISTIBLES ──────────────────────────────────────────────────
  {
    id: 'irresistibles',
    label: 'The Irresistibles',
    shortLabel: 'Crêpes · Waffles · Pancakes',
    icon: Croissant,
    callout: 'Freshly made-to-order — never microwaved! Available for crêpes, waffles & pancakes.',
    sections: [
      {
        heading: 'Classic Sweet',
        items: [
          { name: 'Sugar & Lemon', price: '€6.50', badges: ['vegan'] },
        ],
      },
      {
        heading: 'Nutella & Syrup',
        items: [
          { name: 'Nutella / Caramel / Chocolate / Strawberry Syrup', price: '€6.90' },
        ],
      },
      {
        heading: 'Fruit Combos',
        items: [
          { name: 'Nutella + Banana or Strawberry', price: '€9.50', badges: ['popular'] },
        ],
      },
      {
        heading: 'Ice Cream Combos',
        items: [
          { name: 'Nutella + Ice Cream', price: '€9.90', badges: ['popular'] },
        ],
      },
      {
        heading: 'Pistachio Combos',
        items: [
          { name: 'Pistachio Syrup + Cream', price: '€9.90', badges: ['nuts'] },
        ],
      },
      {
        heading: '★ Premium Chef Specials',
        items: [
          {
            name: 'Pistachio Fantasy',
            price: '€12.90',
            note: 'Pistachio syrup, chopped pistachios, cream & a scoop of ice cream',
            badges: ['signature', 'nuts'],
          },
          {
            name: 'Cookies & Cream Delight',
            price: '€11.90',
            note: 'Chocolate syrup, crushed cookies, cream & a scoop of ice cream',
            badges: ['signature'],
          },
          {
            name: 'Fruity',
            price: '€12.90',
            note: 'Maple syrup, seasonal fruit, whipped cream & one scoop of sorbet',
            badges: ['signature', 'vegan'],
          },
        ],
      },
    ],
    extras: [
      { name: 'Extra Scoop of Ice Cream', price: '€3.00' },
      { name: 'Cream / Syrup / Nutella', price: '€1.00' },
      { name: 'Fresh Fruit (Strawberry or Banana)', price: '€2.00', badges: ['vegan'] },
      { name: 'Dry Fruits', price: '€2.00', badges: ['nuts'] },
    ],
    extrasNote: 'Syrups available: Caramel · Chocolate · Strawberry',
  },

  // ── 2. CAKES & PASTRIES ───────────────────────────────────────────────────
  {
    id: 'cakes',
    label: 'Cakes & Pastries',
    icon: CakeSlice,
    callout: 'ADD ONE SCOOP OF ICE CREAM TO ANY PASTRY FOR ONLY €3.00!',
    sections: [
      {
        heading: 'Cakes',
        items: [
          { name: 'Carrot Cake', price: '€6.50', badges: ['veg'] },
          { name: 'Apple & Pecan Pie', price: '€6.50', badges: ['nuts'] },
          { name: 'Apple & Caramel Pie', price: '€5.90' },
          { name: 'Cheesecake', price: '€5.90', badges: ['veg'] },
          { name: 'Brownie + One Scoop of Ice Cream', price: '€6.50', badges: ['signature'] },
        ],
      },
      {
        heading: 'Pastries',
        items: [
          { name: 'Croissant', price: '€2.70' },
          { name: 'Croissant with Filling (Pistachio Syrup or Hazelnut Spread)', price: '€3.90', badges: ['nuts'] },
          { name: 'Donut', price: '€2.50' },
          { name: 'Muffin', price: '€3.50' },
          { name: 'Cookie — Vanilla or Chocolate', price: '€3.50', badges: ['veg'] },
        ],
      },
    ],
  },

  // ── 3. SANDWICHES & ROLLS ─────────────────────────────────────────────────
  {
    id: 'sandwiches',
    label: 'Sandwiches & Rolls',
    icon: Sandwich,
    callout: 'Available till 16:00 Hours · Extra ingredients +€0.50',
    sections: [
      {
        heading: 'Baguette',
        items: [
          { name: 'Chicken with Salad', price: '€6.90' },
          { name: 'Ham and Cheese', price: '€5.90' },
          { name: 'Tuna with Salad', price: '€6.50' },
          { name: 'Ham & Cheese with Salad', price: '€6.90' },
          { name: 'Crispy Chicken with Salad', price: '€7.50', badges: ['popular'] },
        ],
      },
      {
        heading: 'Toastie & Sandwich',
        items: [
          { name: 'Tomato & Cheese Toastie', price: '€4.50', badges: ['veg'] },
          { name: 'Ham and Cheese Toastie', price: '€4.90' },
          { name: 'Ham, Cheese & Onion Toastie', price: '€5.90' },
          { name: 'Ham & Cheese with Salad', price: '€6.90' },
          { name: 'Chicken with Salad', price: '€6.90' },
          { name: 'Crispy Chicken with Salad', price: '€6.90', badges: ['popular'] },
          { name: 'Tuna with Salad', price: '€6.90' },
        ],
      },
      {
        heading: 'Savoury Croissant',
        items: [
          { name: 'Chicken with Salad', price: '€5.90' },
          { name: 'Ham and Cheese', price: '€5.50' },
          { name: 'Tuna with Salad', price: '€5.90' },
          { name: 'Ham & Cheese with Salad', price: '€6.50' },
          { name: 'Crispy Chicken with Salad', price: '€6.50', badges: ['popular'] },
        ],
      },
    ],
  },

  // ── 4. COFFEE & TEAS ─────────────────────────────────────────────────────
  {
    id: 'coffee',
    label: 'Coffee & Tea',
    icon: Coffee,
    sections: [
      {
        heading: 'Espresso Classics',
        items: [
          { name: 'Espresso', price: '€2.00' },
          { name: 'Double Espresso', price: '€3.60' },
          { name: 'Americano', price: '€2.80', note: 'XL €3.20' },
          { name: 'Coffee with Milk (Large)', price: '€3.20', note: 'XL €4.00' },
          { name: 'Café Latte', price: '€4.20' },
          { name: 'Cappuccino', price: '€3.90', note: 'XL €4.50' },
        ],
      },
      {
        heading: 'Canarian Favourites',
        items: [
          { name: 'Cortado Corto (Small Strong Coffee)', price: '€2.50' },
          { name: 'Bombón', price: '€2.50' },
          { name: 'Leche & Leche', price: '€2.90', note: 'XL €3.90' },
          { name: 'Cortado Largo', price: '€2.80' },
          { name: 'Barraquito / Irish Coffee', price: '€6.90', badges: ['signature', 'popular'] },
        ],
      },
      {
        heading: 'Specialty & Sweet',
        items: [
          { name: 'Babychino', price: '€2.50' },
          { name: 'Affogato (with or without Cream)', price: '€5.90', badges: ['signature'] },
          { name: 'Chai / Matcha Latte', price: '€5.90', badges: ['popular'] },
          { name: 'Hot Chocolate', price: '€4.90' },
          { name: 'ColaCao', price: '€3.50' },
        ],
      },
      {
        heading: 'Teas & Infusions',
        items: [
          { name: 'Tea Bag', price: '€2.80' },
          { name: 'Infusions', price: '€3.50' },
          { name: 'Black Tea', price: '€3.50' },
        ],
      },
    ],
    extras: [
      { name: 'Plant Milk upgrade', price: '+€0.50' },
      { name: 'Decaffeinated', price: '+€0.30' },
      { name: 'Extra Coffee Shot', price: '+€1.80' },
      { name: 'Takeaway Coffee Tray', price: '+€0.50' },
    ],
    extrasNote: '* Plant milk options available on all milk-based drinks',
  },

  // ── 5. COLD DRINKS ────────────────────────────────────────────────────────
  {
    id: 'cold',
    label: 'Cold Drinks',
    icon: GlassWater,
    sections: [
      {
        heading: 'Frappes & Iced Coffee',
        items: [
          { name: 'Frappe', price: '€7.00', note: '+€0.50 with Cream', badges: ['popular'] },
          { name: 'Iced Coffee (with or without syrup)', price: '€5.90' },
          { name: 'Iced Matcha (with or without syrup)', price: '€6.90', badges: ['popular'] },
          { name: 'Coffee with Ice Cream', price: '€7.90', badges: ['signature'] },
        ],
      },
      {
        heading: 'Iced Gourmet Teas — all €5.90',
        items: [
          { name: 'Blackberry Black Tea', price: '€5.90' },
          { name: 'Forest Fruits Black Tea', price: '€5.90' },
          { name: 'Peach Black Tea', price: '€5.90' },
          { name: 'Lemon Black Tea', price: '€5.90' },
          { name: 'Passion Fruit Rooibos', price: '€5.90' },
          { name: 'Pear Rooibos', price: '€5.90' },
          { name: 'Green Tea Piña Colada', price: '€5.90' },
          { name: 'Green Tea Mojito', price: '€5.90' },
        ],
      },
      {
        heading: 'Bubble Teas',
        items: [
          { name: 'Matcha Tapioca', price: '€6.90', badges: ['vegan'] },
          { name: 'Taro Tapioca', price: '€6.90', badges: ['vegan'] },
          { name: 'Brown Sugar + Tapioca', price: '€7.50', badges: ['popular'] },
          { name: 'Taro + Litchi Bubbles', price: '€6.90' },
          { name: 'Matcha + Mango Bubbles', price: '€7.50', badges: ['popular'] },
          { name: 'Blackberry + Litchi Bubbles', price: '€6.90' },
          { name: 'Peach + Mango Bubbles', price: '€7.50', badges: ['popular'] },
          { name: 'Passion Fruit + Mango Bubbles', price: '€7.50' },
          { name: 'Forest Fruit + Strawberry Bubbles', price: '€6.90' },
          { name: 'Pera + Strawberry Bubbles', price: '€6.90' },
        ],
      },
      {
        heading: 'Smoothies — all €6.90',
        items: [
          { name: 'Berries Paradise (Strawberry, Blueberry, Cherry, Mango)', price: '€6.90', badges: ['vegan'] },
          { name: 'Caribbean Passion (Pineapple, Mango, Papaya)', price: '€6.90', badges: ['vegan'] },
          { name: 'Tropical Heaven (Melon, Mango, Pineapple, Kiwi)', price: '€6.90', badges: ['vegan'] },
          { name: 'Vitality (Banana, Strawberry)', price: '€6.90', badges: ['vegan'] },
          { name: 'Dragon Fruit Mix (Dragon Fruit, Strawberry, Mango)', price: '€6.90', badges: ['vegan'] },
          { name: 'Delightful (Mango, Banana, Açaí, Blueberry)', price: '€6.90', badges: ['vegan'] },
          { name: 'Tropical Colada (Banana, Pineapple, Coconut)', price: '€6.90', badges: ['vegan'] },
          { name: 'Nature Squeeze (Passion Fruit, Mango, Pineapple, Carrot)', price: '€6.90', badges: ['vegan'] },
        ],
      },
      {
        heading: 'Soft Drinks & Juices',
        items: [
          { name: 'Milkshakes', price: '€7.90', badges: ['popular'] },
          { name: 'Lemonade', price: '€4.90' },
          { name: 'Orange Juice', price: '€5.50', note: 'XL €6.90' },
          { name: 'Smoothie', price: '€6.90' },
          { name: 'Soft Drink Can', price: '€2.90' },
          { name: 'Soft Drink Bottle 500ml', price: '€3.50' },
          { name: 'Water', price: '€1.90' },
          { name: 'Sparkling Water', price: '€2.00' },
          { name: 'CapriSun', price: '€2.50' },
        ],
      },
    ],
    extras: [{ name: 'Plant Milk upgrade', price: '+€0.50' }],
  },

  // ── 6. BAR & ALCOHOLIC DRINKS ─────────────────────────────────────────────
  {
    id: 'bar',
    label: 'Bar & Drinks',
    icon: Wine,
    sections: [
      {
        heading: 'Spirits & Mixers',
        items: [
          { name: 'Gin and Tonic', price: '€7.90', badges: ['alcoholic'] },
          { name: 'Whiskey + Mixer', price: '€7.90', badges: ['alcoholic'] },
          { name: 'Black Label', price: '€7.90', badges: ['alcoholic'] },
          { name: 'Bacardi + Mixer', price: '€7.90', badges: ['alcoholic'] },
          { name: 'Vodka + Mixer', price: '€7.90', badges: ['alcoholic'] },
          { name: 'Baileys', price: '€6.50', badges: ['alcoholic'] },
          { name: 'Brandy', price: '€5.90', badges: ['alcoholic'] },
          { name: 'Hennessy', price: '€9.90', badges: ['alcoholic'] },
        ],
      },
      {
        heading: 'Wine & Bubbles',
        items: [
          { name: 'White / Red Wine', price: '€5.90', badges: ['alcoholic'] },
          { name: 'Cava Freixenet (Mini)', price: '€5.90', badges: ['alcoholic'] },
          { name: 'Sangria ½ Litre', price: '€8.50', badges: ['alcoholic', 'popular'] },
          { name: 'Sangria 1 Litre', price: '€15.90', badges: ['alcoholic', 'popular'] },
        ],
      },
      {
        heading: 'Beers & Ciders',
        items: [
          { name: 'Beer Can 33cl', price: '€2.50', badges: ['alcoholic'] },
          { name: 'Large Beer Can', price: '€3.50', badges: ['alcoholic'] },
          { name: 'Guinness', price: '€4.90', badges: ['alcoholic', 'popular'] },
          { name: 'Magners Cider', price: '€5.50', badges: ['alcoholic', 'popular'] },
        ],
      },
    ],
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export interface Testimonial {
  name: string;
  origin: string;
  rating: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Hannah W.',
    origin: 'Manchester, UK',
    rating: 5,
    text: 'Absolutely incredible! The velvety smooth gelatos are better than anything we\'ve tried in Lanzarote. 5-star service from owners Yogini and Anil — they remembered our names on day two!',
  },
  {
    name: 'Marco D.',
    origin: 'Milan, Italy',
    rating: 5,
    text: 'Impeccable cleanliness and the pistachio fantasy crêpe is life-changing. You can taste the care and passion in every single dish. Rivals any gelateria in Italy.',
  },
  {
    name: 'Lisa & Tom',
    origin: 'Dublin, Ireland',
    rating: 5,
    text: 'The unreal hot toasties are a must! Freshly made-to-order, piping hot, and absolutely delicious. We came back every morning for a barraquito coffee. Best spot on the strip.',
  },
  {
    name: 'Sofie M.',
    origin: 'Berlin, Germany',
    rating: 5,
    text: 'Warm welcome from Yogini and Anil every single visit. The café is spotlessly clean, the coffee is outstanding, and the iced teas are the perfect holiday treat.',
  },
  {
    name: 'James P.',
    origin: 'Sydney, Australia',
    rating: 5,
    text: 'Friendly, gorgeous atmosphere, and the smoothies are fresh and flavourful. The Pistachio Fantasy waffle is next-level — we couldn\'t stop talking about it.',
  },
  {
    name: 'Claire B.',
    origin: 'Toronto, Canada',
    rating: 5,
    text: 'Tripadvisor Travelers\' Choice is well-deserved. Every flavour was perfect, the service from the owners was so personal and warm. A true gem on the strip.',
  },
];
