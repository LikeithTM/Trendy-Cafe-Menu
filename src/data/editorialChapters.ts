import { CategoryId, FOOD_IMAGES, VadaPavVariant } from './menuData';

export interface ChapterItemRef {
  itemId: string;
  variant?: VadaPavVariant;
}

export interface SignatureChapter {
  id: string;
  index: string;
  tabLabel: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  jumpCategory: CategoryId;
  items: ChapterItemRef[];
}

export const SIGNATURE_CHAPTERS: SignatureChapter[] = [
  {
    id: 'mumbai-street',
    index: '01',
    tabLabel: 'Mumbai Street',
    headline: 'Straight from Chowpatty & Dadar',
    description:
      'Piping-hot spiced batata vadas tucked inside soft ladi pav, served beside slow-simmered butter pav bhaji.',
    image: FOOD_IMAGES.vadaPav,
    imageAlt: 'Mumbai Vada Pav served with green chilli',
    jumpCategory: 'vada-pav',
    items: [
      { itemId: 'mumbai-vada-pav', variant: 'classic' },
      { itemId: 'butter-pav-bhaji' },
      { itemId: 'junglee-vada-pav', variant: 'crispy' },
    ],
  },
  {
    id: 'wok-pasta',
    index: '02',
    tabLabel: 'Kitchen Wok & Pasta',
    headline: 'High-Flame Wok & Creamy Penne',
    description:
      'Glossy garlic-soy Gobi Manchurian, smoky Chilli Paneer, and velvety white-sauce penne tossed fresh to order.',
    image: FOOD_IMAGES.gobiManchurian,
    imageAlt: 'Crispy Gobi Manchurian tossed fresh in garlic soy sauce',
    jumpCategory: 'indo-chinese-pasta',
    items: [
      { itemId: 'gobi-manchurian' },
      { itemId: 'chilli-paneer' },
      { itemId: 'creamy-cheese-penne-pasta' },
    ],
  },
  {
    id: 'shakes-coffee',
    index: '03',
    tabLabel: 'Thick Shakes & Filter Coffee',
    headline: 'Mysuru Decoction to Belgian Cocoa',
    description:
      'Frothy brass-filter morning coffee meets ultra-thick dark Belgian chocolate shakes poured ice-cold.',
    image: FOOD_IMAGES.chocolateShake,
    imageAlt: 'Thick Belgian Chocolate Milkshake',
    jumpCategory: 'juices-shakes',
    items: [
      { itemId: 'mysore-filter-coffee' },
      { itemId: 'belgian-chocolate-shake' },
      { itemId: 'belgian-coffee' },
    ],
  },
  {
    id: 'value-combos',
    index: '04',
    tabLabel: 'Value Combos',
    headline: 'Counter Standee Crowd Pullers',
    description:
      'Signature pairings built for Gokulam college hangouts and quick evening hunger at unmistakable value.',
    image: FOOD_IMAGES.grilledSandwich,
    imageAlt: 'Grilled Aloo Tikki Sandwich combo platter',
    jumpCategory: 'value-combos',
    items: [
      { itemId: 'combo-sandwich-fries' },
      { itemId: 'combo-pizza-drink' },
      { itemId: 'mumbai-masala-chai' },
    ],
  },
];

export interface CurtainSlide {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryItemId: string;
  priceLabel?: string;
  hasVadaPavToggle?: boolean;
  isChatsSlide?: boolean;
  extraRefs?: { itemId: string; label?: string }[];
  jumpCategory: CategoryId;
}

export const CURTAIN_SLIDES: CurtainSlide[] = [
  {
    id: 'vada-pav-duel',
    index: '01',
    eyebrow: '6 Bold Flavors',
    title: 'Classic vs. Crispy Vada Pav',
    subtitle: 'Choose soft ladi pav or extra-crunch upgrade.',
    description:
      'From Mumbai Classic to our loaded Junglee Vada Pav, switch between Classic and Crispy right here and add straight to your counter slip.',
    image: FOOD_IMAGES.vadaPav,
    imageAlt: 'Classic and Crispy Mumbai Vada Pav',
    primaryItemId: 'mumbai-vada-pav',
    hasVadaPavToggle: true,
    jumpCategory: 'vada-pav',
  },
  {
    id: 'sandwich-fries-combo',
    index: '02',
    eyebrow: 'Standee Special',
    title: 'Aloo Tikki Sandwich + Peri Peri Fries',
    subtitle: 'Spicy. Satisfying. Delicious.',
    description:
      'Crisp butter-toasted Aloo Tikki grilled sandwich paired with hot fries dusted generously in fiery peri peri seasoning.',
    image: FOOD_IMAGES.grilledSandwich,
    imageAlt: 'Aloo Tikki Sandwich and Peri Peri Fries combo',
    primaryItemId: 'combo-sandwich-fries',
    priceLabel: '₹129',
    jumpCategory: 'value-combos',
  },
  {
    id: 'pizza-drink-combo',
    index: '03',
    eyebrow: 'Value Feast',
    title: '7" Chilli Corn Pizza + Pepsi / 7Up',
    subtitle: 'Baked cheesy crust + chilled 400ml fizz.',
    description:
      'Bubbling mozzarella over golden sweet corn and green chillies, served alongside your choice of ice-cold Pepsi or 7Up.',
    image: FOOD_IMAGES.vegPizza,
    imageAlt: '7 inch Chilli Corn Pizza value feast',
    primaryItemId: 'combo-pizza-drink',
    priceLabel: '₹109',
    jumpCategory: 'value-combos',
  },
  {
    id: 'belgian-shake',
    index: '04',
    eyebrow: 'House Bestseller',
    title: "Arya's Signature Belgian Chocolate Shake",
    subtitle: 'Unapologetically thick dark cocoa indulgence.',
    description:
      'Our single most ordered chilled drink on High Tension Double Road — velvety, rich, and pocket-friendly at just ₹80.',
    image: FOOD_IMAGES.chocolateShake,
    imageAlt: "Arya's Signature Belgian Chocolate Shake",
    primaryItemId: 'belgian-chocolate-shake',
    priceLabel: '₹80',
    jumpCategory: 'juices-shakes',
  },
  {
    id: 'evening-chats',
    index: '05',
    eyebrow: 'Fresh Street Counter',
    title: 'Evening Chats (4–10 PM)',
    subtitle: 'Tangy, crisp, served live every evening.',
    description:
      'Crisp hollow Pani Puri with chilled mint pani, loaded Samosa Chat, and hearty Aloo Tikki Chat prepared to order at dusk.',
    image: FOOD_IMAGES.paniPuri,
    imageAlt: 'Fresh Pani Puri served at the evening chats counter',
    primaryItemId: 'pani-puri',
    isChatsSlide: true,
    extraRefs: [
      { itemId: 'pani-puri' },
      { itemId: 'samosa-chat' },
      { itemId: 'aloo-tikki-chat' },
    ],
    jumpCategory: 'evening-chats',
  },
];
