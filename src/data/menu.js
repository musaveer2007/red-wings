/**
 * Official RED WINGS Food Truck Digital Menu
 * ---------------------------------------------------------------------------
 * Follows the exact 8 categories, product names, and INR prices from the
 * official RED WINGS menu cards.
 */
import { IMAGES } from './images'

export const CROWD_FAVOURITES = [
  {
    id: 'fav-korean-juicy',
    name: 'Korean Juicy Fried Chicken',
    categoryId: 'korean-juicy-fried-chicken',
    priceText: 'From ₹110',
    details: 'Popcorn (8 pcs) ₹110 • Strips (4 pcs) ₹150 • Popcorn (17 pcs) ₹200',
    description: 'Sweet, spicy, and irresistibly juicy Korean-glazed fried chicken.',
    imageKey: 'galleryKorean',
    badge: 'Sweet • Spicy • Juicy',
  },
  {
    id: 'fav-nashville',
    name: 'Nashville Hot & Spicy Chicken',
    categoryId: 'nashville-hot-spicy-fried-chicken',
    priceText: 'From ₹120',
    details: 'Popcorn (8 pcs) ₹120 • Strips (4 pcs) ₹170 • Popcorn (17 pcs) ₹220',
    description: 'Hotter, spicier, bigger taste coated in fiery Nashville chili spice.',
    imageKey: 'galleryNashville',
    badge: 'Fiery Crunch',
  },
  {
    id: 'fav-lays',
    name: "Loaded Lay's Chicken Bags",
    categoryId: 'lays-chicken-loaded-bags',
    priceText: 'From ₹80',
    details: 'Regular ₹80 • Special ₹100 • Korean ₹120 • Nashville ₹130',
    description: 'Crispy chicken loaded crunch straight inside classic Lay’s snack bags.',
    imageKey: 'galleryLaysBags',
    badge: 'Street Classic',
  },
  {
    id: 'fav-korean-fries',
    name: 'Korean Chicken Loaded Fries',
    categoryId: 'hot-spicy-loaded-fries',
    priceText: '₹210',
    details: 'Korean Chicken Loaded Fries — ₹210',
    description: 'Golden fries loaded with saucy Korean chicken, cheese, and bold drizzle.',
    imageKey: 'koreanChickenLoadedFries',
    badge: 'Must Try • Special',
  },
]

export const MENU_CATEGORIES = [
  {
    id: 'french-fries',
    number: '01',
    name: 'French Fries',
    tagline: 'Crispy golden fries, freshly salted and tossed to order.',
    heroImageKey: 'cheeseBlastFries',
    items: [
      {
        id: 'ff-salted',
        name: 'Salted Fries',
        price: 70,
        description: 'Classic crisp golden fries dusted with flaky salt.',
        imageKey: 'saltedFries',
      },
      {
        id: 'ff-peri-peri',
        name: 'Peri Peri Fries',
        price: 90,
        description: 'Golden fries tossed in zesty, fiery peri peri seasoning.',
        imageKey: 'periPeriFries',
      },
      {
        id: 'ff-cheese-blast',
        name: 'Cheese Blast Fries',
        price: 110,
        description: 'Hot crispy fries smothered in rich melted cheese sauce.',
        imageKey: 'cheeseBlastFries',
      },
    ],
  },
  {
    id: 'crispy-fried-chicken',
    number: '02',
    name: 'Crispy Fried Chicken',
    tagline: 'Crispy, juicy, tasty — golden crust fried fresh every batch.',
    heroImageKey: 'crunchyChicken2',
    items: [
      {
        id: 'cfc-strips-reg',
        name: 'Chicken Strips Regular (4 pcs)',
        price: 130,
        description: 'Four tender, crunchy hand-breaded chicken strips.',
        imageKey: 'chickenStripsReg',
      },
      {
        id: 'cfc-strips-med',
        name: 'Chicken Strips Medium (9 pcs)',
        price: 240,
        description: 'Nine golden crispy chicken strips built for sharing.',
        imageKey: 'chickenStripsMed',
      },
      {
        id: 'cfc-popcorn-reg',
        name: 'Chicken Popcorn Regular (8 pcs)',
        price: 90,
        description: 'Eight bite-sized pieces of seasoned crispy popcorn chicken.',
        imageKey: 'chickenPopcornReg',
      },
      {
        id: 'cfc-popcorn-med',
        name: 'Chicken Popcorn Medium (17 pcs)',
        price: 170,
        description: 'Seventeen crunchy chicken popcorn bites.',
        imageKey: 'chickenPopcornMed',
      },
      {
        id: 'cfc-popcorn-large',
        name: 'Chicken Popcorn Large (27 pcs)',
        price: 240,
        description: 'Twenty-seven pieces of crispy popcorn chicken in a large serving.',
        imageKey: 'chickenPopcornLarge',
      },
      {
        id: 'cfc-crunchy-2',
        name: 'Crunchy Chicken (2 pcs)',
        price: 160,
        description: 'Two signature bone-in golden crunchy fried chicken pieces.',
        imageKey: 'crunchyChicken2',
      },
      {
        id: 'cfc-spl-tree-1',
        name: 'SPL Tree Chicken (1 pc)',
        price: 110,
        description: 'Single piece of RED WINGS special crispy tree chicken.',
        imageKey: 'splTreeChicken1',
      },
      {
        id: 'cfc-spl-tree-2',
        name: 'SPL Tree Chicken (2 pcs)',
        price: 200,
        description: 'Two pieces of RED WINGS special crispy tree chicken.',
        imageKey: 'splTreeChicken2',
      },
    ],
  },
  {
    id: 'burgers',
    number: '03',
    name: 'Burgers',
    tagline: 'Bigger, better, tastier — toasted buns stacked with crunchy chicken.',
    heroImageKey: 'cheeseFriedChickenBurger',
    items: [
      {
        id: 'bg-classic',
        name: 'Classic Chicken Burger',
        price: 130,
        description: 'Savory chicken patty, crisp lettuce, and creamy burger sauce.',
        imageKey: 'classicChickenBurger',
      },
      {
        id: 'bg-cheese',
        name: 'Cheese Chicken Burger',
        price: 140,
        description: 'Classic chicken burger topped with a melted cheese slice.',
        imageKey: 'cheeseChickenBurger',
      },
      {
        id: 'bg-fried',
        name: 'Fried Chicken Burger',
        price: 150,
        description: 'Crunchy fried chicken fillet with lettuce and house dressing.',
        imageKey: 'friedChickenBurger',
      },
      {
        id: 'bg-cheese-fried',
        name: 'Cheese Fried Chicken Burger',
        price: 170,
        description: 'Crispy fried chicken fillet layered with cheddar cheese.',
        imageKey: 'cheeseFriedChickenBurger',
      },
      {
        id: 'bg-korean',
        name: 'Korean Fried Chicken Burger',
        price: 180,
        badge: 'NEW',
        description: 'Crispy fried chicken glazed in sweet-spicy Korean sauce.',
        imageKey: 'koreanFriedChickenBurger',
      },
      {
        id: 'bg-nashville',
        name: 'Nashville Spicy Fried Chicken Burger',
        price: 190,
        badge: 'NEW',
        description: 'Fiery Nashville-spiced crispy chicken fillet with bold heat.',
        imageKey: 'nashvilleSpicyBurger',
      },
      {
        id: 'bg-double-patty',
        name: 'Double Patty Chicken Burger',
        price: 180,
        description: 'Double stacked chicken patties with cheese and creamy sauce.',
        imageKey: 'doublePattyChickenBurger',
      },
    ],
  },
  {
    id: 'hot-spicy-loaded-fries',
    number: '04',
    name: 'Hot & Spicy Loaded Fries',
    tagline: 'Crispy fries piled high with saucy fried chicken and melted cheese.',
    heroImageKey: 'koreanChickenLoadedFries',
    items: [
      {
        id: 'lf-chicken',
        name: 'Chicken Loaded Fries',
        price: 160,
        description: 'Hot fries topped with diced crispy chicken and signature sauces.',
        imageKey: 'chickenLoadedFries',
      },
      {
        id: 'lf-cheese-chicken',
        name: 'Cheese Chicken Loaded Fries',
        price: 180,
        description: 'Loaded chicken fries drenched in warm molten cheese sauce.',
        imageKey: 'cheeseChickenLoadedFries',
      },
      {
        id: 'lf-nashville-chicken',
        name: 'Nashville Chicken Loaded Fries',
        price: 190,
        description: 'Crispy fries crowned with fiery Nashville-spiced chicken.',
        imageKey: 'nashvilleChickenLoadedFries',
      },
      {
        id: 'lf-korean-chicken',
        name: 'Korean Chicken Loaded Fries',
        price: 210,
        badge: 'SPECIAL',
        recommended: true,
        description: 'House recommendation — sweet-spicy Korean glazed chicken over loaded fries.',
        imageKey: 'koreanChickenLoadedFries',
      },
    ],
  },
  {
    id: 'fried-momos',
    number: '05',
    name: 'Fried Momos',
    tagline: 'Small bites, big happiness — crunchy golden momos with spicy dip.',
    heroImageKey: 'chickenMomos',
    items: [
      {
        id: 'fm-chicken',
        name: 'Chicken Momos (5 pcs)',
        price: 110,
        description: 'Five crisp deep-fried chicken momos served with fiery chutney.',
        imageKey: 'chickenMomos',
      },
      {
        id: 'fm-chicken-cheese',
        name: 'Chicken Cheese Momos (5 pcs)',
        price: 120,
        description: 'Five crunchy fried chicken momos stuffed with rich melted cheese.',
        imageKey: 'chickenCheeseMomos',
      },
    ],
  },
  {
    id: 'korean-juicy-fried-chicken',
    number: '06',
    name: 'Korean Juicy Fried Chicken',
    tagline: 'Sweet, spicy, juicy — glazed to perfection.',
    heroImageKey: 'koreanPopcornMed',
    items: [
      {
        id: 'kj-popcorn-reg',
        name: 'Korean Juicy Popcorn Regular (8 pcs)',
        price: 110,
        description: 'Eight crispy popcorn pieces tossed in sweet-spicy Korean glaze.',
        imageKey: 'koreanPopcornReg',
      },
      {
        id: 'kj-popcorn-med',
        name: 'Korean Juicy Popcorn Medium (17 pcs)',
        price: 200,
        description: 'Seventeen juicy glazed Korean chicken popcorn bites.',
        imageKey: 'koreanPopcornMed',
      },
      {
        id: 'kj-strips',
        name: 'Korean Juicy Strips (4 pcs)',
        price: 150,
        description: 'Four crispy chicken strips coated in sticky Korean glaze.',
        imageKey: 'koreanStrips',
      },
    ],
  },
  {
    id: 'nashville-hot-spicy-fried-chicken',
    number: '07',
    name: 'Nashville Hot & Spicy Fried Chicken',
    tagline: 'Hotter, spicier, bigger taste for true heat lovers.',
    heroImageKey: 'nashvilleStrips',
    items: [
      {
        id: 'nh-popcorn-reg',
        name: 'Nashville Spicy Popcorn Regular (8 pcs)',
        price: 120,
        description: 'Eight crunchy popcorn bites tossed in fiery Nashville hot seasoning.',
        imageKey: 'nashvillePopcornReg',
      },
      {
        id: 'nh-popcorn-med',
        name: 'Nashville Spicy Popcorn Medium (17 pcs)',
        price: 220,
        description: 'Seventeen fiery Nashville hot chicken popcorn pieces.',
        imageKey: 'nashvillePopcornMed',
      },
      {
        id: 'nh-strips',
        name: 'Nashville Spicy Strips (4 pcs)',
        price: 170,
        description: 'Four bold, fiery Nashville-spiced crispy chicken strips.',
        imageKey: 'nashvilleStrips',
      },
    ],
  },
  {
    id: 'lays-chicken-loaded-bags',
    number: '08',
    name: 'Lays Chicken Loaded Bags',
    tagline: 'Crispy chicken loaded crunch served street-style inside Lay’s bags.',
    heroImageKey: 'laysLoadedSpl',
    items: [
      {
        id: 'll-reg',
        name: 'Lays Loaded Chicken Regular',
        price: 80,
        description: 'Classic Lay’s bag loaded with crispy chicken, cheese, and sauces.',
        imageKey: 'laysLoadedReg',
      },
      {
        id: 'll-spl',
        name: 'Lays Loaded Chicken Special',
        price: 100,
        description: 'Extra-loaded chicken, cheese, and house spice drizzle inside Lay’s.',
        imageKey: 'laysLoadedSpl',
      },
      {
        id: 'll-korean',
        name: 'Korean Juicy Lays Loaded Special',
        price: 120,
        badge: 'SPECIAL',
        description: 'Loaded Lay’s bag topped with sweet-spicy Korean juicy chicken.',
        imageKey: 'koreanLaysLoadedSpl',
      },
      {
        id: 'll-nashville',
        name: 'Nashville Spicy Lays Loaded Special',
        price: 130,
        badge: 'SPECIAL',
        description: 'Loaded Lay’s bag crowned with fiery Nashville spicy chicken.',
        imageKey: 'nashvilleLaysLoadedSpl',
      },
    ],
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'gal-fried-chicken',
    title: 'Crispy Fried Chicken',
    subtitle: 'Hand-breaded crunch & SPL Tree Chicken',
    imageKey: 'galleryFriedChicken',
  },
  {
    id: 'gal-loaded-fries',
    title: 'Loaded Fries',
    subtitle: 'Molten cheese & spicy chicken toppings',
    imageKey: 'galleryLoadedFries',
  },
  {
    id: 'gal-burgers',
    title: 'Chicken Burgers',
    subtitle: 'Classic, Korean & Nashville editions',
    imageKey: 'galleryBurgers',
  },
  {
    id: 'gal-korean',
    title: 'Korean Juicy Chicken',
    subtitle: 'Sweet, spicy & glossy gochujang glaze',
    imageKey: 'galleryKorean',
  },
  {
    id: 'gal-nashville',
    title: 'Nashville Hot Chicken',
    subtitle: 'Hotter, spicier, bigger taste',
    imageKey: 'galleryNashville',
  },
  {
    id: 'gal-momos',
    title: 'Fried Momos',
    subtitle: 'Crispy golden momos with fiery chutney',
    imageKey: 'galleryMomos',
  },
  {
    id: 'gal-lays',
    title: "Loaded Lay's Bags",
    subtitle: 'Street-style crispy chicken loaded crunch',
    imageKey: 'galleryLaysBags',
  },
]

export function getCrowdFavourites() {
  return CROWD_FAVOURITES.map((item) => ({ ...item, image: IMAGES[item.imageKey] }))
}

export function getGalleryItems() {
  return GALLERY_ITEMS.map((item) => ({ ...item, image: IMAGES[item.imageKey] }))
}
