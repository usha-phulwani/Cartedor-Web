export type Language = 'en' | 'es' | 'de' | 'fr';

export interface LanguageInfo {
  code: Language;
  name: string;
  flag: string;
}

export const LANGUAGES: LanguageInfo[] = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
];

export interface TranslationStructure {
  nav: {
    home: string;
    featured: string;
    menu: string;
    testimonials: string;
    location: string;
    callUs: string;
  };
  hero: {
    award: string;
    rating: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    subtitle: string;
    exploreMenu: string;
    findUs: string;
    stats: {
      strip: string;
      tripadvisor: string;
      sections: string;
    };
    badges: {
      freshDaily: string;
      barraquito: string;
      madeToOrder: string;
    };
  };
  showcase: {
    heading: string;
    wishlistAdded: string;
    freshlyPrepared: string;
    select: string;
    items: Array<{
      id: string;
      title: string;
      category: string;
      price: string;
      description: string;
      image: string;
      badge: string;
      badgeBg?: string;
    }>;
  };
  video: {
    badge: string;
    heading: string;
    sub: string;
    badgeMadeFresh: string;
    badgeFreshStrawberries: string;
    pauseVideo: string;
    playVideo: string;
    unmuteVideo: string;
    muteVideo: string;
    caption: string;
    customerFavorite: string;
    hotOffIron: string;
    cardDesc: string;
    highlights: Array<{
      title: string;
      desc: string;
    }>;
    orderButton: string;
  };
  featured: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      title: string;
      price: string;
      description: string;
      image: string;
      tags: string[];
    }>;
    viewAll: string;
  };
  menu: {
    badge: string;
    title: string;
    subtitle: string;
    calloutNotice: string;
    searchPlaceholder: string;
    allCategories: string;
    extrasTitle: string;
    filterAll: string;
    badges: {
      signature: string;
      popular: string;
      vegan: string;
      veg: string;
      nuts: string;
      alcoholic: string;
    };
    categories: Record<string, {
      label: string;
      shortLabel?: string;
      callout?: string;
      sections: Array<{
        heading?: string;
        note?: string;
        items: Array<{
          name: string;
          price: string;
          note?: string;
        }>;
      }>;
      extras?: Array<{ name: string; price: string }>;
      extrasNote?: string;
    }>;
  };
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
    reviews: Array<{
      name: string;
      origin: string;
      rating: number;
      text: string;
    }>;
  };
  location: {
    badge: string;
    title: string;
    addressTitle: string;
    addressText: string;
    stripNote: string;
    hoursTitle: string;
    monSatHours: string;
    sunHours: string;
    amenitiesTitle: string;
    amenities: Array<{ label: string }>;
    email: string;
    phone: string;
    mapLabel: string;
    oceanLabel: string;
    streetLabel: string;
  };
  footer: {
    description: string;
    exploreTitle: string;
    visitTitle: string;
    rights: string;
    locationNote: string;
  };
}

export const translations: Record<Language, TranslationStructure> = {
  en: {
    nav: {
      home: 'Home',
      featured: 'Specialties',
      menu: 'Full Menu',
      testimonials: 'Testimonials',
      location: 'Location & Contact',
      callUs: 'Call Us',
    },
    hero: {
      award: "Tripadvisor Travelers' Choice",
      rating: '4.7 ★',
      titleStart: '',
      titleHighlight: 'Artisan Coffee, Waffles, Crepes, Pancakes, Bubble Teas & Ice Cream in Puerto Del Carmen',
      titleEnd: '',
      subtitle: 'Serving fresh made-to-order waffles, crepes & pancakes, gelato, alongside specialty coffee, Iced Teas & bubble teas.',
      exploreMenu: 'Explore Our Menu',
      findUs: 'Find Us',
      stats: {
        strip: 'On the strip',
        tripadvisor: 'Tripadvisor',
        sections: 'Menu sections',
      },
      badges: {
        freshDaily: 'Fresh Daily',
        barraquito: 'Barraquito',
        madeToOrder: 'Made to order',
      },
    },
    showcase: {
      heading: 'Find everything from vibrant purple ube & bubble teas to golden Belgian waffle .',
      wishlistAdded: 'Added to Wishlist',
      freshlyPrepared: 'Freshly Prepared',
      select: 'Select',
      items: [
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
          image: '/resources/images/caramel_coffee.jpg',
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
      ],
    },
    video: {
      badge: 'Made Fresh To Order',
      heading: 'Watch Our Golden Waffles Come to Life',
      sub: 'Steaming hot batter baked on the iron, topped with fresh strawberries, handcrafted vanilla gelato, and rich warm chocolate drizzle.',
      badgeMadeFresh: 'Made Fresh To Order',
      badgeFreshStrawberries: '🍓 Fresh Strawberries & Gelato',
      pauseVideo: 'Pause video',
      playVideo: 'Play video',
      unmuteVideo: 'Unmute video',
      muteVideo: 'Mute video',
      caption: 'Belgian Waffle with Fresh Strawberries, Artisan Vanilla Gelato & Warm Chocolate Sauce',
      customerFavorite: 'Customer Favorite',
      hotOffIron: 'Hot Off The Iron',
      cardDesc: 'Every waffle, crepe, and pancake is baked fresh right when you order. Pair it with your choice of gelato scoops, Belgian chocolate, caramel or zesty lemon sauce.',
      highlights: [
        { title: 'Belgian Waffles', desc: 'Crispy edges, fluffy center, warm chocolate & strawberries' },
        { title: 'French Crepes', desc: 'Folded with gelato, berries, lemon sugar or Nutella' },
        { title: 'Fluffy Pancakes', desc: 'Stacked high with maple syrup, whipped cream & gelato' },
      ],
      orderButton: 'Order Waffles & Sweet Crepes',
    },
    featured: {
      badge: 'Signature Drinks & Treats',
      title: 'Our Most Popular Refreshments & Delicacies',
      subtitle: 'Cool down on the sunny strip with our purple ube taro drinks, bubble teas, iced matcha, and fresh waffles, crepes & pancakes.',
      items: [
        {
          id: 'ube',
          title: 'Layered Purple Ube Taro Drink',
          price: '€6.90',
          description: 'Vibrant purple taro latte with sweet coconut cream notes and optional chewy tapioca boba.',
          image: '/resources/images/ube-iced-tea.jpg',
          tags: ['Purple Ube', 'House Signature'],
        },
        {
          id: 'boba-tea',
          title: 'Brown Sugar Bubble Tea',
          price: '€7.50',
          description: 'Creamy milk tea with tiger brown sugar syrup, tapioca boba pearls, or fruit popping pearls.',
          image: '/resources/images/boba_tea.png',
          tags: ['Bubble Tea', 'Popular'],
        },
        {
          id: 'matcha',
          title: 'Iced Ceremonial Matcha Latte',
          price: '€6.90',
          description: 'Premium Japanese green tea whisked over ice with velvety milk or oat alternative.',
          image: '/resources/images/matcha_latte.jpg',
          tags: ['Antioxidant Rich', 'Refreshment'],
        },
        {
          id: 'waffle-strawberries',
          title: 'Belgian Waffle with Strawberry & Gelato',
          price: '€9.50',
          description: 'Warm golden Belgian waffle topped with fresh sliced strawberries, gelato, and warm Belgian chocolate.',
          image: '/resources/images/waffle-strawberry.png',
          tags: ['Made-to-Order', 'Best Seller'],
        },
      ],
      viewAll: 'View Full Menu & Drinks',
    },
    menu: {
      badge: 'Artisan Selections',
      title: 'Our Full Menu',
      subtitle: 'From made-to-order waffles to Canarian specialty coffees, explore everything we serve with love.',
      calloutNotice: 'Freshly made to order — never microwaved!',
      searchPlaceholder: 'Search menu items...',
      allCategories: 'All Categories',
      extrasTitle: 'Optional Add-ons & Extras',
      filterAll: 'All Items',
      badges: {
        signature: 'Signature',
        popular: 'Popular',
        vegan: 'Vegan',
        veg: 'Vegetarian',
        nuts: 'Contains Nuts',
        alcoholic: 'Alcoholic',
      },
      categories: {
        irresistibles: {
          label: 'The Irresistibles',
          shortLabel: 'Crêpes · Waffles · Pancakes',
          callout: 'Freshly made-to-order — never microwaved! Available for crêpes, waffles & pancakes.',
          sections: [
            {
              heading: 'Classic Sweet',
              items: [
                { name: 'Sugar & Lemon', price: '€6.50' },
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
                { name: 'Nutella + Banana or Strawberry', price: '€9.50' },
              ],
            },
            {
              heading: 'Ice Cream Combos',
              items: [
                { name: 'Nutella + Ice Cream', price: '€9.90' },
              ],
            },
            {
              heading: 'Pistachio Combos',
              items: [
                { name: 'Pistachio Syrup + Cream', price: '€9.90' },
              ],
            },
            {
              heading: '★ Premium Chef Specials',
              items: [
                {
                  name: 'Pistachio Fantasy',
                  price: '€12.90',
                  note: 'Pistachio syrup, chopped pistachios, cream & a scoop of ice cream',
                },
                {
                  name: 'Cookies & Cream Delight',
                  price: '€11.90',
                  note: 'Chocolate syrup, crushed cookies, cream & a scoop of ice cream',
                },
                {
                  name: 'Fruity Delight',
                  price: '€12.90',
                  note: 'Maple syrup, seasonal fruit, whipped cream & one scoop of sorbet',
                },
              ],
            },
          ],
          extras: [
            { name: 'Extra Scoop of Ice Cream', price: '€3.00' },
            { name: 'Cream / Syrup / Nutella', price: '€1.00' },
            { name: 'Fresh Fruit (Strawberry or Banana)', price: '€2.00' },
            { name: 'Dry Fruits & Nuts', price: '€2.00' },
          ],
          extrasNote: 'Syrups available: Caramel · Chocolate · Strawberry',
        },
        cakes: {
          label: 'Cakes & Pastries',
          callout: 'ADD ONE SCOOP OF ICE CREAM TO ANY PASTRY FOR ONLY €3.00!',
          sections: [
            {
              heading: 'Cakes',
              items: [
                { name: 'Carrot Cake', price: '€6.50' },
                { name: 'Apple & Pecan Pie', price: '€6.50' },
                { name: 'Apple & Caramel Pie', price: '€5.90' },
                { name: 'Cheesecake', price: '€5.90' },
                { name: 'Brownie + One Scoop of Ice Cream', price: '€6.50' },
              ],
            },
            {
              heading: 'Pastries',
              items: [
                { name: 'Butter Croissant', price: '€2.70' },
                { name: 'Croissant with Pistachio / Hazelnut Spread', price: '€3.90' },
                { name: 'Glazed Donut', price: '€2.50' },
                { name: 'Muffin', price: '€3.50' },
                { name: 'Artisan Cookie (Vanilla / Chocolate)', price: '€3.50' },
              ],
            },
          ],
        },
        sandwiches: {
          label: 'Sandwiches & Rolls',
          callout: 'Available till 16:00 Hours · Extra ingredients +€0.50',
          sections: [
            {
              heading: 'Baguette',
              items: [
                { name: 'Chicken with Salad', price: '€6.90' },
                { name: 'Ham and Cheese', price: '€5.90' },
                { name: 'Tuna with Salad', price: '€6.50' },
                { name: 'Ham & Cheese with Salad', price: '€6.90' },
                { name: 'Crispy Chicken with Salad', price: '€7.50' },
              ],
            },
            {
              heading: 'Toastie & Sandwich',
              items: [
                { name: 'Tomato & Cheese Toastie', price: '€4.50' },
                { name: 'Ham and Cheese Toastie', price: '€4.90' },
                { name: 'Ham, Cheese & Onion Toastie', price: '€5.90' },
                { name: 'Ham & Cheese with Salad', price: '€6.90' },
                { name: 'Crispy Chicken Toastie', price: '€6.90' },
                { name: 'Tuna Salad Toastie', price: '€6.90' },
              ],
            },
            {
              heading: 'Savoury Croissant',
              items: [
                { name: 'Chicken & Salad Croissant', price: '€5.90' },
                { name: 'Ham & Cheese Croissant', price: '€5.50' },
                { name: 'Tuna Salad Croissant', price: '€5.90' },
                { name: 'Crispy Chicken Croissant', price: '€6.50' },
              ],
            },
          ],
        },
        coffee: {
          label: 'Coffee & Tea',
          sections: [
            {
              heading: 'Espresso Classics',
              items: [
                { name: 'Espresso', price: '€2.00' },
                { name: 'Double Espresso', price: '€3.60' },
                { name: 'Americano', price: '€2.80', note: 'XL €3.20' },
                { name: 'Coffee with Milk (Café con Leche)', price: '€3.20', note: 'XL €4.00' },
                { name: 'Café Latte', price: '€4.20' },
                { name: 'Cappuccino', price: '€3.90', note: 'XL €4.50' },
              ],
            },
            {
              heading: 'Canarian Favourites',
              items: [
                { name: 'Cortado Corto (Short Espresso)', price: '€2.50' },
                { name: 'Bombón (Espresso + Condensed Milk)', price: '€2.50' },
                { name: 'Leche & Leche', price: '€2.90', note: 'XL €3.90' },
                { name: 'Cortado Largo', price: '€2.80' },
                { name: 'Barraquito / Irish Coffee', price: '€6.90' },
              ],
            },
            {
              heading: 'Specialty & Hot Beverages',
              items: [
                { name: 'Babychino', price: '€2.50' },
                { name: 'Affogato (Espresso + Ice Cream)', price: '€5.90' },
                { name: 'Chai / Matcha Latte', price: '€5.90' },
                { name: 'Hot Chocolate', price: '€4.90' },
                { name: 'ColaCao', price: '€3.50' },
              ],
            },
            {
              heading: 'Teas & Infusions',
              items: [
                { name: 'Classic Tea', price: '€2.80' },
                { name: 'Herbal Infusions', price: '€3.50' },
                { name: 'Specialty Black Tea', price: '€3.50' },
              ],
            },
          ],
          extras: [
            { name: 'Plant Milk Upgrade (Oat / Almond / Soy)', price: '+€0.50' },
            { name: 'Decaffeinated Coffee', price: '+€0.30' },
            { name: 'Extra Coffee Shot', price: '+€1.80' },
          ],
          extrasNote: '* Plant milk available for all hot beverages',
        },
        cold: {
          label: 'Cold Drinks',
          sections: [
            {
              heading: 'Frappes & Iced Coffee',
              items: [
                { name: 'Coffee Frappe', price: '€7.00', note: '+€0.50 with Cream' },
                { name: 'Iced Coffee (with or without syrup)', price: '€5.90' },
                { name: 'Iced Matcha Latte', price: '€6.90' },
                { name: 'Coffee with Ice Cream', price: '€7.90' },
              ],
            },
            {
              heading: 'Iced Gourmet Teas — all €5.90',
              items: [
                { name: 'Blackberry Black Tea', price: '€5.90' },
                { name: 'Forest Fruits Tea', price: '€5.90' },
                { name: 'Peach Black Tea', price: '€5.90' },
                { name: 'Lemon Infusion Tea', price: '€5.90' },
                { name: 'Passion Fruit Rooibos', price: '€5.90' },
                { name: 'Green Tea Piña Colada', price: '€5.90' },
                { name: 'Green Tea Mojito', price: '€5.90' },
              ],
            },
            {
              heading: 'Bubble Teas & Taro',
              items: [
                { name: 'Matcha Tapioca Boba', price: '€6.90' },
                { name: 'Taro Tapioca Boba', price: '€6.90' },
                { name: 'Brown Sugar Tapioca Boba', price: '€7.50' },
                { name: 'Matcha + Mango Popping Pearls', price: '€7.50' },
                { name: 'Peach + Mango Popping Pearls', price: '€7.50' },
              ],
            },
            {
              heading: 'Smoothies & Shakes — €6.90',
              items: [
                { name: 'Berries Paradise Smoothie', price: '€6.90' },
                { name: 'Caribbean Passion (Mango & Papaya)', price: '€6.90' },
                { name: 'Tropical Heaven (Melon, Mango, Kiwi)', price: '€6.90' },
                { name: 'Açaí & Dragon Fruit Delight', price: '€6.90' },
                { name: 'Thick Gelato Milkshake', price: '€7.90' },
                { name: 'Fresh Lemonade', price: '€4.90' },
                { name: 'Fresh Orange Juice', price: '€5.50', note: 'XL €6.90' },
              ],
            },
          ],
        },
        bar: {
          label: 'Bar & Drinks',
          sections: [
            {
              heading: 'Spirits & Cocktails',
              items: [
                { name: 'Gin & Tonic', price: '€7.90' },
                { name: 'Whiskey & Mixer', price: '€7.90' },
                { name: 'Rum & Cola', price: '€7.90' },
                { name: 'Vodka & Mixer', price: '€7.90' },
                { name: 'Baileys Irish Cream', price: '€6.50' },
                { name: 'Hennessy Cognac', price: '€9.90' },
              ],
            },
            {
              heading: 'Wine & Sangria',
              items: [
                { name: 'Glass of Spanish White / Red Wine', price: '€5.90' },
                { name: 'Freixenet Cava (Mini Bottle)', price: '€5.90' },
                { name: 'Fresh Fruit Sangria ½ Litre', price: '€8.50' },
                { name: 'Fresh Fruit Sangria 1 Litre', price: '€15.90' },
              ],
            },
            {
              heading: 'Beers & Ciders',
              items: [
                { name: 'Local Beer Can 33cl', price: '€2.50' },
                { name: 'Large Beer Pint', price: '€3.50' },
                { name: 'Guinness Can', price: '€4.90' },
                { name: 'Magners Apple Cider', price: '€5.50' },
              ],
            },
          ],
        },
      },
    },
    testimonials: {
      badge: 'Guest Love',
      title: 'Loved by travellers worldwide',
      subtitle: "A 4.7★ average on Tripadvisor. Here's what our guests say after a visit.",
      reviews: [
        {
          name: 'Hannah W.',
          origin: 'Manchester, UK',
          rating: 5,
          text: "Absolutely incredible! The velvety smooth gelatos are better than anything we've tried in Lanzarote. 5-star service from owners Yogini and Anish — they remembered our names on day two!",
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
          text: "Friendly, gorgeous atmosphere, and the smoothies are fresh and flavourful. The Pistachio Fantasy waffle is next-level — we couldn't stop talking about it.",
        },
        {
          name: 'Claire B.',
          origin: 'Toronto, Canada',
          rating: 5,
          text: "Tripadvisor Travelers' Choice is well-deserved. Every flavour was perfect, the service from the owners was so personal and warm. A true gem on the strip.",
        },
      ],
    },
    location: {
      badge: 'Visit Us',
      title: 'Find us on the strip',
      addressTitle: 'Address',
      addressText: 'Avenida de Las Playas, Aptos Cabrera L-1,\n35510 Puerto Del Carmen, Tías, Lanzarote',
      stripNote: 'On the main tourist strip near the Spar supermarket',
      hoursTitle: 'Opening Hours',
      monSatHours: 'Monday – Saturday: 9:30 AM – 10:00 PM',
      sunHours: 'Sunday: Open in summer',
      amenitiesTitle: 'Terrace & Comfort',
      amenities: [
        { label: 'Free Wi-Fi' },
        { label: 'Sunny Outdoor Terrace' },
        { label: 'Wheelchair Accessible' },
      ],
      email: 'gelateriascoops@gmail.com',
      phone: '0034 928 322 270',
      mapLabel: "You'll find us here",
      oceanLabel: 'Atlantic Ocean',
      streetLabel: 'Avenida de Las Playas',
    },
    footer: {
      description: 'Gelateria on the Puerto Del Carmen strip since 2022. Ice cream, desserts, coffee & more — made with love by Yogini & Anish.',
      exploreTitle: 'Explore',
      visitTitle: 'Visit Us',
      rights: 'Gelateria Carte D\'Or Café Scoops. All rights reserved.',
      locationNote: 'Puerto Del Carmen · Lanzarote · Canary Islands',
    },
  },

  es: {
    nav: {
      home: 'Inicio',
      featured: 'Especialidades',
      menu: 'Menú Completo',
      testimonials: 'Opiniones',
      location: 'Contacto y Ubicación',
      callUs: 'Llamar',
    },
    hero: {
      award: "Premio Travelers' Choice de Tripadvisor",
      rating: '4.7',
      titleStart: '',
      titleHighlight: 'Café Artesanal, Gofres, Crepes, Pancakes, Té de Burbujas y Helados en Puerto Del Carmen',
      titleEnd: '',
      subtitle: 'Gofres, crepes y pancakes recién hechos al momento con fresas, helado y chocolate, junto con café de especialidad, bebidas de ube y tés helados.',
      exploreMenu: 'Explorar Menú',
      findUs: 'Ver Ubicación',
      stats: {
        strip: 'En el paseo marítimo',
        tripadvisor: 'Tripadvisor',
        sections: 'Secciones del menú',
      },
      badges: {
        freshDaily: 'Fresco cada día',
        barraquito: 'Barraquito Canario',
        madeToOrder: 'Hecho al momento',
      },
    },
    showcase: {
      heading: 'Encuentra desde té de ube púrpura vibrante y tés de burbujas hasta gofres belgas dorados .',
      wishlistAdded: 'Añadido a la lista de deseos',
      freshlyPrepared: 'Recién Preparado',
      select: 'Seleccionar',
      items: [
        {
          id: 'ube-purple',
          title: 'Bebida de Ube Taro Púrpura',
          category: 'Bebida de Especialidad',
          price: '€6.90',
          description: 'Té de leche de taro púrpura vibrante con crema dulce de coco y perlas de tapioca.',
          image: '/resources/images/ube-iced-tea.jpg',
          badge: 'Ube Púrpura',
          badgeBg: 'bg-purple-600 text-white',
        },
        {
          id: 'boba-tea',
          title: 'Té de Burbujas Azúcar Moreno',
          category: 'Té de Burbujas',
          price: '€7.50',
          description: 'Té con leche con sirope de azúcar moreno tigre y perlas de tapioca boba.',
          image: '/resources/images/boba_tea.png',
          badge: 'Té de Burbujas',
          badgeBg: 'bg-amber-600 text-white',
        },
        {
          id: 'waffle-strawberry',
          title: 'Gofre Belga con Fresas y Chocolate',
          category: 'Gofre Hecho al Momento',
          price: '€9.50',
          description: 'Gofre dorado con fresas frescas, helado de vainilla y chocolate caliente.',
          image: '/resources/images/waffle-strawberry.png',
          badge: 'Gofre Caliente',
          badgeBg: 'bg-gold-500 text-choc-900 font-bold',
        },
        {
          id: 'crepe-icecream',
          title: 'Crepe Francés con Helado y Limón',
          category: 'Crepe Francés',
          price: '€9.90',
          description: 'Crepe fina con fresas maduras, helado y azúcar de limón o chocolate negro.',
          image: '/resources/images/crepe_icecream.jpg',
          badge: 'Crepe Dulce',
          badgeBg: 'bg-rose-500 text-white',
        },
        {
          id: 'pancake-stack',
          title: 'Pancakes Esponjosos con Fresas y Sirope',
          category: 'Torre de Pancakes',
          price: '€9.50',
          description: 'Torre de pancakes esponjosos con fresas frescas, helado y sirope de arce o chocolate.',
          image: '/resources/images/pancake_stack.jpg',
          badge: 'Pancakes',
          badgeBg: 'bg-amber-500 text-choc-900 font-bold',
        },
        {
          id: 'matcha-latte',
          title: 'Matcha Latte Ceremonial Helado',
          category: 'Té de Especialidad',
          price: '€6.90',
          description: 'Té verde ceremonial japonés batido con hielo y leche cremosa.',
          image: '/resources/images/matcha_latte.jpg',
          badge: 'Matcha',
          badgeBg: 'bg-emerald-600 text-white',
        },
        {
          id: 'iced-coffee',
          title: 'Café Helado con Caramelo',
          category: 'Café Helado',
          price: '€5.90',
          description: 'Doble espresso sobre cubos de hielo, leche y sirope de caramelo dorado.',
          image: '/resources/images/iced_coffee.jpg',
          badge: 'Café Helado',
          badgeBg: 'bg-choc-700 text-cream-50',
        },
        {
          id: 'barraquito-coffee',
          title: 'Barraquito Canario Tradicional',
          category: 'Café de Especialidad',
          price: '€6.90',
          description: 'Café canario por capas con leche condensada, Licor 43, espresso y ralladura de limón.',
          image: '/resources/images/barraquito_coffee.jpg',
          badge: 'Clásico Canario',
          badgeBg: 'bg-gold-600 text-white',
        },
        {
          id: 'fruit-tea',
          title: 'Té Helado de Frutos del Bosque y Maracuyá',
          category: 'Té de Frutas Gourmet',
          price: '€5.90',
          description: 'Té de frutos rojos helado con fruta de la pasión, limón fresco y menta.',
          image: '/resources/images/fruit_tea.jpg',
          badge: 'Té de Frutas',
          badgeBg: 'bg-rose-600 text-white',
        },
        {
          id: 'artisan-gelato',
          title: 'Bolas de Helado Artesanal',
          category: 'Helado Artesanal',
          price: '€3.00 / bola',
          description: 'Pistacho, Avellana, Caramelo Salado y Sorbete de Mango hechos frescos a diario.',
          image: '/resources/images/artisan_gelato.jpg',
          badge: 'Helado Artesanal',
          badgeBg: 'bg-choc-900 text-gold-300 font-bold',
        },
      ],
    },
    video: {
      badge: 'Hecho Recién al Momento',
      heading: 'Mira Cómo Cobran Vida Nuestros Gofres Dorados',
      sub: 'Masa caliente horneada en la gofrera, cubierta con fresas frescas, helado artesanal de vainilla y rico chocolate caliente.',
      badgeMadeFresh: 'Hecho Recién al Momento',
      badgeFreshStrawberries: '🍓 Fresas Frescas y Helado',
      pauseVideo: 'Pausar vídeo',
      playVideo: 'Reproducir vídeo',
      unmuteVideo: 'Activar sonido del vídeo',
      muteVideo: 'Silenciar vídeo',
      caption: 'Gofre Belga con Fresas Frescas, Helado Artesanal de Vainilla y Salsa de Chocolate Caliente',
      customerFavorite: 'Favorito de los Clientes',
      hotOffIron: 'Recién Salido de la Gofrera',
      cardDesc: 'Cada gofre, crepe y pancake se hornea al instante cuando lo pides. Combínalo con tus bolas de helado preferidas, chocolate belga, caramelo o limón.',
      highlights: [
        { title: 'Gofres Belgas', desc: 'Bordes crujientes, centro esponjoso, chocolate caliente y fresas' },
        { title: 'Crepes Francesas', desc: 'Dobladas con helado, frutos rojos, azúcar de limón o Nutella' },
        { title: 'Pancakes Esponjosos', desc: 'Apilados altos con sirope de arce, nata montada y helado' },
      ],
      orderButton: 'Pedir Gofres y Crepes Dulces',
    },
    featured: {
      badge: 'Refrescos Artesanales',
      title: 'Nuestras Especialidades de Verano',
      subtitle: 'Refrescate en la avenida con nuestros lattes helados artesanales, infusiones de ube púrpura y tés fríos gourmet.',
      items: [
        {
          id: 'matcha',
          title: 'Matcha Latte Helado',
          price: '€6.90',
          description: 'Té verde japonés de primera calidad batido con hielo y leche cremosa o alternativa vegetal.',
          image: '/resources/images/matcha_latte.jpg',
          tags: ['Rico en Antioxidantes', 'Popular'],
        },
        {
          id: 'ube',
          title: 'Latte de Ube Púrpura',
          price: '€6.90',
          description: 'Vibrante latte de taro púrpura con notas dulces de crema de coco y perlas boba opcionales.',
          image: '/resources/images/ube-iced-tea.jpg',
          tags: ['Especialidad de la Casa', 'Vibrante'],
        },
        {
          id: 'iced-coffee',
          title: 'Café Latte Helado Cremoso',
          price: '€5.90',
          description: 'Doble espresso sobre hielo, leche y sirope a elegir: caramelo, avellana o vainilla.',
          image: '/resources/images/iced_coffee.jpg',
          tags: ['Extra Energía', 'Clásico'],
        },
        {
          id: 'iced-tea',
          title: 'Té Frío Gourmet de Frutas',
          price: '€5.90',
          description: 'Té recién infusionado de frutos del bosque con fruta de la pasión, limón fresco y menta con hielo.',
          image: '/resources/images/fruit_tea.jpg',
          tags: ['Muy Refrescante', 'Vegano'],
        },
      ],
      viewAll: 'Ver Menú de Bebidas',
    },
    menu: {
      badge: 'Selección Artesanal',
      title: 'Nuestro Menú Completo',
      subtitle: 'Desde crepes y gofres recién hechos hasta cafés de especialidad canaria, descubre todo lo que preparamos con cariño.',
      calloutNotice: '¡Recién hecho al momento, nunca al microondas!',
      searchPlaceholder: 'Buscar en el menú...',
      allCategories: 'Todas las Categorías',
      extrasTitle: 'Ingredientes Adicionales y Extras',
      filterAll: 'Todos los productos',
      badges: {
        signature: 'Especialidad',
        popular: 'Popular',
        vegan: 'Vegano',
        veg: 'Vegetariano',
        nuts: 'Contiene Frutos Secos',
        alcoholic: 'Con Alcohol',
      },
      categories: {
        irresistibles: {
          label: 'Los Irresistibles',
          shortLabel: 'Crepes · Gofres · Tortitas',
          callout: '¡Hecho al momento con ingredientes frescos! Disponible para crepes, gofres y tortitas.',
          sections: [
            {
              heading: 'Dulces Clásicos',
              items: [
                { name: 'Azúcar y Limón', price: '€6.50' },
              ],
            },
            {
              heading: 'Nutella y Siropes',
              items: [
                { name: 'Nutella / Caramelo / Chocolate / Fresa', price: '€6.90' },
              ],
            },
            {
              heading: 'Combinados con Fruta',
              items: [
                { name: 'Nutella + Plátano o Fresa', price: '€9.50' },
              ],
            },
            {
              heading: 'Combinados con Helado',
              items: [
                { name: 'Nutella + Bola de Helado', price: '€9.90' },
              ],
            },
            {
              heading: 'Combinados con Pistacho',
              items: [
                { name: 'Sirope de Pistacho + Nata', price: '€9.90' },
              ],
            },
            {
              heading: '★ Especialidades del Chef',
              items: [
                {
                  name: 'Fantasía de Pistacho',
                  price: '€12.90',
                  note: 'Sirope de pistacho, trocitos de pistacho, nata y bola de helado',
                },
                {
                  name: 'Cookies & Cream Delight',
                  price: '€11.90',
                  note: 'Sirope de chocolate, galletas troceadas, nata y bola de helado',
                },
                {
                  name: 'Especialidad Frutal',
                  price: '€12.90',
                  note: 'Sirope de arce, fruta de temporada, nata montada y bola de sorbete',
                },
              ],
            },
          ],
          extras: [
            { name: 'Bola Extra de Helado', price: '€3.00' },
            { name: 'Nata / Sirope / Nutella', price: '€1.00' },
            { name: 'Fruta Fresca (Fresa o Plátano)', price: '€2.00' },
            { name: 'Frutos Secos', price: '€2.00' },
          ],
          extrasNote: 'Siropes disponibles: Caramelo · Chocolate · Fresa',
        },
        cakes: {
          label: 'Tartas y Bollería',
          callout: '¡AÑADE UNA BOLA DE HELADO A CUALQUIER TARTA POR SOLO €3.00!',
          sections: [
            {
              heading: 'Tartas',
              items: [
                { name: 'Tarta de Zanahoria (Carrot Cake)', price: '€6.50' },
                { name: 'Tarta de Manzana y Nuez Pecana', price: '€6.50' },
                { name: 'Tarta de Manzana y Caramelo', price: '€5.90' },
                { name: 'Tarta de Queso (Cheesecake)', price: '€5.90' },
                { name: 'Brownie Caliente + Bola de Helado', price: '€6.50' },
              ],
            },
            {
              heading: 'Bollería Fresca',
              items: [
                { name: 'Croissant de Mantequilla', price: '€2.70' },
                { name: 'Croissant Relleno de Pistacho / Avellana', price: '€3.90' },
                { name: 'Donut Glaseado', price: '€2.50' },
                { name: 'Muffin', price: '€3.50' },
                { name: 'Galleta Artesanal (Vainilla / Chocolate)', price: '€3.50' },
              ],
            },
          ],
        },
        sandwiches: {
          label: 'Bocadillos y Sándwiches',
          callout: 'Disponible hasta las 16:00 Horas · Ingrediente extra +€0.50',
          sections: [
            {
              heading: 'Baguettes',
              items: [
                { name: 'Pollo con Ensalada', price: '€6.90' },
                { name: 'Jamón y Queso', price: '€5.90' },
                { name: 'Atún con Ensalada', price: '€6.50' },
                { name: 'Jamón, Queso y Ensalada', price: '€6.90' },
                { name: 'Pollo Crujiente con Ensalada', price: '€7.50' },
              ],
            },
            {
              heading: 'Sándwiches y Tostados',
              items: [
                { name: 'Mixto con Tomate y Queso', price: '€4.50' },
                { name: 'Sándwich Jamón y Queso Caliente', price: '€4.90' },
                { name: 'Jamón, Queso y Cebolla', price: '€5.90' },
                { name: 'Sándwich de Pollo Crujiente', price: '€6.90' },
                { name: 'Sándwich de Atún', price: '€6.90' },
              ],
            },
            {
              heading: 'Croissant Salado',
              items: [
                { name: 'Croissant de Pollo y Ensalada', price: '€5.90' },
                { name: 'Croissant de Jamón y Queso', price: '€5.50' },
                { name: 'Croissant de Atún con Ensalada', price: '€5.90' },
                { name: 'Croissant de Pollo Crujiente', price: '€6.50' },
              ],
            },
          ],
        },
        coffee: {
          label: 'Cafetería y Tés',
          sections: [
            {
              heading: 'Clásicos Espresso',
              items: [
                { name: 'Café Solo (Espresso)', price: '€2.00' },
                { name: 'Doble Espresso', price: '€3.60' },
                { name: 'Café Americano', price: '€2.80', note: 'XL €3.20' },
                { name: 'Café con Leche', price: '€3.20', note: 'XL €4.00' },
                { name: 'Café Latte', price: '€4.20' },
                { name: 'Capuchino', price: '€3.90', note: 'XL €4.50' },
              ],
            },
            {
              heading: 'Favoritos Canarios',
              items: [
                { name: 'Cortado Corto', price: '€2.50' },
                { name: 'Café Bombón', price: '€2.50' },
                { name: 'Leche y Leche', price: '€2.90', note: 'XL €3.90' },
                { name: 'Cortado Largo', price: '€2.80' },
                { name: 'Barraquito / Café Irlandés', price: '€6.90' },
              ],
            },
            {
              heading: 'Especialidades y Bebidas Calientes',
              items: [
                { name: 'Babychino', price: '€2.50' },
                { name: 'Affogato (Café con Helado)', price: '€5.90' },
                { name: 'Chai / Matcha Latte Caliente', price: '€5.90' },
                { name: 'Chocolate Caliente', price: '€4.90' },
                { name: 'ColaCao', price: '€3.50' },
              ],
            },
            {
              heading: 'Tés e Infusiones',
              items: [
                { name: 'Té Clásico', price: '€2.80' },
                { name: 'Infusión de Hierbas', price: '€3.50' },
                { name: 'Té Negro Especial', price: '€3.50' },
              ],
            },
          ],
          extras: [
            { name: 'Leche Vegetal (Avena / Almendra / Soja)', price: '+€0.50' },
            { name: 'Descafeinado', price: '+€0.30' },
            { name: 'Shot Extra de Café', price: '+€1.80' },
          ],
          extrasNote: '* Leches vegetales disponibles en todas las bebidas con leche',
        },
        cold: {
          label: 'Bebidas Frías',
          sections: [
            {
              heading: 'Frappés y Cafés Helados',
              items: [
                { name: 'Frappé de Café', price: '€7.00', note: '+€0.50 con Nata' },
                { name: 'Café Helado con Sirope', price: '€5.90' },
                { name: 'Matcha Latte Helado', price: '€6.90' },
                { name: 'Café con Helado de Vainilla', price: '€7.90' },
              ],
            },
            {
              heading: 'Tés Fríos Gourmet — todos a €5.90',
              items: [
                { name: 'Té Negro de Mora', price: '€5.90' },
                { name: 'Té de Frutos del Bosque', price: '€5.90' },
                { name: 'Té Negro de Melocotón', price: '€5.90' },
                { name: 'Té Frío de Limón', price: '€5.90' },
                { name: 'Rooibos Maracuyá', price: '€5.90' },
                { name: 'Té Verde Piña Colada', price: '€5.90' },
                { name: 'Té Verde Mojito', price: '€5.90' },
              ],
            },
            {
              heading: 'Bubble Tea y Taro',
              items: [
                { name: 'Matcha Boba Tapioca', price: '€6.90' },
                { name: 'Taro Boba Tapioca', price: '€6.90' },
                { name: 'Brown Sugar Boba Tapioca', price: '€7.50' },
                { name: 'Matcha con Perlas de Mango', price: '€7.50' },
                { name: 'Melocotón con Perlas de Mango', price: '€7.50' },
              ],
            },
            {
              heading: 'Smoothies y Batidos — €6.90',
              items: [
                { name: 'Smoothie Paraíso de Frutos Rojos', price: '€6.90' },
                { name: 'Pasión Caribeña (Mango y Papaya)', price: '€6.90' },
                { name: 'Cielo Tropical (Melón, Mango, Kiwi)', price: '€6.90' },
                { name: 'Smoothie de Açaí y Fruta del Dragón', price: '€6.90' },
                { name: 'Batido Cremoso de Helado', price: '€7.90' },
                { name: 'Limonada Natural', price: '€4.90' },
                { name: 'Zumo de Naranja Natural', price: '€5.50', note: 'XL €6.90' },
              ],
            },
          ],
        },
        bar: {
          label: 'Bar y Bebidas',
          sections: [
            {
              heading: 'Combinados y Licores',
              items: [
                { name: 'Gin Tonic', price: '€7.90' },
                { name: 'Whisky con Refresco', price: '€7.90' },
                { name: 'Ron con Cola', price: '€7.90' },
                { name: 'Vodka con Refresco', price: '€7.90' },
                { name: 'Baileys', price: '€6.50' },
                { name: 'Coñac Hennessy', price: '€9.90' },
              ],
            },
            {
              heading: 'Vinos y Sangría',
              items: [
                { name: 'Copa de Vino Blanco / Tinto', price: '€5.90' },
                { name: 'Cava Freixenet (Benjamín)', price: '€5.90' },
                { name: 'Sangría con Fruta ½ Litro', price: '€8.50' },
                { name: 'Sangría con Fruta 1 Litro', price: '€15.90' },
              ],
            },
            {
              heading: 'Cervezas y Sidra',
              items: [
                { name: 'Lata de Cerveza 33cl', price: '€2.50' },
                { name: 'Jarra de Cerveza Grande', price: '€3.50' },
                { name: 'Guinness', price: '€4.90' },
                { name: 'Sidra Magners', price: '€5.50' },
              ],
            },
          ],
        },
      },
    },
    testimonials: {
      badge: 'Opiniones',
      title: 'Apreciado por viajeros de todo el mundo',
      subtitle: 'Más de 2.000 valoraciones y 4.7 de media en Tripadvisor. Esto opinan nuestros clientes tras su visita.',
      reviews: [
        {
          name: 'Hannah W.',
          origin: 'Mánchester, Reino Unido',
          rating: 5,
          text: '¡Absolutamente increíble! Los helados son los más cremosos de todo Lanzarote. Atención de 5 estrellas por parte de Yogini y Anil, ¡se acordaban de nuestros nombres al segundo día!',
        },
        {
          name: 'Marco D.',
          origin: 'Milán, Italia',
          rating: 5,
          text: 'Limpieza impecable y el crepe de fantasía de pistacho es espectacular. Se nota la pasión y dedicación en cada plato. Al nivel de cualquier heladería de Italia.',
        },
        {
          name: 'Lisa & Tom',
          origin: 'Dublín, Irlanda',
          rating: 5,
          text: '¡Los sándwiches tostados son imprescindibles! Hechos al momento, bien calientes y riquísimos. Volvimos cada mañana para tomar un café barraquito. El mejor sitio del paseo.',
        },
        {
          name: 'Sofie M.',
          origin: 'Berlín, Alemania',
          rating: 5,
          text: 'Una calurosa bienvenida de Yogini y Anil en cada visita. La cafetería está impoluta, el café excelente y los tés fríos son perfectos para las vacaciones.',
        },
        {
          name: 'James P.',
          origin: 'Sídney, Australia',
          rating: 5,
          text: 'Ambiente acogedor y precioso, y los smoothies son supersaludables y frescos. El gofre de pistacho es de otro nivel.',
        },
        {
          name: 'Claire B.',
          origin: 'Toronto, Canadá',
          rating: 5,
          text: 'Merecido premio Travelers Choice de Tripadvisor. Todos los sabores fantásticos y la atención al cliente inmejorable. Una joya en Puerto del Carmen.',
        },
      ],
    },
    location: {
      badge: 'Visítanos',
      title: 'Encuéntranos en la avenida',
      addressTitle: 'Dirección',
      addressText: 'Avenida de Las Playas, Aptos Cabrera L-1,\n35510 Puerto Del Carmen, Tías, Lanzarote',
      stripNote: 'En el paseo turístico principal junto al supermercado Spar',
      hoursTitle: 'Horario de Apertura',
      monSatHours: 'Lunes – Sábado: 9:30 AM – 10:00 PM',
      sunHours: 'Domingos: Abierto en temporada de verano',
      amenitiesTitle: 'Terraza y Comodidades',
      amenities: [
        { label: 'Wi-Fi Gratis' },
        { label: 'Terraza Soleada al Aire Libre' },
        { label: 'Acceso Accesible' },
      ],
      email: 'gelateriascoops@gmail.com',
      phone: '0034 928 322 270',
      mapLabel: 'Nos encontrarás aquí',
      oceanLabel: 'Océano Atlántico',
      streetLabel: 'Avenida de Las Playas',
    },
    footer: {
      description: 'Heladería en el paseo de Puerto Del Carmen desde 2022. Helados, postres, cafés y más — elaborado con cariño por Yogini y Anish.',
      exploreTitle: 'Navegación',
      visitTitle: 'Contacto',
      rights: 'Gelateria Carte D\'Or Café Scoops. Todos los derechos reservados.',
      locationNote: 'Puerto Del Carmen · Lanzarote · Islas Canarias',
    },
  },

  de: {
    nav: {
      home: 'Start',
      featured: 'Spezialitäten',
      menu: 'Speisekarte',
      testimonials: 'Bewertungen',
      location: 'Anfahrt & Kontakt',
      callUs: 'Anrufen',
    },
    hero: {
      award: "Tripadvisor Travelers' Choice Award",
      rating: '4.7',
      titleStart: '',
      titleHighlight: 'Handwerklicher Kaffee, Waffeln, Crepes, Pfannkuchen, Bubble Tea & Eis in Puerto Del Carmen',
      titleEnd: '',
      subtitle: 'Frisch zubereitete Waffeln, Crepes & Pfannkuchen, Gelato sowie Spezialitätenkaffee, Eistees & Bubble Teas.',
      exploreMenu: 'Speisekarte ansehen',
      findUs: 'Standort zeigen',
      stats: {
        strip: 'An der Promenade',
        tripadvisor: 'Tripadvisor',
        sections: 'Menübereiche',
      },
      badges: {
        freshDaily: 'Täglich frisch',
        barraquito: 'Barraquito Kaffee',
        madeToOrder: 'Frisch zubereitet',
      },
    },
    showcase: {
      heading: 'Finden Sie von leuchtendem lila Ube & Bubble Teas bis hin zu goldenen belgischen Waffeln .',
      wishlistAdded: 'Zur Wunschliste hinzugefügt',
      freshlyPrepared: 'Frisch Zubereitet',
      select: 'Auswählen',
      items: [
        {
          id: 'ube-purple',
          title: 'Lila Ube Taro Getränk',
          category: 'Spezialgetränk',
          price: '€6.90',
          description: 'Leuchtendes lila Ube-Milchtee-Getränk mit süßer Kokoscreme und Tapiokaperlen.',
          image: '/resources/images/ube-iced-tea.jpg',
          badge: 'Lila Ube',
          badgeBg: 'bg-purple-600 text-white',
        },
        {
          id: 'boba-tea',
          title: 'Brauner Zucker Bubble Tea',
          category: 'Bubble Tea',
          price: '€7.50',
          description: 'Milchtee mit braunem Zuckersirup und kaufreundlichen Tapioka-Boba-Perlen.',
          image: '/resources/images/boba_tea.png',
          badge: 'Bubble Tea',
          badgeBg: 'bg-amber-600 text-white',
        },
        {
          id: 'waffle-strawberry',
          title: 'Belgische Waffel mit Erdbeeren & Schokolade',
          category: 'Frische Waffel',
          price: '€9.50',
          description: 'Goldene Waffel mit frischen Erdbeeren, Vanilleeis & warmem Schokoladensirup.',
          image: '/resources/images/waffle-strawberry.png',
          badge: 'Heiße Waffel',
          badgeBg: 'bg-gold-500 text-choc-900 font-bold',
        },
        {
          id: 'crepe-icecream',
          title: 'Französischer Crepe mit Eis & Zitrone',
          category: 'Französischer Crepe',
          price: '€9.90',
          description: 'Dünner Crepe mit reifen Erdbeeren, Gelato und Zitronenzucker oder Zartbitterschokolade.',
          image: '/resources/images/crepe_icecream.jpg',
          badge: 'Süßer Crepe',
          badgeBg: 'bg-rose-500 text-white',
        },
        {
          id: 'pancake-stack',
          title: 'Fluffige Pfannkuchen mit Erdbeeren & Sirup',
          category: 'Pfannkuchen-Stapel',
          price: '€9.50',
          description: 'Stapel fluffiger Pfannkuchen mit frischen Erdbeeren, Eis & Ahorn- oder Schokosirup.',
          image: '/resources/images/pancake_stack.jpg',
          badge: 'Pfannkuchen',
          badgeBg: 'bg-amber-500 text-choc-900 font-bold',
        },
        {
          id: 'matcha-latte',
          title: 'Eisgekühlter Ceremonial Matcha Latte',
          category: 'Spezialtee',
          price: '€6.90',
          description: 'Japanischer Matcha-Grüntee auf Eis mit cremiger Milch.',
          image: '/resources/images/matcha_latte.jpg',
          badge: 'Matcha',
          badgeBg: 'bg-emerald-600 text-white',
        },
        {
          id: 'iced-coffee',
          title: 'Cremiger Karameleiskaffee',
          category: 'Eiskaffee',
          price: '€5.90',
          description: 'Doppelter Espresso auf Eiswürfeln, Milch & goldenem Karamellsirup.',
          image: '/resources/images/iced_coffee.jpg',
          badge: 'Eiskaffee',
          badgeBg: 'bg-choc-700 text-cream-50',
        },
        {
          id: 'barraquito-coffee',
          title: 'Traditioneller Kanarischer Barraquito',
          category: 'Spezialkaffee',
          price: '€6.90',
          description: 'Geschichteter kanarischer Kaffee mit Kondensmilch, Licor 43, Espresso & Zitronenschale.',
          image: '/resources/images/barraquito_coffee.jpg',
          badge: 'Kanarischer Klassiker',
          badgeBg: 'bg-gold-600 text-white',
        },
        {
          id: 'fruit-tea',
          title: 'Waldbeeren & Passionsfrucht Eistee',
          category: 'Gourmet-Früchtetee',
          price: '€5.90',
          description: 'Gekühlter Beerentee mit Passionsfrucht, frischer Zitrone & Minze auf Eis.',
          image: '/resources/images/fruit_tea.jpg',
          badge: 'Früchtetee',
          badgeBg: 'bg-rose-600 text-white',
        },
        {
          id: 'artisan-gelato',
          title: 'Handgemachtes Artisan Gelato',
          category: 'Artisan Gelato',
          price: '€3.00 / Kugel',
          description: 'Pistazie, Haselnuss, Salzkaramell & Mango-Sorbet täglich frisch zubereitet.',
          image: '/resources/images/artisan_gelato.jpg',
          badge: 'Artisan Gelato',
          badgeBg: 'bg-choc-900 text-gold-300 font-bold',
        },
      ],
    },
    video: {
      badge: 'Frisch auf Bestellung zubereitet',
      heading: 'Sehen Sie, wie unsere goldenen Waffeln entstehen',
      sub: 'Dampfend heißer Teig frisch auf dem Eisen gebacken, belegt mit frischen Erdbeeren, handgemachtem Vanilleeis und warmem Schokoladensirup.',
      badgeMadeFresh: 'Frisch auf Bestellung',
      badgeFreshStrawberries: '🍓 Frische Erdbeeren & Gelato',
      pauseVideo: 'Video pausieren',
      playVideo: 'Video abspielen',
      unmuteVideo: 'Ton einschalten',
      muteVideo: 'Ton stummschalten',
      caption: 'Belgische Waffel mit frischen Erdbeeren, Artisan-Vanilleeis & warmer Schokosauce',
      customerFavorite: 'Kundenfavorit',
      hotOffIron: 'Frisch vom Waffeleisen',
      cardDesc: 'Jede Waffel, jeder Crepe und jeder Pfannkuchen wird direkt bei Bestellung frisch gebacken. Kombinieren Sie dazu Gelato-Kugeln, belgische Schokolade, Karamell oder Zitrone.',
      highlights: [
        { title: 'Belgische Waffeln', desc: 'Knusprige Ränder, fluffiger Kern, warme Schokolade & Erdbeeren' },
        { title: 'Französische Crepes', desc: 'Gefaltet mit Gelato, Beeren, Zitronenzucker oder Nutella' },
        { title: 'Fluffige Pfannkuchen', desc: 'Hoch gestapelt mit Ahornsirup, Schlagsahne & Gelato' },
      ],
      orderButton: 'Waffeln & Süße Crepes Bestellen',
    },
    featured: {
      badge: 'Handgemachte Erfrischungen',
      title: 'Unsere Sommer-Spezialitäten',
      subtitle: 'Erfrischen Sie sich an sonnigen Tagen mit unseren Eislattes, Lila-Ube-Kreationen und Gourmet-Eistees.',
      items: [
        {
          id: 'matcha',
          title: 'Eis-Matcha-Latte',
          price: '€6.90',
          description: 'Premium japanischer Matcha-Grüntee auf Eis mit cremiger Milch oder Haferalternative.',
          image: '/resources/images/matcha_latte.jpg',
          tags: ['Reich an Antioxidantien', 'Beliebt'],
        },
        {
          id: 'ube',
          title: 'Lila Ube Taro Latte',
          price: '€6.90',
          description: 'Schattenhafter lila Taro Latte mit süßer Kokoscreme und optionalen Tapioka-Perlen.',
          image: '/resources/images/ube-iced-tea.jpg',
          tags: ['Haus-Spezialität', 'Farbenfroh'],
        },
        {
          id: 'iced-coffee',
          title: 'Cremiger Eiskaffee Latte',
          price: '€5.90',
          description: 'Doppelter Espresso auf Eis mit Milch und Sirup nach Wahl (Karamell, Haselnuss oder Vanille).',
          image: '/resources/images/iced_coffee.jpg',
          tags: ['Energiekick', 'Klassiker'],
        },
        {
          id: 'iced-tea',
          title: 'Gourmet-Frucht-Eistee',
          price: '€5.90',
          description: 'Frisch aufgebrühter Waldbeerentee mit Passionsfrucht, frischer Zitrone und Minze auf Eis.',
          image: '/resources/images/fruit_tea.jpg',
          tags: ['Sehr Erfrischend', 'Vegan'],
        },
      ],
      viewAll: 'Alle Getränke anzeigen',
    },
    menu: {
      badge: 'Handwerkliche Auswahl',
      title: 'Unsere vollständige Speisekarte',
      subtitle: 'Von frisch gebackenen Waffeln und Crêpes bis zu kanarischen Kaffeespezialitäten.',
      calloutNotice: 'Frisch zubereitet — niemals aus der Mikrowelle!',
      searchPlaceholder: 'Speisekarte durchsuchen...',
      allCategories: 'Alle Kategorien',
      extrasTitle: 'Zusatzzutaten & Extras',
      filterAll: 'Alle Angebote',
      badges: {
        signature: 'Spezialität',
        popular: 'Beliebt',
        vegan: 'Vegan',
        veg: 'Vegetarisch',
        nuts: 'Enthält Nüsse',
        alcoholic: 'Mit Alkohol',
      },
      categories: {
        irresistibles: {
          label: 'Die Unwiderstehlichen',
          shortLabel: 'Crêpes · Waffeln · Pancakes',
          callout: 'Frisch auf Bestellung zubereitet — immer knusprig & warm!',
          sections: [
            {
              heading: 'Süße Klassiker',
              items: [
                { name: 'Zucker & Zitrone', price: '€6.50' },
              ],
            },
            {
              heading: 'Nutella & Sirup',
              items: [
                { name: 'Nutella / Karamell / Schokolade / Erdbeersirup', price: '€6.90' },
              ],
            },
            {
              heading: 'Frucht-Kombinationen',
              items: [
                { name: 'Nutella + Banane oder Erdbeere', price: '€9.50' },
              ],
            },
            {
              heading: 'Eis-Kombinationen',
              items: [
                { name: 'Nutella + 1 Kugel Eis', price: '€9.90' },
              ],
            },
            {
              heading: 'Pistazien-Kombinationen',
              items: [
                { name: 'Pistaziensirup + Sahne', price: '€9.90' },
              ],
            },
            {
              heading: '★ Chef-Spezialitäten',
              items: [
                {
                  name: 'Pistazien-Fantasie',
                  price: '€12.90',
                  note: 'Pistaziensirup, gehackte Pistazien, Schlagsahne & 1 Kugel Eis',
                },
                {
                  name: 'Cookies & Cream Traum',
                  price: '€11.90',
                  note: 'Schokosirup, Keksbrösel, Sahne & 1 Kugel Eis',
                },
                {
                  name: 'Frucht-Traum',
                  price: '€12.90',
                  note: 'Ahornsirup, frische Früchte, Sahne & 1 Kugel Sorbet',
                },
              ],
            },
          ],
          extras: [
            { name: 'Extra Kugel Eis', price: '€3.00' },
            { name: 'Sahne / Sirup / Nutella', price: '€1.00' },
            { name: 'Frisches Obst (Erdbeere oder Banane)', price: '€2.00' },
            { name: 'Nüsse', price: '€2.00' },
          ],
          extrasNote: 'Verfügbare Sirupe: Karamell · Schokolade · Erdbeere',
        },
        cakes: {
          label: 'Kuchen & Gebäck',
          callout: '1 KUGEL EIS ZU JEDEM GEBÄCK FÜR NUR €3.00 HINZUFÜGEN!',
          sections: [
            {
              heading: 'Kuchen',
              items: [
                { name: 'Karottenkuchen (Carrot Cake)', price: '€6.50' },
                { name: 'Apfel-Pekan-Kuchen', price: '€6.50' },
                { name: 'Apfel-Karamell-Kuchen', price: '€5.90' },
                { name: 'Käsekuchen (Cheesecake)', price: '€5.90' },
                { name: 'Warmer Brownie + 1 Kugel Eis', price: '€6.50' },
              ],
            },
            {
              heading: 'Frisches Gebäck',
              items: [
                { name: 'Buttercroissant', price: '€2.70' },
                { name: 'Croissant mit Pistazie / Haselnuss', price: '€3.90' },
                { name: 'Glasierter Donut', price: '€2.50' },
                { name: 'Muffin', price: '€3.50' },
                { name: 'Handgemachter Cookie (Vanille / Schoko)', price: '€3.50' },
              ],
            },
          ],
        },
        sandwiches: {
          label: 'Sandwiches & Baguettes',
          callout: 'Erhältlich bis 16:00 Uhr · Extra Zutaten +€0.50',
          sections: [
            {
              heading: 'Baguette',
              items: [
                { name: 'Hähnchen mit Salat', price: '€6.90' },
                { name: 'Schinken und Käse', price: '€5.90' },
                { name: 'Thunfisch mit Salat', price: '€6.50' },
                { name: 'Schinken, Käse & Salat', price: '€6.90' },
                { name: 'Knuspriges Hähnchen mit Salat', price: '€7.50' },
              ],
            },
            {
              heading: 'Toasties & Sandwiches',
              items: [
                { name: 'Tomate & Käse Toastie', price: '€4.50' },
                { name: 'Schinken & Käse Toastie', price: '€4.90' },
                { name: 'Schinken, Käse & Zwiebel', price: '€5.90' },
                { name: 'Knuspriges Hähnchen Sandwich', price: '€6.90' },
                { name: 'Thunfisch Salat Sandwich', price: '€6.90' },
              ],
            },
            {
              heading: 'Herzhaftes Croissant',
              items: [
                { name: 'Hähnchen & Salat Croissant', price: '€5.90' },
                { name: 'Schinken & Käse Croissant', price: '€5.50' },
                { name: 'Thunfisch Croissant', price: '€5.90' },
                { name: 'Knuspriges Hähnchen Croissant', price: '€6.50' },
              ],
            },
          ],
        },
        coffee: {
          label: 'Kaffee & Tee',
          sections: [
            {
              heading: 'Espresso Klassiker',
              items: [
                { name: 'Espresso', price: '€2.00' },
                { name: 'Doppelter Espresso', price: '€3.60' },
                { name: 'Americano', price: '€2.80', note: 'XL €3.20' },
                { name: 'Milchkaffee (Café con Leche)', price: '€3.20', note: 'XL €4.00' },
                { name: 'Café Latte', price: '€4.20' },
                { name: 'Cappuccino', price: '€3.90', note: 'XL €4.50' },
              ],
            },
            {
              heading: 'Kanarische Favoriten',
              items: [
                { name: 'Cortado Corto', price: '€2.50' },
                { name: 'Café Bombón (Espresso + Kondensmilch)', price: '€2.50' },
                { name: 'Leche y Leche', price: '€2.90', note: 'XL €3.90' },
                { name: 'Cortado Largo', price: '€2.80' },
                { name: 'Barraquito / Irish Coffee', price: '€6.90' },
              ],
            },
            {
              heading: 'Spezialitäten & Heißgetränke',
              items: [
                { name: 'Babychino', price: '€2.50' },
                { name: 'Affogato (Espresso + Vanilleeis)', price: '€5.90' },
                { name: 'Chai / Matcha Latte heiß', price: '€5.90' },
                { name: 'Heiße Schokolade', price: '€4.90' },
                { name: 'ColaCao', price: '€3.50' },
              ],
            },
            {
              heading: 'Tee & Aufgüsse',
              items: [
                { name: 'Klassischer Tee', price: '€2.80' },
                { name: 'Kräutertee', price: '€3.50' },
                { name: 'Schwarztee Spezial', price: '€3.50' },
              ],
            },
          ],
          extras: [
            { name: 'Pflanzliche Milch (Hafer / Mandel / Soja)', price: '+€0.50' },
            { name: 'Entkoffeiniert', price: '+€0.30' },
            { name: 'Zusätzlicher Espresso-Shot', price: '+€1.80' },
          ],
          extrasNote: '* Pflanzliche Milchoptionen für alle Milchgetränke verfügbar',
        },
        cold: {
          label: 'Kaltgetränke',
          sections: [
            {
              heading: 'Frappés & Eiskaffee',
              items: [
                { name: 'Kaffee Frappé', price: '€7.00', note: '+€0.50 mit Sahne' },
                { name: 'Eiskaffee (mit oder ohne Sirup)', price: '€5.90' },
                { name: 'Eis-Matcha-Latte', price: '€6.90' },
                { name: 'Eiskaffee mit Vanilleeis', price: '€7.90' },
              ],
            },
            {
              heading: 'Gourmet-Eistees — alle €5.90',
              items: [
                { name: 'Brombeer-Schwarztee', price: '€5.90' },
                { name: 'Waldbeerentee', price: '€5.90' },
                { name: 'Pfirsich-Schwarztee', price: '€5.90' },
                { name: 'Zitronentee', price: '€5.90' },
                { name: 'Passionsfrucht-Rooibos', price: '€5.90' },
                { name: 'Grüner Tee Piña Colada', price: '€5.90' },
                { name: 'Grüner Tee Mojito', price: '€5.90' },
              ],
            },
            {
              heading: 'Bubble Tea & Taro',
              items: [
                { name: 'Matcha Tapioka Boba', price: '€6.90' },
                { name: 'Taro Tapioka Boba', price: '€6.90' },
                { name: 'Brown Sugar Tapioka Boba', price: '€7.50' },
                { name: 'Matcha mit Mango-Perlen', price: '€7.50' },
                { name: 'Pfirsich mit Mango-Perlen', price: '€7.50' },
              ],
            },
            {
              heading: 'Smoothies & Milchschakes — €6.90',
              items: [
                { name: 'Beeren-Paradies Smoothie', price: '€6.90' },
                { name: 'Karibik-Traum (Mango & Papaya)', price: '€6.90' },
                { name: 'Tropischer Himmel (Melone, Kiwi)', price: '€6.90' },
                { name: 'Açaí & Drachenfrucht Smoothie', price: '€6.90' },
                { name: 'Cremiger Gelato-Milchshake', price: '€7.90' },
                { name: 'Frische Zitronenlimonade', price: '€4.90' },
                { name: 'Frisch gepresster Orangensaft', price: '€5.50', note: 'XL €6.90' },
              ],
            },
          ],
        },
        bar: {
          label: 'Bar & Alkohol',
          sections: [
            {
              heading: 'Spirituosen & Drinks',
              items: [
                { name: 'Gin Tonic', price: '€7.90' },
                { name: 'Whisky Cola', price: '€7.90' },
                { name: 'Rum Cola', price: '€7.90' },
                { name: 'Wodka Lemon', price: '€7.90' },
                { name: 'Baileys Irish Cream', price: '€6.50' },
                { name: 'Cognac Hennessy', price: '€9.90' },
              ],
            },
            {
              heading: 'Wein & Sangria',
              items: [
                { name: 'Glas Weißwein / Rotwein', price: '€5.90' },
                { name: 'Freixenet Cava (Mini)', price: '€5.90' },
                { name: 'Sangria ½ Liter', price: '€8.50' },
                { name: 'Sangria 1 Liter', price: '€15.90' },
              ],
            },
            {
              heading: 'Bier & Cider',
              items: [
                { name: 'Bier Dose 33cl', price: '€2.50' },
                { name: 'Großes Bier', price: '€3.50' },
                { name: 'Guinness', price: '€4.90' },
                { name: 'Magners Apfel-Cider', price: '€5.50' },
              ],
            },
          ],
        },
      },
    },
    testimonials: {
      badge: 'Gästebewertungen',
      title: 'Beliebt bei Urlaubern weltweit',
      subtitle: 'Über 2.000 Bewertungen und eine 4.7-Durchschnittsnote auf Tripadvisor.',
      reviews: [
        {
          name: 'Hannah W.',
          origin: 'Manchester, UK',
          rating: 5,
          text: 'Einfach fantastisch! Das samtig-weiche Gelato ist das beste in ganz Lanzarote. 5-Sterne Service von den Besitzern Yogini und Anil!',
        },
        {
          name: 'Marco D.',
          origin: 'Mailand, Italien',
          rating: 5,
          text: 'Tadellose Sauberkeit und der Pistazien-Crêpe ist ein Traum. Man schmeckt die Liebe zum Detail.',
        },
        {
          name: 'Lisa & Tom',
          origin: 'Dublin, Irland',
          rating: 5,
          text: 'Die warmen Sandwiches muss man probieren! Frisch zubereitet und köstlich. Wir kamen jeden Morgen für einen Barraquito Kaffee.',
        },
        {
          name: 'Sofie M.',
          origin: 'Berlin, Deutschland',
          rating: 5,
          text: 'Herzlicher Empfang von Yogini und Anil bei jedem Besuch. Alles blitze-blank sauber, hervorragender Kaffee und leckere Eistees.',
        },
        {
          name: 'James P.',
          origin: 'Sydney, Australien',
          rating: 5,
          text: 'Wunderschöne Atmosphäre, frische Smoothies und die Pistazien-Waffel ist absolut erstklassig.',
        },
        {
          name: 'Claire B.',
          origin: 'Toronto, Kanada',
          rating: 5,
          text: 'Verdienter Tripadvisor Travelers Choice Award. Wundervoller persönlicher Service der Inhaber.',
        },
      ],
    },
    location: {
      badge: 'Besuchen Sie uns',
      title: 'Sie finden uns an der Promenade',
      addressTitle: 'Adresse',
      addressText: 'Avenida de Las Playas, Aptos Cabrera L-1,\n35510 Puerto Del Carmen, Tías, Lanzarote',
      stripNote: 'An der Hauptpromenade nahe dem Spar Supermarkt',
      hoursTitle: 'Öffnungszeiten',
      monSatHours: 'Montag – Samstag: 9:30 – 22:00 Uhr',
      sunHours: 'Sonntag: Im Sommer geöffnet',
      amenitiesTitle: 'Ausstattung & Komfort',
      amenities: [
        { label: 'Kostenloses WLAN' },
        { label: 'Sonnige Außenterrasse' },
        { label: 'Barrierefrei' },
      ],
      email: 'gelateriascoops@gmail.com',
      phone: '0034 928 322 270',
      mapLabel: 'Hier finden Sie uns',
      oceanLabel: 'Atlantischer Ozean',
      streetLabel: 'Avenida de Las Playas',
    },
    footer: {
      description: 'Eiscafé an der Promenade von Puerto Del Carmen seit 2022. Eis, Desserts, Kaffee & mehr — mit Liebe serviert von Yogini & Anish.',
      exploreTitle: 'Erkunden',
      visitTitle: 'Besuch',
      rights: 'Gelateria Carte D\'Or Café Scoops. Alle Rechte vorbehalten.',
      locationNote: 'Puerto Del Carmen · Lanzarote · Kanarische Inseln',
    },
  },

  fr: {
    nav: {
      home: 'Accueil',
      featured: 'Spécialités',
      menu: 'Menu Complet',
      testimonials: 'Avis',
      location: 'Accès & Contact',
      callUs: 'Appeler',
    },
    hero: {
      award: "Tripadvisor Travelers' Choice Award",
      rating: '4.7',
      titleStart: '',
      titleHighlight: 'Café Artisanal, Gaufres, Crêpes, Pancakes, Bubble Teas & Glaces à Puerto Del Carmen',
      titleEnd: '',
      subtitle: 'Gaufres, crêpes et pancakes frais faits minute, gelato, ainsi que cafés de spécialité, thés glacés et bubble teas.',
      exploreMenu: 'Découvrir le Menu',
      findUs: 'Nous Trouver',
      stats: {
        strip: 'Sur la promenade',
        tripadvisor: 'Tripadvisor',
        sections: 'Catégories au menu',
      },
      badges: {
        freshDaily: 'Frais chaque jour',
        barraquito: 'Café Barraquito',
        madeToOrder: 'Fait minute',
      },
    },
    showcase: {
      heading: 'Découvrez des thés ube violets vibrants, bubble teas et gaufres belges dorées .',
      wishlistAdded: 'Ajouté à la liste de souhaits',
      freshlyPrepared: 'Fraîchement Préparé',
      select: 'Sélectionner',
      items: [
        {
          id: 'ube-purple',
          title: 'Boisson Ube Taro Violette',
          category: 'Boisson Spéciale',
          price: '€6.90',
          description: 'Thé au lait ube violet vibrant avec crème de coco douce et perles de tapioca.',
          image: '/resources/images/ube-iced-tea.jpg',
          badge: 'Ube Violet',
          badgeBg: 'bg-purple-600 text-white',
        },
        {
          id: 'boba-tea',
          title: 'Bubble Tea Sucre Brun',
          category: 'Bubble Tea',
          price: '€7.50',
          description: 'Thé au lait avec sirop de sucre brun et perles de tapioca moelleuses.',
          image: '/resources/images/boba_tea.png',
          badge: 'Bubble Tea',
          badgeBg: 'bg-amber-600 text-white',
        },
        {
          id: 'waffle-strawberry',
          title: 'Gaufre Belge aux Fraises & Chocolat',
          category: 'Gaufre Fait Minute',
          price: '€9.50',
          description: 'Gaufre dorée avec fraises fraîches, glace vanille et coulis de chocolat chaud.',
          image: '/resources/images/waffle-strawberry.png',
          badge: 'Gaufre Chaude',
          badgeBg: 'bg-gold-500 text-choc-900 font-bold',
        },
        {
          id: 'crepe-icecream',
          title: 'Crêpe Française avec Glace & Citron',
          category: 'Crêpe Française',
          price: '€9.90',
          description: 'Fine crêpe pliée avec fraises mûres, glace et sucre citronné ou chocolat noir.',
          image: '/resources/images/crepe_icecream.jpg',
          badge: 'Crêpe Sucrée',
          badgeBg: 'bg-rose-500 text-white',
        },
        {
          id: 'pancake-stack',
          title: 'Pancakes Moelleux aux Fraises & Sirop',
          category: 'Pile de Pancakes',
          price: '€9.50',
          description: 'Pile de pancakes moelleux avec fraises fraîches, glace et sirop d\'érable ou chocolat.',
          image: '/resources/images/pancake_stack.jpg',
          badge: 'Pancakes',
          badgeBg: 'bg-amber-500 text-choc-900 font-bold',
        },
        {
          id: 'matcha-latte',
          title: 'Matcha Latte Cérémoniel Glacé',
          category: 'Thé Spécial',
          price: '€6.90',
          description: 'Thé vert cérémoniel japonais fouetté sur glace avec du lait crémeux.',
          image: '/resources/images/matcha_latte.jpg',
          badge: 'Matcha',
          badgeBg: 'bg-emerald-600 text-white',
        },
        {
          id: 'iced-coffee',
          title: 'Café Glacé au Caramel Crémeux',
          category: 'Café Glacé',
          price: '€5.90',
          description: 'Double espresso versé sur glaçons, lait & sirop de caramel doré.',
          image: '/resources/images/iced_coffee.jpg',
          badge: 'Café Glacé',
          badgeBg: 'bg-choc-700 text-cream-50',
        },
        {
          id: 'barraquito-coffee',
          title: 'Barraquito Canarien Traditionnel',
          category: 'Café Spécial',
          price: '€6.90',
          description: 'Café canarien superposé avec lait condensé, Licor 43, espresso & zeste de citron.',
          image: '/resources/images/barraquito_coffee.jpg',
          badge: 'Classique Canarien',
          badgeBg: 'bg-gold-600 text-white',
        },
        {
          id: 'fruit-tea',
          title: 'Thé Glacé Fruits des Bois & Passion',
          category: 'Thé aux Fruits Gourmet',
          price: '€5.90',
          description: 'Thé aux fruits rouges glacé infusé à la passion, citron frais et menthe sur glace.',
          image: '/resources/images/fruit_tea.jpg',
          badge: 'Thé Glacé Fruits',
          badgeBg: 'bg-rose-600 text-white',
        },
        {
          id: 'artisan-gelato',
          title: 'Boules de Glace Artisanale',
          category: 'Glace Artisanale',
          price: '€3.00 / boule',
          description: 'Pistache, Noisette, Caramel Beurre Salé & Sorbet Mangue préparés chaque jour.',
          image: '/resources/images/artisan_gelato.jpg',
          badge: 'Glace Artisanale',
          badgeBg: 'bg-choc-900 text-gold-300 font-bold',
        },
      ],
    },
    video: {
      badge: 'Fait Frais Minute',
      heading: 'Découvrez Nos Gaufres Dorées en Préparation',
      sub: 'Pâte chaude cuite sur le fer, garnie de fraises fraîches, glace artisanale à la vanille et nappage au chocolat chaud.',
      badgeMadeFresh: 'Fait Frais Minute',
      badgeFreshStrawberries: '🍓 Fraises Fraîches & Glace',
      pauseVideo: 'Mettre en pause la vidéo',
      playVideo: 'Lire la vidéo',
      unmuteVideo: 'Activar le son de la vidéo',
      muteVideo: 'Couper le son de la vidéo',
      caption: 'Gaufre Belge avec Fraises Fraîches, Glace Artisanale Vanille & Coulis de Chocolat Chaud',
      customerFavorite: 'Coup de Cœur',
      hotOffIron: 'Tout Chaud du Fer à Gaufres',
      cardDesc: 'Chaque gaufre, crêpe et pancake est cuit à la minute lors de votre commande. Accompagnez-le de boules de glace, chocolat belge, caramel ou citron.',
      highlights: [
        { title: 'Gaufres Belges', desc: 'Bords croustillants, cœur moelleux, chocolat chaud & fraises' },
        { title: 'Crêpes Françaises', desc: 'Pliées avec glace, fruits rouges, sucre citronné ou Nutella' },
        { title: 'Pancakes Moelleux', desc: 'Empilés avec sirop d\'érable, crème fouettée & glace' },
      ],
      orderButton: 'Commander Gaufres & Crêpes Sucrées',
    },
    featured: {
      badge: 'Rafraîchissements Artisanaux',
      title: 'Nos Spécialités Estivales',
      subtitle: 'Rafraîchissez-vous avec nos lattes glacés artisanaux, boissons violettes à l\'ube et thés glacés gourmet.',
      items: [
        {
          id: 'matcha',
          title: 'Matcha Latte Glacé',
          price: '€6.90',
          description: 'Thé vert japonais premium frappé sur glace avec du lait crémeux ou alternative végétale.',
          image: '/resources/images/matcha_latte.jpg',
          tags: ['Riche en Antioxidants', 'Populaire'],
        },
        {
          id: 'ube',
          title: 'Latte Étagé à l\'Ube',
          price: '€6.90',
          description: 'Latte au taro violet vibrant aux notes douces de coco et perles de tapioca au choix.',
          image: '/resources/images/ube-iced-tea.jpg',
          tags: ['Signature de la Maison', 'Vibrant'],
        },
        {
          id: 'iced-coffee',
          title: 'Café Latte Glacé Crémeux',
          price: '€5.90',
          description: 'Double espresso sur glace, lait et sirop au choix (caramel, noisette ou vanille).',
          image: '/resources/images/iced_coffee.jpg',
          tags: ['Boost d\'Énergie', 'Classique'],
        },
        {
          id: 'iced-tea',
          title: 'Thé Glacé Gourmet aux Fruits',
          price: '€5.90',
          description: 'Thé infusé aux fruits des bois avec fruit de la passion, citron frais et menthe sur glace.',
          image: '/resources/images/fruit_tea.jpg',
          tags: ['Très Rafraîchissant', 'Végétalien'],
        },
      ],
      viewAll: 'Voir le Menu des Boissons',
    },
    menu: {
      badge: 'Sélection Artisanale',
      title: 'Notre Menu Complet',
      subtitle: 'Des gaufres et crêpes faites minute aux cafés de spécialité des Canaries.',
      calloutNotice: 'Fait minute à la commande — jamais au micro-ondes !',
      searchPlaceholder: 'Rechercher un plat...',
      allCategories: 'Toutes les Catégories',
      extrasTitle: 'Suppléments & Ingrédients',
      filterAll: 'Tous les produits',
      badges: {
        signature: 'Signature',
        popular: 'Populaire',
        vegan: 'Végétalien',
        veg: 'Végétarien',
        nuts: 'Contient des Fruits à Coque',
        alcoholic: 'Alcolisé',
      },
      categories: {
        irresistibles: {
          label: 'Les Irrésistibles',
          shortLabel: 'Crêpes · Gaufres · Pancakes',
          callout: 'Fait minute à la commande — frais et croustillant !',
          sections: [
            {
              heading: 'Classiques Sucrés',
              items: [
                { name: 'Sucre & Citron', price: '€6.50' },
              ],
            },
            {
              heading: 'Nutella & Sirops',
              items: [
                { name: 'Nutella / Caramel / Chocolat / Fraise', price: '€6.90' },
              ],
            },
            {
              heading: 'Combos aux Fruits',
              items: [
                { name: 'Nutella + Banane ou Fraise', price: '€9.50' },
              ],
            },
            {
              heading: 'Combos avec Glace',
              items: [
                { name: 'Nutella + 1 Boule de Glace', price: '€9.90' },
              ],
            },
            {
              heading: 'Combos à la Pistache',
              items: [
                { name: 'Sirop de Pistache + Chantilly', price: '€9.90' },
              ],
            },
            {
              heading: '★ Spécialités du Chef',
              items: [
                {
                  name: 'Fantasie Pistache',
                  price: '€12.90',
                  note: 'Sirop de pistache, éclats de pistache, chantilly & 1 boule de glace',
                },
                {
                  name: 'Cookies & Cream Delight',
                  price: '€11.90',
                  note: 'Sirop chocolat, morceaux de cookies, chantilly & 1 boule de glace',
                },
                {
                  name: 'Délice Fruité',
                  price: '€12.90',
                  note: 'Sirop d\'érable, fruits de saison, chantilly & 1 boule de sorbet',
                },
              ],
            },
          ],
          extras: [
            { name: 'Boule de Glace Supplémentaire', price: '€3.00' },
            { name: 'Chantilly / Sirop / Nutella', price: '€1.00' },
            { name: 'Fruits Frais (Fraise ou Banane)', price: '€2.00' },
            { name: 'Fruits Secs & Noix', price: '€2.00' },
          ],
          extrasNote: 'Sirops disponibles: Caramel · Chocolat · Fraise',
        },
        cakes: {
          label: 'Gâteaux & Pâtisseries',
          callout: 'AJOUTEZ UNE BOULE DE GLACE À N\'IMPORTE QUELLE PÂTISSERIE POUR 3,00 € !',
          sections: [
            {
              heading: 'Gâteaux',
              items: [
                { name: 'Gâteau à la Carotte (Carrot Cake)', price: '€6.50' },
                { name: 'Tarte Pomme & Noix de Pécan', price: '€6.50' },
                { name: 'Tarte Pomme & Caramel', price: '€5.90' },
                { name: 'Cheesecake', price: '€5.90' },
                { name: 'Brownie Chaud + 1 Boule de Glace', price: '€6.50' },
              ],
            },
            {
              heading: 'Viennoiseries',
              items: [
                { name: 'Croissant au Beurre', price: '€2.70' },
                { name: 'Croissant Fourré Pistache / Noisette', price: '€3.90' },
                { name: 'Donut Glacé', price: '€2.50' },
                { name: 'Muffin', price: '€3.50' },
                { name: 'Cookie Artisanal (Vanille / Chocolat)', price: '€3.50' },
              ],
            },
          ],
        },
        sandwiches: {
          label: 'Sandwichs & Baguettes',
          callout: 'Disponible jusqu\'à 16h00 · Ingrédient supplément +0.50 €',
          sections: [
            {
              heading: 'Baguette',
              items: [
                { name: 'Poulet & Salade', price: '€6.90' },
                { name: 'Jambon & Fromage', price: '€5.90' },
                { name: 'Thon & Salade', price: '€6.50' },
                { name: 'Jambon, Fromage & Salade', price: '€6.90' },
                { name: 'Poulet Croustillant & Salade', price: '€7.50' },
              ],
            },
            {
              heading: 'Toasties & Sandwichs',
              items: [
                { name: 'Croque Tomate & Fromage', price: '€4.50' },
                { name: 'Croque Jambon & Fromage', price: '€4.90' },
                { name: 'Croque Jambon, Fromage & Oignon', price: '€5.90' },
                { name: 'Sandwich Poulet Croustillant', price: '€6.90' },
                { name: 'Sandwich Thon & Salade', price: '€6.90' },
              ],
            },
            {
              heading: 'Croissant Salé',
              items: [
                { name: 'Croissant Poulet & Salade', price: '€5.90' },
                { name: 'Croissant Jambon & Fromage', price: '€5.50' },
                { name: 'Croissant Thon & Salade', price: '€5.90' },
                { name: 'Croissant Poulet Croustillant', price: '€6.50' },
              ],
            },
          ],
        },
        coffee: {
          label: 'Café & Thé',
          sections: [
            {
              heading: 'Classiques Espresso',
              items: [
                { name: 'Espresso', price: '€2.00' },
                { name: 'Double Espresso', price: '€3.60' },
                { name: 'Americano', price: '€2.80', note: 'XL €3.20' },
                { name: 'Café au Lait', price: '€3.20', note: 'XL €4.00' },
                { name: 'Café Latte', price: '€4.20' },
                { name: 'Cappuccino', price: '€3.90', note: 'XL €4.50' },
              ],
            },
            {
              heading: 'Spécialités des Canaries',
              items: [
                { name: 'Cortado Corto', price: '€2.50' },
                { name: 'Café Bombón', price: '€2.50' },
                { name: 'Leche y Leche', price: '€2.90', note: 'XL €3.90' },
                { name: 'Cortado Largo', price: '€2.80' },
                { name: 'Barraquito / Café Irlandais', price: '€6.90' },
              ],
            },
            {
              heading: 'Boissons Chaudes & Spécialités',
              items: [
                { name: 'Babychino', price: '€2.50' },
                { name: 'Affogato (Espresso + Glace)', price: '€5.90' },
                { name: 'Chai / Matcha Latte chaud', price: '€5.90' },
                { name: 'Chocolat Chaud', price: '€4.90' },
                { name: 'ColaCao', price: '€3.50' },
              ],
            },
            {
              heading: 'Thés & Infusions',
              items: [
                { name: 'Thé Classique', price: '€2.80' },
                { name: 'Infusion aux Herbes', price: '€3.50' },
                { name: 'Thé Noir Spécial', price: '€3.50' },
              ],
            },
          ],
          extras: [
            { name: 'Option Lait Végétal (Avoine / Amande / Soja)', price: '+€0.50' },
            { name: 'Décaféiné', price: '+€0.30' },
            { name: 'Shot Espresso Supplémentaire', price: '+€1.80' },
          ],
          extrasNote: '* Lait végétal disponible pour toutes les boissons lactées',
        },
        cold: {
          label: 'Boissons Fraîches',
          sections: [
            {
              heading: 'Frappés & Cafés Glacés',
              items: [
                { name: 'Frappé au Café', price: '€7.00', note: '+€0.50 avec Chantilly' },
                { name: 'Café Glacé au Sirop', price: '€5.90' },
                { name: 'Matcha Latte Glacé', price: '€6.90' },
                { name: 'Café Liégeois / Glacé', price: '€7.90' },
              ],
            },
            {
              heading: 'Thés Glacés Gourmet — tous à €5.90',
              items: [
                { name: 'Thé Noir Mûre', price: '€5.90' },
                { name: 'Thé Fruits des Bois', price: '€5.90' },
                { name: 'Thé Noir Pêche', price: '€5.90' },
                { name: 'Infusion Citron Glacé', price: '€5.90' },
                { name: 'Rooibos Fruit de la Passion', price: '€5.90' },
                { name: 'Thé Vert Piña Colada', price: '€5.90' },
                { name: 'Thé Vert Mojito', price: '€5.90' },
              ],
            },
            {
              heading: 'Bubble Tea & Taro',
              items: [
                { name: 'Matcha Tapioca Boba', price: '€6.90' },
                { name: 'Taro Tapioca Boba', price: '€6.90' },
                { name: 'Brown Sugar Tapioca Boba', price: '€7.50' },
                { name: 'Matcha aux Perles de Mangue', price: '€7.50' },
                { name: 'Pêche aux Perles de Mangue', price: '€7.50' },
              ],
            },
            {
              heading: 'Smoothies & Milkshakes — €6.90',
              items: [
                { name: 'Smoothie Paradis de Fruits Rouges', price: '€6.90' },
                { name: 'Passion Caraïbes (Mangue & Papaye)', price: '€6.90' },
                { name: 'Paradis Tropical (Melon, Mangue, Kiwi)', price: '€6.90' },
                { name: 'Smoothie Açaí & Pitaya', price: '€6.90' },
                { name: 'Milkshake Onctueux à la Glace', price: '€7.90' },
                { name: 'Limonade Fraîche', price: '€4.90' },
                { name: 'Jus d\'Orange Pressé', price: '€5.50', note: 'XL €6.90' },
              ],
            },
          ],
        },
        bar: {
          label: 'Bar & Alcools',
          sections: [
            {
              heading: 'Spiritueux & Cocktails',
              items: [
                { name: 'Gin Tonic', price: '€7.90' },
                { name: 'Whisky Cola', price: '€7.90' },
                { name: 'Rhum Cola', price: '€7.90' },
                { name: 'Vodka Soda / Jus', price: '€7.90' },
                { name: 'Baileys', price: '€6.50' },
                { name: 'Cognac Hennessy', price: '€9.90' },
              ],
            },
            {
              heading: 'Vins & Sangria',
              items: [
                { name: 'Verre de Vin Blanc / Rouge', price: '€5.90' },
                { name: 'Cava Freixenet (Mini)', price: '€5.90' },
                { name: 'Sangria aux Fruits ½ Litre', price: '€8.50' },
                { name: 'Sangria aux Fruits 1 Litre', price: '€15.90' },
              ],
            },
            {
              heading: 'Bières & Cidre',
              items: [
                { name: 'Cannette de Bière 33cl', price: '€2.50' },
                { name: 'Grand Verre de Bière', price: '€3.50' },
                { name: 'Guinness', price: '€4.90' },
                { name: 'Cidre Magners', price: '€5.50' },
              ],
            },
          ],
        },
      },
    },
    testimonials: {
      badge: 'Avis Clientèle',
      title: 'Aimé par les voyageurs du monde entier',
      subtitle: 'Plus de 2 000 avis et une note de 4,7 sur Tripadvisor. Voici ce que nos clients en disent.',
      reviews: [
        {
          name: 'Hannah W.',
          origin: 'Manchester, R.U.',
          rating: 5,
          text: 'Absolument incroyable ! Des glaces d’une onctuosité inégalée. Service 5 étoiles par les propriétaires Yogini et Anil !',
        },
        {
          name: 'Marco D.',
          origin: 'Milan, Italie',
          rating: 5,
          text: 'Propreté impeccable et la crêpe fantasie pistache est à tomber. On ressent la passion dans chaque préparation.',
        },
        {
          name: 'Lisa & Tom',
          origin: 'Dublin, Irlande',
          rating: 5,
          text: 'Les toasties chauds sont un incontournable ! Fait minute et délicieux. Nous sommes revenus chaque matin pour le café Barraquito.',
        },
        {
          name: 'Sofie M.',
          origin: 'Berlin, Allemagne',
          rating: 5,
          text: 'Accueil chaleureux de Yogini et Anish à chaque visite. Endroit très propre, excellent café et thés glacés parfaits.',
        },
        {
          name: 'James P.',
          origin: 'Sydney, Australie',
          rating: 5,
          text: 'Superbe ambiance, smoothies très frais et la gaufre pistache est tout simplement divine.',
        },
        {
          name: 'Claire B.',
          origin: 'Toronto, Canada',
          rating: 5,
          text: 'Prix Travelers Choice amplement mérité. Service si chaleureux et personnalisé. Un vrai bijou à Puerto del Carmen.',
        },
      ],
    },
    location: {
      badge: 'Nous Rendre Visite',
      title: 'Retrouvez-nous sur la promenade',
      addressTitle: 'Adresse',
      addressText: 'Avenida de Las Playas, Aptos Cabrera L-1,\n35510 Puerto Del Carmen, Tías, Lanzarote',
      stripNote: 'Sur l\'avenue touristique principale à côté du supermarché Spar',
      hoursTitle: 'Heures d\'Ouverture',
      monSatHours: 'Lundi – Samedi : 9h30 – 22h00',
      sunHours: 'Dimanche : Ouvert en saison estivale',
      amenitiesTitle: 'Terrasse & Confort',
      amenities: [
        { label: 'Wi-Fi Gratuit' },
        { label: 'Terrasse Ensoleillée' },
        { label: 'Accessible PMR' },
      ],
      email: 'gelateriascoops@gmail.com',
      phone: '0034 928 322 270',
      mapLabel: 'Vous nous trouverez ici',
      oceanLabel: 'Océan Atlantique',
      streetLabel: 'Avenida de Las Playas',
    },
    footer: {
      description: 'Glacier sur la promenade de Puerto Del Carmen depuis 2022. Glaces, desserts, cafés & plus — préparés avec amour par Yogini & Anish.',
      exploreTitle: 'Explorer',
      visitTitle: 'Nous Rendre Visite',
      rights: 'Gelateria Carte D\'Or Café Scoops. Tous droits réservés.',
      locationNote: 'Puerto Del Carmen · Lanzarote · Îles Canaries',
    },
  },
};
