export const FOOD_IMAGES = {
  vadaPav:
    'https://images.pexels.com/photos/34682732/pexels-photo-34682732/free-photo-of-delicious-indian-snack-vada-pav-with-spicy-chili.jpeg?auto=compress&cs=tinysrgb&w=900',
  pavBhaji:
    'https://images.unsplash.com/photo-1606491956391-70868b5d0f47?auto=format&fit=crop&w=900&q=80',
  pavBhajiPlatter:
    'https://images.pexels.com/photos/7625089/pexels-photo-7625089.jpeg?auto=compress&cs=tinysrgb&w=900',
  masalaChai:
    'https://images.pexels.com/photos/34324342/pexels-photo-34324342.jpeg?auto=compress&cs=tinysrgb&w=900',
  chaiSnacks:
    'https://images.pexels.com/photos/35715586/pexels-photo-35715586.jpeg?auto=compress&cs=tinysrgb&w=900',
  filterCoffee:
    'https://images.pexels.com/photos/38201891/pexels-photo-38201891/free-photo-of-traditional-south-indian-filter-coffee-in-bengaluru.png?auto=compress&cs=tinysrgb&w=900',
  hotCoffee:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  blackCoffee:
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
  samosa:
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
  pakora:
    'https://images.pexels.com/photos/29547418/pexels-photo-29547418/free-photo-of-crispy-homemade-indian-pakora-on-paper-towel.jpeg?auto=compress&cs=tinysrgb&w=900',
  samosaChaat:
    'https://images.unsplash.com/photo-1732519970445-8f2d6998961f?auto=format&fit=crop&w=900&q=80',
  paniPuri:
    'https://images.pexels.com/photos/13063312/pexels-photo-13063312.jpeg?auto=compress&cs=tinysrgb&w=900',
  grilledSandwich:
    'https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=900&q=80',
  fries:
    'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=900&q=80',
  margheritaPizza:
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80',
  vegPizza:
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  burger:
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
  cheeseBurger:
    'https://images.pexels.com/photos/33502810/pexels-photo-33502810/free-photo-of-delicious-juicy-cheeseburgers-with-lettuce-and-tomato.jpeg?auto=compress&cs=tinysrgb&w=900',
  maggi:
    'https://images.pexels.com/photos/39007274/pexels-photo-39007274/free-photo-of-close-up-of-curly-instant-noodles.jpeg?auto=compress&cs=tinysrgb&w=900',
  gobiManchurian:
    'https://images.pexels.com/photos/29631489/pexels-photo-29631489.jpeg?auto=compress&cs=tinysrgb&w=900',
  chilliPaneer:
    'https://images.pexels.com/photos/29631468/pexels-photo-29631468.jpeg?auto=compress&cs=tinysrgb&w=900',
  friedRice:
    'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=900&q=80',
  hakkaNoodles:
    'https://images.pexels.com/photos/4635600/pexels-photo-4635600.jpeg?auto=compress&cs=tinysrgb&w=900',
  redPasta:
    'https://images.unsplash.com/photo-1516100882582-96c3a05fe590?auto=format&fit=crop&w=900&q=80',
  whitePasta:
    'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=900',
  chocolateShake:
    'https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=900&q=80',
  coldCoffee:
    'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
  mangoLassi:
    'https://images.pexels.com/photos/14509267/pexels-photo-14509267.jpeg?auto=compress&cs=tinysrgb&w=900',
  mangoShake:
    'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=80',
  watermelonJuice:
    'https://images.unsplash.com/photo-1567587407679-8187b3b972aa?auto=format&fit=crop&w=900&q=80',
  citrusJuice:
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80',
  strawberryLassi:
    'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=900&q=80',
  cafeInterior:
    'https://images.unsplash.com/photo-1556742400-b5b7c5121f99?auto=format&fit=crop&w=900&q=80',
} as const;

export const CAFE_INFO: {
  name: string;
  kannadaName: string;
  tagline: string;
  addressLines: string[];
  fullAddress: string;
  shortLocation: string;
  coordinates: { lat: number; lng: number };
  mapsUrl: string;
  mapsEmbedUrl: string;
  eveningChatsWindow: { startHour: number; endHour: number; label: string };
  phoneNumber: string | null;
  openingHours: string | null;
  paymentMethods: string[];
  serviceModes: string[];
} = {
  name: "Arya's Cafe & Kitchen",
  kannadaName: 'ಆರ್ಯಾಸ್ ಕೆಫೆ & ಕಿಚನ್',
  tagline: '100% Pure Vegetarian • Mumbai Street Soul, Mysuru Filter Coffee Heart',
  addressLines: [
    '8jqc+58c, High Tension Double Rd,',
    'Kumbarakoppal, Gokulam 3rd Stage,',
    'Vijayanagar, Mysuru, Karnataka 570016, India',
  ],
  fullAddress:
    "Arya's Cafe & Kitchen, 8jqc+58c, High Tension Double Rd, Kumbarakoppal, Gokulam 3rd Stage, Vijayanagar, Mysuru, Karnataka 570016, India",
  shortLocation: 'High Tension Double Rd, Gokulam 3rd Stage, Mysuru',
  coordinates: { lat: 12.337943, lng: 76.620781 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=12.337943,76.620781',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=12.337943,76.620781&z=17&output=embed',
  eveningChatsWindow: {
    startHour: 16,
    endHour: 22,
    label: '4:00 PM – 10:00 PM Daily',
  },
  // Owner-editable constants — leave null until confirmed so no placeholder phone is shown
  phoneNumber: null,
  openingHours: null,
  paymentMethods: ['BHIM UPI', 'Google Pay', 'PhonePe', 'Paytm', 'Cash'],
  serviceModes: ['Self-Service', 'Dine-In', 'Takeaway', 'UPI Accepted'],
};

export type CategoryId =
  | 'hot-tea'
  | 'filter-coffee'
  | 'best-with-chai'
  | 'maggi'
  | 'vada-pav'
  | 'sandwiches'
  | 'fries-bites'
  | 'pizza'
  | 'burgers'
  | 'mumbai-special'
  | 'indo-chinese-pasta'
  | 'evening-chats'
  | 'cold-coffee'
  | 'juices-shakes'
  | 'lassi-coolers'
  | 'value-combos';

export type QuickFilterId =
  | 'all'
  | 'under-50'
  | 'bestsellers'
  | 'mumbai-specials'
  | 'indo-chinese-pasta'
  | 'shakes-coffee'
  | 'combos'
  | 'chats';

export type VadaPavVariant = 'classic' | 'crispy';

export interface MenuCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  subtitle: string;
  note?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  categoryId: CategoryId;
  description: string;
  price: number | null;
  priceLabel?: string;
  isSeasonal?: boolean;
  variants?: {
    classic: number;
    crispy: number;
  };
  image: string;
  badge?: string;
  isBestseller?: boolean;
  isSignature?: boolean;
  tags: string[];
  kind?: 'snack' | 'drink' | 'combo';
}

export const CATEGORIES: MenuCategory[] = [
  {
    id: 'hot-tea',
    name: 'Hot Tea',
    shortName: 'Hot Tea',
    subtitle: 'Simmered fresh Mumbai-style chai poured piping hot',
  },
  {
    id: 'filter-coffee',
    name: 'Filter Coffee',
    shortName: 'Filter Coffee',
    subtitle: 'Authentic frothy Mysuru decoction brewed to perfection',
  },
  {
    id: 'best-with-chai',
    name: 'Best With Chai',
    shortName: 'With Chai',
    subtitle: 'Golden crisp snacks & pillowy buns made for dipping',
  },
  {
    id: 'maggi',
    name: 'Maggi',
    shortName: 'Maggi',
    subtitle: 'Steaming masala noodles with college-canteen nostalgia',
  },
  {
    id: 'vada-pav',
    name: 'Vada Pav',
    shortName: 'Vada Pav',
    subtitle: 'Six bold flavors — toggle Classic soft or Crispy crunch',
    note: 'Available in Classic & Crispy (+₹10)',
  },
  {
    id: 'sandwiches',
    name: 'Sandwiches',
    shortName: 'Sandwiches',
    subtitle: 'Butter-toasted crisp grilled layers packed with flavor',
  },
  {
    id: 'fries-bites',
    name: 'Fries & Bites',
    shortName: 'Fries & Bites',
    subtitle: 'Golden crunchy sharers dusted with bold seasonings',
  },
  {
    id: 'pizza',
    name: 'Pizza',
    shortName: 'Pizza',
    subtitle: 'Freshly baked cheesy crusts loaded with pure veg toppings',
  },
  {
    id: 'burgers',
    name: 'Burgers',
    shortName: 'Burgers',
    subtitle: 'Stacked toasted buns, crispy patties & creamy sauces',
  },
  {
    id: 'mumbai-special',
    name: 'Mumbai Special',
    shortName: 'Mumbai Special',
    subtitle: 'Iconic Chowpatty butter pav bhaji & spicy samosa pavs',
  },
  {
    id: 'indo-chinese-pasta',
    name: 'Indo-Chinese & Pasta',
    shortName: 'Wok & Pasta',
    subtitle: 'Sizzling wok tosses & creamy comforting penne bowls',
  },
  {
    id: 'evening-chats',
    name: 'Evening Chats',
    shortName: 'Evening Chats',
    subtitle: 'Live tangy street-chat counter every evening',
    note: 'Served 4:00 PM – 10:00 PM Daily',
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    shortName: 'Cold Coffee',
    subtitle: 'Thick, frosty café-style blended coffee indulgence',
  },
  {
    id: 'juices-shakes',
    name: 'Fresh Juices & Milk Shakes',
    shortName: 'Juices & Shakes',
    subtitle: 'Whole-fruit pressed juices & thick Belgian chocolate shakes',
  },
  {
    id: 'lassi-coolers',
    name: 'Lassi & Coolers',
    shortName: 'Lassi & Coolers',
    subtitle: 'Chilled churned curd lassis & Mysuru spiced majjige',
  },
  {
    id: 'value-combos',
    name: 'Value Combos',
    shortName: 'Combos',
    subtitle: 'Counter standee special pairings crafted for maximum value',
  },
];

export const QUICK_FILTERS: { id: QuickFilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'under-50', label: 'Under ₹50' },
  { id: 'bestsellers', label: 'Bestsellers' },
  { id: 'mumbai-specials', label: 'Mumbai Specials' },
  { id: 'indo-chinese-pasta', label: 'Indo-Chinese & Pasta' },
  { id: 'shakes-coffee', label: 'Shakes & Coffee' },
  { id: 'combos', label: 'Combos' },
  { id: 'chats', label: 'Chats (4–10 PM)' },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Hot Tea (6)
  {
    id: 'mumbai-chai',
    name: 'Mumbai Chai',
    categoryId: 'hot-tea',
    description: 'Strong, kadak Mumbai-style cutting milk tea brewed smooth.',
    price: 20,
    image: FOOD_IMAGES.masalaChai,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['chai', 'tea', 'hot', 'mumbai', 'cutting'],
    kind: 'drink',
  },
  {
    id: 'mumbai-masala-chai',
    name: 'Mumbai Masala Chai',
    categoryId: 'hot-tea',
    description: 'Aromatic spiced chai simmered with crushed ginger & cardamom.',
    price: 25,
    image: FOOD_IMAGES.masalaChai,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['chai', 'masala', 'tea', 'hot', 'mumbai', 'spiced'],
    kind: 'drink',
  },
  {
    id: 'gudwali-chai',
    name: 'Gudwali / Jaggery Chai',
    categoryId: 'hot-tea',
    description: 'Rich chai naturally sweetened with earthy caramel-toned jaggery.',
    price: 25,
    image: FOOD_IMAGES.chaiSnacks,
    tags: ['chai', 'jaggery', 'gud', 'tea', 'hot'],
    kind: 'drink',
  },
  {
    id: 'ginger-chai',
    name: 'Ginger Chai',
    categoryId: 'hot-tea',
    description: 'Bold adrak-infused milk tea — a rainy Mysuru evening favorite.',
    price: 25,
    image: FOOD_IMAGES.masalaChai,
    tags: ['chai', 'ginger', 'adrak', 'tea', 'hot'],
    kind: 'drink',
  },
  {
    id: 'lemon-black-tea',
    name: 'Lemon Black Tea',
    categoryId: 'hot-tea',
    description: 'Refreshing zesty black tea with a tangy squeeze of fresh lemon.',
    price: 25,
    image: FOOD_IMAGES.hotCoffee,
    tags: ['lemon', 'black tea', 'hot', 'refreshing'],
    kind: 'drink',
  },
  {
    id: 'green-tea',
    name: 'Green Tea',
    categoryId: 'hot-tea',
    description: 'Light, soothing steeped green tea cup to recharge your afternoon.',
    price: 25,
    image: FOOD_IMAGES.hotCoffee,
    tags: ['green tea', 'hot', 'light', 'healthy'],
    kind: 'drink',
  },

  // 2. Filter Coffee (3)
  {
    id: 'mysore-filter-coffee',
    name: 'Mysore Filter Coffee',
    categoryId: 'filter-coffee',
    description: 'Classic frothy South Indian brass-filter decoction with hot milk.',
    price: 25,
    image: FOOD_IMAGES.filterCoffee,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['coffee', 'filter coffee', 'mysore', 'mysuru', 'hot'],
    kind: 'drink',
  },
  {
    id: 'gudwali-coffee',
    name: 'Gudwali / Jaggery Coffee',
    categoryId: 'filter-coffee',
    description: 'Traditional roasted filter coffee sweetened with warm jaggery.',
    price: 25,
    image: FOOD_IMAGES.filterCoffee,
    tags: ['coffee', 'jaggery', 'gud', 'filter', 'hot'],
    kind: 'drink',
  },
  {
    id: 'black-coffee',
    name: 'Black Coffee',
    categoryId: 'filter-coffee',
    description: 'Clean, aromatic freshly brewed decoction served dark and bold.',
    price: 25,
    image: FOOD_IMAGES.blackCoffee,
    tags: ['coffee', 'black', 'hot', 'decoction'],
    kind: 'drink',
  },

  // 3. Best With Chai (4)
  {
    id: 'maska-bun',
    name: 'Maska Bun / Jam Bun',
    categoryId: 'best-with-chai',
    description: 'Soft sweet bun generously slathered with velvety butter or fruit jam.',
    price: 25,
    image: FOOD_IMAGES.chaiSnacks,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['bun', 'maska', 'jam', 'chai', 'mumbai', 'breakfast'],
    kind: 'snack',
  },
  {
    id: 'onion-bhajiya',
    name: 'Onion Bhajiya',
    categoryId: 'best-with-chai',
    description: 'Crispy spiced gram-flour onion fritters served piping hot.',
    price: 60,
    image: FOOD_IMAGES.pakora,
    tags: ['bhajiya', 'pakora', 'onion', 'crispy', 'chai', 'monsoon'],
    kind: 'snack',
  },
  {
    id: 'samosa-2pcs',
    name: 'Samosa (2 pcs)',
    categoryId: 'best-with-chai',
    description: 'Flaky golden pastry triangles stuffed with spiced potato & peas.',
    price: 50,
    image: FOOD_IMAGES.samosa,
    tags: ['samosa', 'chai', 'snack', 'crispy', 'potato'],
    kind: 'snack',
  },
  {
    id: 'sabudana-vada',
    name: 'Sabudana Vada',
    categoryId: 'best-with-chai',
    description: 'Crunchy Maharashtrian tapioca-peanut patties fried golden brown.',
    price: 50,
    image: FOOD_IMAGES.pakora,
    tags: ['sabudana', 'vada', 'mumbai', 'maharashtrian', 'snack'],
    kind: 'snack',
  },

  // 4. Maggi (4)
  {
    id: 'classic-maggi',
    name: 'Classic Maggi',
    categoryId: 'maggi',
    description: 'Beloved piping-hot masala Maggi noodles cooked just right.',
    price: 50,
    image: FOOD_IMAGES.maggi,
    tags: ['maggi', 'noodles', 'masala', 'classic', 'student'],
    kind: 'snack',
  },
  {
    id: 'cheese-chilli-maggi',
    name: 'Cheese Chilli Maggi',
    categoryId: 'maggi',
    description: 'Fiery green-chilli masala Maggi crowned with melted cheese.',
    price: 60,
    image: FOOD_IMAGES.maggi,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['maggi', 'cheese', 'chilli', 'spicy', 'noodles'],
    kind: 'snack',
  },
  {
    id: 'hot-spicy-maggi',
    name: 'Hot & Spicy Maggi',
    categoryId: 'maggi',
    description: 'Extra-zingy masala toss with red chilli kick for spice lovers.',
    price: 65,
    image: FOOD_IMAGES.maggi,
    tags: ['maggi', 'spicy', 'hot', 'noodles'],
    kind: 'snack',
  },
  {
    id: 'vegetable-maggi',
    name: 'Vegetable Maggi',
    categoryId: 'maggi',
    description: 'Comforting masala noodles loaded with crunchy garden veggies.',
    price: 55,
    image: FOOD_IMAGES.maggi,
    tags: ['maggi', 'veg', 'vegetable', 'noodles'],
    kind: 'snack',
  },

  // 5. Vada Pav (6) — Classic & Crispy Variants
  {
    id: 'mumbai-vada-pav',
    name: 'Mumbai Vada Pav',
    categoryId: 'vada-pav',
    description: 'Iconic spiced batata vada in soft ladi pav with garlic chutney & mirchi.',
    price: 40,
    variants: { classic: 40, crispy: 50 },
    image: FOOD_IMAGES.vadaPav,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['vada pav', 'mumbai', 'classic', 'crispy', 'street food'],
    kind: 'snack',
  },
  {
    id: 'cheese-vada-pav',
    name: 'Cheese Vada Pav',
    categoryId: 'vada-pav',
    description: 'Mumbai vada pav generously layered with rich melted cheese.',
    price: 60,
    variants: { classic: 60, crispy: 70 },
    image: FOOD_IMAGES.vadaPav,
    tags: ['vada pav', 'cheese', 'mumbai', 'classic', 'crispy'],
    kind: 'snack',
  },
  {
    id: 'peri-peri-vada-pav',
    name: 'Peri Peri Vada Pav',
    categoryId: 'vada-pav',
    description: 'Zesty African bird-eye peri peri spice dust on hot batata vada.',
    price: 50,
    variants: { classic: 50, crispy: 60 },
    image: FOOD_IMAGES.vadaPav,
    tags: ['vada pav', 'peri peri', 'spicy', 'mumbai'],
    kind: 'snack',
  },
  {
    id: 'tandoori-vada-pav',
    name: 'Tandoori Vada Pav',
    categoryId: 'vada-pav',
    description: 'Smoky creamy tandoori mayo drizzle with crunchy spicy chutney.',
    price: 50,
    variants: { classic: 50, crispy: 60 },
    image: FOOD_IMAGES.vadaPav,
    tags: ['vada pav', 'tandoori', 'smoky', 'mumbai'],
    kind: 'snack',
  },
  {
    id: 'schezwan-vada-pav',
    name: 'Schezwan Vada Pav',
    categoryId: 'vada-pav',
    description: 'Desi Indo-Chinese punch with fiery house garlic schezwan sauce.',
    price: 50,
    variants: { classic: 50, crispy: 60 },
    image: FOOD_IMAGES.vadaPav,
    tags: ['vada pav', 'schezwan', 'spicy', 'mumbai'],
    kind: 'snack',
  },
  {
    id: 'junglee-vada-pav',
    name: 'Junglee Vada Pav',
    categoryId: 'vada-pav',
    description: 'Loaded powerhouse stack of bold chutneys, masala crunch & extra zing.',
    price: 70,
    variants: { classic: 70, crispy: 80 },
    image: FOOD_IMAGES.vadaPav,
    badge: 'Signature',
    isSignature: true,
    isBestseller: true,
    tags: ['vada pav', 'junglee', 'signature', 'loaded', 'mumbai'],
    kind: 'snack',
  },

  // 6. Sandwiches (5)
  {
    id: 'veg-grilled-sandwich',
    name: 'Veg Grilled Sandwich',
    categoryId: 'sandwiches',
    description: 'Crisp toasted bread layered with spiced veggies & mint chutney.',
    price: 89,
    image: FOOD_IMAGES.grilledSandwich,
    tags: ['sandwich', 'veg', 'grilled', 'toasted'],
    kind: 'snack',
  },
  {
    id: 'aloo-tikka-sandwich',
    name: 'Aloo Tikka Sandwich',
    categoryId: 'sandwiches',
    description: 'Flavorful toasted potato tikka filling with tangy house sauces.',
    price: 99,
    image: FOOD_IMAGES.grilledSandwich,
    tags: ['sandwich', 'aloo', 'tikka', 'grilled'],
    kind: 'snack',
  },
  {
    id: 'paneer-sandwich',
    name: 'Paneer Sandwich',
    categoryId: 'sandwiches',
    description: 'Protein-rich spiced cottage cheese cubes grilled golden & crisp.',
    price: 99,
    image: FOOD_IMAGES.grilledSandwich,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['sandwich', 'paneer', 'grilled', 'protein'],
    kind: 'snack',
  },
  {
    id: 'corn-sandwich',
    name: 'Corn Sandwich',
    categoryId: 'sandwiches',
    description: 'Creamy sweet-corn crunch seasoned with herbs & black pepper.',
    price: 89,
    image: FOOD_IMAGES.grilledSandwich,
    tags: ['sandwich', 'corn', 'creamy', 'grilled'],
    kind: 'snack',
  },
  {
    id: 'cheese-chilli-sandwich',
    name: 'Cheese Chilli Sandwich',
    categoryId: 'sandwiches',
    description: 'Ooey-gooey melted cheese with green chilli & bell pepper crunch.',
    price: 89,
    image: FOOD_IMAGES.grilledSandwich,
    tags: ['sandwich', 'cheese', 'chilli', 'spicy', 'grilled'],
    kind: 'snack',
  },

  // 7. Fries & Bites (5)
  {
    id: 'classic-fries',
    name: 'Classic Fries',
    categoryId: 'fries-bites',
    description: 'Golden crisp salted potato fries fried fresh to order.',
    price: 70,
    image: FOOD_IMAGES.fries,
    tags: ['fries', 'classic', 'salted', 'crispy'],
    kind: 'snack',
  },
  {
    id: 'cheesy-fries',
    name: 'Cheesy Fries',
    categoryId: 'fries-bites',
    description: 'Crispy fries smothered in rich velvety liquid cheddar cheese.',
    price: 90,
    image: FOOD_IMAGES.fries,
    tags: ['fries', 'cheese', 'cheesy', 'loaded'],
    kind: 'snack',
  },
  {
    id: 'peri-peri-fries',
    name: 'Peri Peri Fries',
    categoryId: 'fries-bites',
    description: 'Tangy, fiery peri peri masala dusted generously over hot fries.',
    price: 80,
    image: FOOD_IMAGES.fries,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['fries', 'peri peri', 'spicy', 'crispy'],
    kind: 'snack',
  },
  {
    id: 'tandoori-fries',
    name: 'Tandoori Fries',
    categoryId: 'fries-bites',
    description: 'Crunchy golden fries drizzled with smoky spiced tandoori sauce.',
    price: 90,
    image: FOOD_IMAGES.fries,
    tags: ['fries', 'tandoori', 'smoky', 'loaded'],
    kind: 'snack',
  },
  {
    id: 'veg-nuggets',
    name: 'Veg Nuggets',
    categoryId: 'fries-bites',
    description: 'Bite-sized crispy golden veggie nuggets paired with dip.',
    price: 69,
    image: FOOD_IMAGES.fries,
    tags: ['nuggets', 'veg', 'bites', 'crispy'],
    kind: 'snack',
  },

  // 8. Pizza (5)
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    categoryId: 'pizza',
    description: 'Timeless tangy tomato sauce & bubbly mozzarella on crisp crust.',
    price: 69,
    image: FOOD_IMAGES.margheritaPizza,
    tags: ['pizza', 'margherita', 'cheese', 'classic'],
    kind: 'snack',
  },
  {
    id: 'classic-veg-pizza',
    name: 'Classic Veg Pizza',
    categoryId: 'pizza',
    description: 'Loaded with crisp onion, capsicum, juicy tomato & melted cheese.',
    price: 89,
    image: FOOD_IMAGES.vegPizza,
    tags: ['pizza', 'veg', 'classic', 'cheese'],
    kind: 'snack',
  },
  {
    id: 'corn-veg-pizza',
    name: 'Corn Veg Pizza',
    categoryId: 'pizza',
    description: 'Golden sweet corn kernels baked over herbs and gooey mozzarella.',
    price: 99,
    image: FOOD_IMAGES.vegPizza,
    tags: ['pizza', 'corn', 'veg', 'cheese'],
    kind: 'snack',
  },
  {
    id: 'chilli-paneer-pizza',
    name: 'Chilli Paneer Pizza',
    categoryId: 'pizza',
    description: 'Spicy Indo-fusion paneer chunks on a bubbling cheese pizza base.',
    price: 109,
    image: FOOD_IMAGES.margheritaPizza,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['pizza', 'paneer', 'chilli', 'spicy', 'fusion'],
    kind: 'snack',
  },
  {
    id: 'veg-supreme-pizza',
    name: 'Veg Supreme Pizza',
    categoryId: 'pizza',
    description: 'Our fullest loaded veggie feast with olives, corn & peppers.',
    price: 119,
    image: FOOD_IMAGES.vegPizza,
    tags: ['pizza', 'supreme', 'loaded', 'veg'],
    kind: 'snack',
  },

  // 9. Burgers (4)
  {
    id: 'veggie-burger',
    name: 'Veggie Burger',
    categoryId: 'burgers',
    description: 'Crisp garden veg patty tucked with lettuce, tomato & mayo.',
    price: 79,
    image: FOOD_IMAGES.burger,
    tags: ['burger', 'veg', 'veggie', 'classic'],
    kind: 'snack',
  },
  {
    id: 'aloo-tikki-burger',
    name: 'Aloo Tikki Burger',
    categoryId: 'burgers',
    description: 'Crunchy spiced potato tikki with tangy sauces in soft bun.',
    price: 79,
    image: FOOD_IMAGES.burger,
    tags: ['burger', 'aloo', 'tikki', 'indian'],
    kind: 'snack',
  },
  {
    id: 'maharaja-burger',
    name: 'Maharaja Burger',
    categoryId: 'burgers',
    description: 'Royal double-layered veggie burger built for hearty appetites.',
    price: 89,
    image: FOOD_IMAGES.cheeseBurger,
    tags: ['burger', 'maharaja', 'double', 'cheese'],
    kind: 'snack',
  },
  {
    id: 'crispy-paneer-burger',
    name: 'Crispy Paneer Burger',
    categoryId: 'burgers',
    description: 'Golden-fried paneer slab, crisp slaw & zesty signature dressing.',
    price: 99,
    image: FOOD_IMAGES.cheeseBurger,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['burger', 'paneer', 'crispy', 'protein'],
    kind: 'snack',
  },

  // 10. Mumbai Special (5)
  {
    id: 'pav-bhaji',
    name: 'Pav Bhaji',
    categoryId: 'mumbai-special',
    description: 'Slow-simmered spicy vegetable mash with two soft toasted pavs.',
    price: 120,
    image: FOOD_IMAGES.pavBhaji,
    tags: ['pav bhaji', 'mumbai', 'street food', 'spicy'],
    kind: 'snack',
  },
  {
    id: 'butter-pav-bhaji',
    name: 'Butter Pav Bhaji',
    categoryId: 'mumbai-special',
    description: 'Chowpatty-style bhaji finished with generous melted butter & lime.',
    price: 130,
    image: FOOD_IMAGES.pavBhaji,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['pav bhaji', 'butter', 'mumbai', 'street food'],
    kind: 'snack',
  },
  {
    id: 'cheese-pav-bhaji',
    name: 'Cheese Pav Bhaji',
    categoryId: 'mumbai-special',
    description: 'Hot buttered pav bhaji buried under a snowy crown of grated cheese.',
    price: 140,
    image: FOOD_IMAGES.pavBhajiPlatter,
    tags: ['pav bhaji', 'cheese', 'mumbai', 'loaded'],
    kind: 'snack',
  },
  {
    id: 'samosa-pav',
    name: 'Samosa Pav',
    categoryId: 'mumbai-special',
    description: 'Crispy hot samosa pressed into chutney-smeared Mumbai ladi pav.',
    price: 50,
    image: FOOD_IMAGES.samosa,
    tags: ['samosa', 'pav', 'mumbai', 'street food'],
    kind: 'snack',
  },
  {
    id: 'cheese-samosa-pav',
    name: 'Cheese Samosa Pav',
    categoryId: 'mumbai-special',
    description: 'Classic Mumbai samosa pav upgraded with gooey melted cheese.',
    price: 60,
    image: FOOD_IMAGES.samosa,
    tags: ['samosa', 'pav', 'cheese', 'mumbai'],
    kind: 'snack',
  },

  // 11. Indo-Chinese & Pasta (6)
  {
    id: 'gobi-manchurian',
    name: 'Gobi Manchurian',
    categoryId: 'indo-chinese-pasta',
    description: 'Crisp cauliflower florets wok-tossed in glossy garlic-soy sauce.',
    price: 79,
    image: FOOD_IMAGES.gobiManchurian,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['gobi', 'manchurian', 'chinese', 'indo-chinese', 'spicy'],
    kind: 'snack',
  },
  {
    id: 'chilli-paneer',
    name: 'Chilli Paneer',
    categoryId: 'indo-chinese-pasta',
    description: 'Golden paneer cubes tossed with bell peppers & fiery chilli glaze.',
    price: 99,
    image: FOOD_IMAGES.chilliPaneer,
    tags: ['paneer', 'chilli', 'chinese', 'indo-chinese', 'spicy'],
    kind: 'snack',
  },
  {
    id: 'veg-fried-rice',
    name: 'Veg Fried Rice',
    categoryId: 'indo-chinese-pasta',
    description: 'Smoky wok-tossed basmati rice with crunchy veggies & soy aroma.',
    price: 89,
    image: FOOD_IMAGES.friedRice,
    tags: ['fried rice', 'rice', 'veg', 'chinese', 'indo-chinese'],
    kind: 'snack',
  },
  {
    id: 'veg-noodles',
    name: 'Veg Noodles',
    categoryId: 'indo-chinese-pasta',
    description: 'Street-style hakka noodles stir-fried hot with crisp vegetables.',
    price: 89,
    image: FOOD_IMAGES.hakkaNoodles,
    tags: ['noodles', 'hakka', 'veg', 'chinese', 'indo-chinese'],
    kind: 'snack',
  },
  {
    id: 'arrabiata-penne-pasta',
    name: 'Arrabiata Penne Pasta',
    categoryId: 'indo-chinese-pasta',
    description: 'Al-dente penne coated in zesty garlic-tomato red chilli sauce.',
    price: 139,
    image: FOOD_IMAGES.redPasta,
    tags: ['pasta', 'penne', 'arrabiata', 'red sauce', 'italian'],
    kind: 'snack',
  },
  {
    id: 'creamy-cheese-penne-pasta',
    name: 'Creamy Cheese Penne Pasta',
    categoryId: 'indo-chinese-pasta',
    description: 'Silky white-sauce alfredo penne finished with herbs & rich cheese.',
    price: 145,
    image: FOOD_IMAGES.whitePasta,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['pasta', 'penne', 'alfredo', 'white sauce', 'cheese', 'creamy'],
    kind: 'snack',
  },

  // 12. Evening Chats (3) — 4:00 PM – 10:00 PM
  {
    id: 'pani-puri',
    name: 'Pani Puri',
    categoryId: 'evening-chats',
    description: 'Crisp hollow puris filled with spiced potato & chilled tangy mint pani.',
    price: 50,
    image: FOOD_IMAGES.paniPuri,
    badge: 'Fresh Street Counter • 4–10 PM',
    tags: ['pani puri', 'chat', 'chaat', 'evening', 'street food'],
    kind: 'snack',
  },
  {
    id: 'samosa-chat',
    name: 'Samosa Chat',
    categoryId: 'evening-chats',
    description: 'Crushed crispy samosa topped with chole, curd, chutneys & crunchy sev.',
    price: 69,
    image: FOOD_IMAGES.samosaChaat,
    badge: 'Fresh Street Counter • 4–10 PM',
    tags: ['samosa', 'chat', 'chaat', 'evening', 'tangy'],
    kind: 'snack',
  },
  {
    id: 'aloo-tikki-chat',
    name: 'Aloo Tikki Chat',
    categoryId: 'evening-chats',
    description: 'Crisp potato tikki drenched in spiced chickpeas, yogurt & tamarind.',
    price: 69,
    image: FOOD_IMAGES.samosaChaat,
    badge: 'Fresh Street Counter • 4–10 PM',
    tags: ['aloo tikki', 'chat', 'chaat', 'evening', 'street food'],
    kind: 'snack',
  },

  // 13. Cold Coffee (3)
  {
    id: 'hard-rock-coffee',
    name: 'Hard Rock Coffee',
    categoryId: 'cold-coffee',
    description: 'Strong, chilled thick café-blended coffee with bold cocoa finish.',
    price: 70,
    image: FOOD_IMAGES.coldCoffee,
    tags: ['cold coffee', 'coffee', 'chilled', 'hard rock'],
    kind: 'drink',
  },
  {
    id: 'belgian-coffee',
    name: 'Belgian Coffee',
    categoryId: 'cold-coffee',
    description: 'Velvety cold coffee swirled with rich dark Belgian chocolate.',
    price: 80,
    image: FOOD_IMAGES.coldCoffee,
    badge: 'Bestseller',
    isBestseller: true,
    tags: ['cold coffee', 'belgian', 'chocolate', 'coffee', 'chilled'],
    kind: 'drink',
  },
  {
    id: 'ferrero-coffee',
    name: 'Ferrero Coffee',
    categoryId: 'cold-coffee',
    description: 'Hazelnut-chocolate cold coffee indulgence topped with crunch.',
    price: 80,
    image: FOOD_IMAGES.coldCoffee,
    tags: ['cold coffee', 'ferrero', 'hazelnut', 'chocolate', 'coffee'],
    kind: 'drink',
  },

  // 14. Fresh Juices & Milk Shakes (9)
  {
    id: 'watermelon-juice',
    name: 'Watermelon Juice',
    categoryId: 'juices-shakes',
    description: 'Freshly pressed ruby-red watermelon cooler — crisp & hydrating.',
    price: 50,
    image: FOOD_IMAGES.watermelonJuice,
    tags: ['juice', 'watermelon', 'fresh', 'fruit', 'cooler'],
    kind: 'drink',
  },
  {
    id: 'citrus-juice',
    name: 'Pineapple / Orange / Mosambi Juice',
    categoryId: 'juices-shakes',
    description: 'Your choice of tangy fresh pineapple, orange or sweet mosambi.',
    price: 50,
    image: FOOD_IMAGES.citrusJuice,
    tags: ['juice', 'pineapple', 'orange', 'mosambi', 'citrus', 'fresh'],
    kind: 'drink',
  },
  {
    id: 'chikoo-muskmelon-shake',
    name: 'Chikoo Shake / Musk Melon Shake',
    categoryId: 'juices-shakes',
    description: 'Creamy whole-fruit milkshake blended fresh — chikoo or musk melon.',
    price: 50,
    image: FOOD_IMAGES.mangoShake,
    tags: ['shake', 'chikoo', 'musk melon', 'milkshake', 'fruit'],
    kind: 'drink',
  },
  {
    id: 'mango-shake',
    name: 'Mango Shake',
    categoryId: 'juices-shakes',
    description: 'Rich, velvety golden mango blended cold with creamy milk.',
    price: 70,
    image: FOOD_IMAGES.mangoShake,
    tags: ['shake', 'mango', 'milkshake', 'fruit'],
    kind: 'drink',
  },
  {
    id: 'apple-avocado-shake',
    name: 'Apple / Avocado Shake',
    categoryId: 'juices-shakes',
    description: 'Seasonal fresh-blended apple or buttery avocado shake.',
    price: null,
    priceLabel: 'Seasonal / Ask at Counter',
    isSeasonal: true,
    image: FOOD_IMAGES.mangoLassi,
    badge: 'Seasonal',
    tags: ['shake', 'apple', 'avocado', 'seasonal', 'fruit'],
    kind: 'drink',
  },
  {
    id: 'belgian-chocolate-shake',
    name: "Arya's Signature Belgian Chocolate Shake",
    categoryId: 'juices-shakes',
    description: 'Ultra-thick dark Belgian chocolate shake — our house legend.',
    price: 80,
    image: FOOD_IMAGES.chocolateShake,
    badge: 'Signature Bestseller',
    isBestseller: true,
    isSignature: true,
    tags: ['shake', 'belgian', 'chocolate', 'signature', 'bestseller', 'milkshake'],
    kind: 'drink',
  },
  {
    id: 'body-cooler-shake',
    name: 'Body Cooler Shake',
    categoryId: 'juices-shakes',
    description: 'Refreshing chilled blend crafted to beat warm Mysuru afternoons.',
    price: 70,
    image: FOOD_IMAGES.watermelonJuice,
    tags: ['shake', 'cooler', 'summer', 'chilled'],
    kind: 'drink',
  },
  {
    id: 'ferrero-rocher-shake',
    name: 'Ferrero Rocher Shake',
    categoryId: 'juices-shakes',
    description: 'Decadent roasted hazelnut & chocolate milkshake with silky richness.',
    price: 80,
    image: FOOD_IMAGES.chocolateShake,
    tags: ['shake', 'ferrero', 'rocher', 'chocolate', 'hazelnut'],
    kind: 'drink',
  },
  {
    id: 'nutella-shake',
    name: 'Nutella Shake',
    categoryId: 'juices-shakes',
    description: 'Generous scoops of creamy Nutella spun into a luscious thick shake.',
    price: 119,
    image: FOOD_IMAGES.chocolateShake,
    tags: ['shake', 'nutella', 'chocolate', 'hazelnut', 'thick'],
    kind: 'drink',
  },

  // 15. Lassi & Coolers (4)
  {
    id: 'butter-milk-majjige',
    name: 'Butter Milk / Majjige',
    categoryId: 'lassi-coolers',
    description: 'Chilled Mysuru-style spiced buttermilk — light & rejuvenating.',
    price: 30,
    image: FOOD_IMAGES.mangoLassi,
    tags: ['buttermilk', 'majjige', 'chaas', 'cooler', 'mysore'],
    kind: 'drink',
  },
  {
    id: 'sweet-lassi',
    name: 'Sweet Lassi',
    categoryId: 'lassi-coolers',
    description: 'Thick churned creamy yogurt lassi subtly perfumed with cardamom.',
    price: 60,
    image: FOOD_IMAGES.mangoLassi,
    tags: ['lassi', 'sweet', 'yogurt', 'cooler'],
    kind: 'drink',
  },
  {
    id: 'mango-lassi',
    name: 'Mango Lassi',
    categoryId: 'lassi-coolers',
    description: 'Silky sweet mango pulp whisked smoothly into chilled thick curd.',
    price: 70,
    image: FOOD_IMAGES.mangoLassi,
    tags: ['lassi', 'mango', 'cooler', 'summer'],
    kind: 'drink',
  },
  {
    id: 'strawberry-lassi',
    name: 'Strawberry Lassi',
    categoryId: 'lassi-coolers',
    description: 'Tangy-sweet berry pink lassi whipped airy and refreshing.',
    price: 70,
    image: FOOD_IMAGES.strawberryLassi,
    tags: ['lassi', 'strawberry', 'pink', 'cooler'],
    kind: 'drink',
  },

  // 16. Value Combos (2)
  {
    id: 'combo-pizza-drink',
    name: 'Chilli Corn Pizza (7") + Pepsi or 7Up (400ml)',
    categoryId: 'value-combos',
    description: 'Hot 7-inch cheesy chilli corn pizza paired with a chilled 400ml fizz.',
    price: 109,
    image: FOOD_IMAGES.vegPizza,
    badge: 'Value Feast',
    isBestseller: true,
    tags: ['combo', 'pizza', 'corn', 'pepsi', '7up', 'value', 'offer'],
    kind: 'combo',
  },
  {
    id: 'combo-sandwich-fries',
    name: 'Aloo Tikki Sandwich + Peri Peri Fries',
    categoryId: 'value-combos',
    description: 'Spicy. Satisfying. Delicious. Crispy grilled sandwich & fiery fries.',
    price: 129,
    image: FOOD_IMAGES.grilledSandwich,
    badge: 'Standee Special',
    isSignature: true,
    isBestseller: true,
    tags: ['combo', 'sandwich', 'aloo tikki', 'peri peri', 'fries', 'offer'],
    kind: 'combo',
  },
];

export interface SpotlightOffer {
  id: string;
  eyebrow: string;
  title: string;
  tagline: string;
  priceText: string;
  image: string;
  itemId: string;
  variant?: VadaPavVariant;
  featured?: boolean;
  actionLabel: string;
  secondaryJumpCategory?: CategoryId;
}

export const SPOTLIGHT_OFFERS: SpotlightOffer[] = [
  {
    id: 'spot-sandwich-fries',
    eyebrow: 'Counter Standee Combo',
    title: 'Aloo Tikki Sandwich + Peri Peri Fries',
    tagline: 'Spicy. Satisfying. Delicious.',
    priceText: '₹129',
    image: FOOD_IMAGES.grilledSandwich,
    itemId: 'combo-sandwich-fries',
    featured: true,
    actionLabel: 'Add Combo',
  },
  {
    id: 'spot-pizza-drink',
    eyebrow: 'Value Feast',
    title: '7" Chilli Corn Pizza + Pepsi / 7Up (400ml)',
    tagline: 'Fresh cheesy crunch + ice-cold fizz.',
    priceText: '₹109',
    image: FOOD_IMAGES.vegPizza,
    itemId: 'combo-pizza-drink',
    featured: true,
    actionLabel: 'Add Combo',
  },
  {
    id: 'spot-belgian-shake',
    eyebrow: 'House Bestseller',
    title: "Arya's Signature Belgian Chocolate Shake",
    tagline: 'Thick, velvety & unapologetically rich.',
    priceText: '₹80',
    image: FOOD_IMAGES.chocolateShake,
    itemId: 'belgian-chocolate-shake',
    actionLabel: 'Add Shake',
  },
  {
    id: 'spot-vada-pav',
    eyebrow: '6 Bold Flavors',
    title: 'Classic vs. Crispy Vada Pav Lineup',
    tagline: 'Soft ladi pav or extra-crunch upgrade.',
    priceText: 'From ₹40',
    image: FOOD_IMAGES.vadaPav,
    itemId: 'mumbai-vada-pav',
    variant: 'classic',
    actionLabel: 'Add Classic',
    secondaryJumpCategory: 'vada-pav',
  },
  {
    id: 'spot-wok-pasta',
    eyebrow: 'Fresh From The Wok & Kitchen',
    title: 'Street-Style Indo-Chinese & Penne Pastas',
    tagline: 'Gobi Manchurian, Chilli Paneer & Creamy Alfredo.',
    priceText: '₹79 – ₹145',
    image: FOOD_IMAGES.gobiManchurian,
    itemId: 'gobi-manchurian',
    actionLabel: 'Add Gobi',
    secondaryJumpCategory: 'indo-chinese-pasta',
  },
];

export interface CravingPreset {
  id: string;
  emoji: string;
  label: string;
  moodNote: string;
  totalPrice: number;
  items: { itemId: string; variant?: VadaPavVariant }[];
  altLabel?: string;
  altItems?: { itemId: string; variant?: VadaPavVariant }[];
  altTotal?: number;
}

export const CRAVING_PRESETS: CravingPreset[] = [
  {
    id: 'rainy-chai',
    emoji: '☕',
    label: 'Rainy Chai Break',
    moodNote: 'Made for overcast Gokulam evenings & unhurried catch-ups.',
    totalPrice: 75,
    items: [
      { itemId: 'mumbai-masala-chai' },
      { itemId: 'samosa-2pcs' },
    ],
    altLabel: 'Try the ₹50 Classic Swap: Maska Bun + Mysore Filter Coffee',
    altItems: [{ itemId: 'maska-bun' }, { itemId: 'mysore-filter-coffee' }],
    altTotal: 50,
  },
  {
    id: 'student-saver',
    emoji: '💸',
    label: 'Student Pocket Saver',
    moodNote: 'Big Mumbai comfort, zero wallet guilt — under ₹100!',
    totalPrice: 90,
    items: [
      { itemId: 'mumbai-vada-pav', variant: 'classic' },
      { itemId: 'classic-maggi' },
    ],
  },
  {
    id: 'spicy-street',
    emoji: '🔥',
    label: 'Spicy Street Craving',
    moodNote: 'Wok-hei crunch meets fiery Indo-Chinese satisfaction.',
    totalPrice: 168,
    items: [
      { itemId: 'gobi-manchurian' },
      { itemId: 'veg-fried-rice' },
    ],
  },
  {
    id: 'cheese-overload',
    emoji: '🧀',
    label: 'Ultimate Cheese Overload',
    moodNote: 'Double the melt, double the happiness. Zero regrets.',
    totalPrice: 230,
    items: [
      { itemId: 'cheese-pav-bhaji' },
      { itemId: 'cheesy-fries' },
    ],
  },
  {
    id: 'sweet-hangout',
    emoji: '🍫',
    label: 'Sweet & Chilled Hangout',
    moodNote: 'Two icy crowd-favorites for dessert-first cafe dates.',
    totalPrice: 160,
    items: [
      { itemId: 'belgian-chocolate-shake' },
      { itemId: 'ferrero-coffee' },
    ],
  },
];

export const getMenuItemById = (id: string): MenuItem | undefined =>
  MENU_ITEMS.find((item) => item.id === id);

export const getItemPrice = (item: MenuItem, variant?: VadaPavVariant): number | null => {
  if (item.isSeasonal || item.price === null) return null;
  if (item.variants && variant) return item.variants[variant];
  return item.price;
};

export const formatRupees = (amount: number): string => `₹${amount}`;
