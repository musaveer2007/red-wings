/**
 * Official RED WINGS Food Truck Digital Menu
 * ---------------------------------------------------------------------------
 * Follows the exact 8 categories, product names, and INR prices from the
 * official RED WINGS menu cards.
 *
 * NOTE ON DESCRIPTIONS:
 * Descriptions reflect verified menu card attributes (cooking style, cuts,
 * piece counts, glazes/seasonings, and serving formats). Unverified details
 * (exact house spice ratios, allergen profiles, or proprietary cuts such as
 * SPL Tree Chicken) are flagged in `verifyNote` for counter verification.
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
    tagline: 'Crispy golden fries, freshly fried and seasoned to order.',
    heroImageKey: 'saltedFries',
    items: [
      {
        id: 'ff-salted',
        name: 'Salted Fries',
        price: 70,
        description:
          'Freshly deep-fried golden potato fries cooked until crisp on the outside and fluffy inside, finished simply with classic salt. A light, crunchy street-food staple built for snacking solo or pairing alongside burgers and fried chicken.',
        verifyNote: 'Dipping sauce pairing and allergen details: verify at the counter.',
        imageKey: 'saltedFries',
      },
      {
        id: 'ff-peri-peri',
        name: 'Peri Peri Fries',
        price: 90,
        description:
          'Hot, golden-fried potato fries generously tossed in bold peri peri seasoning for a lively punch of chili heat and tangy spice in every bite. Crisp-edged and aromatic, made for customers who want extra kick over plain salted fries.',
        verifyNote: 'Exact peri peri spice blend and dip availability: verify at the counter.',
        imageKey: 'periPeriFries',
      },
      {
        id: 'ff-cheese-blast',
        name: 'Cheese Blast Fries',
        price: 110,
        description:
          'Crisp golden French fries drenched in a rich, creamy cheese sauce that coats every crunchy strand with warm savory indulgence. Smooth, comforting, and generously portioned as a cheesy upgrade to classic street-style fries.',
        verifyNote: 'Cheese sauce ingredients and allergen profile: verify at the counter.',
        imageKey: 'cheeseBlastFries',
      },
    ],
  },
  {
    id: 'crispy-fried-chicken',
    number: '02',
    name: 'Crispy Fried Chicken',
    tagline: 'Crispy, juicy, tasty — golden crust fried fresh every batch.',
    heroImageKey: 'chickenStripsReg',
    items: [
      {
        id: 'cfc-strips-reg',
        name: 'Chicken Strips Regular (4 pcs)',
        price: 130,
        description:
          'Four boneless chicken strips coated in a crisp, golden-fried crust that stays crunchy while keeping the tender chicken juicy inside. Easy to hold and ideal for a satisfying solo snack or quick street-side bite.',
        verifyNote: 'Included dip and exact marinade/allergen details: verify at the counter.',
        imageKey: 'chickenStripsReg',
      },
      {
        id: 'cfc-strips-med',
        name: 'Chicken Strips Medium (9 pcs)',
        price: 240,
        description:
          'Nine generously sized crispy fried chicken strips cooked to a deep golden crunch with succulent, juicy meat inside. Crafted as a hearty medium portion suited for sharing with friends or fueling bigger fried-chicken cravings.',
        verifyNote: 'Included dips and exact marinade/allergen details: verify at the counter.',
        imageKey: 'chickenStripsMed',
      },
      {
        id: 'cfc-popcorn-reg',
        name: 'Chicken Popcorn Regular (8 pcs)',
        price: 90,
        description:
          'Eight bite-sized pieces of tender chicken wrapped in a shatteringly crisp, golden fried coating. Seasoned for savory crunch in every mouthful, making it a light, pocket-friendly starter or effortless add-on beside fries and burgers.',
        verifyNote: 'Dip pairing and allergen information: verify at the counter.',
        imageKey: 'chickenPopcornReg',
      },
      {
        id: 'cfc-popcorn-med',
        name: 'Chicken Popcorn Medium (17 pcs)',
        price: 170,
        description:
          'Seventeen golden, crunchy bite-sized chicken popcorn pieces fried fresh for maximum crispiness and juicy tenderness. A balanced medium serving that delivers steady crunch from the first piece to the last without needing cutlery.',
        verifyNote: 'Dip pairing and allergen information: verify at the counter.',
        imageKey: 'chickenPopcornMed',
      },
      {
        id: 'cfc-popcorn-large',
        name: 'Chicken Popcorn Large (27 pcs)',
        price: 240,
        description:
          'Twenty-seven crispy, golden chicken popcorn bites packed into our largest snacking portion. Each tender piece carries a flaky, crunchy outer crust, making this value-packed shareable bucket ideal for groups or serious fried-chicken fans.',
        verifyNote: 'Dip pairing and allergen information: verify at the counter.',
        imageKey: 'chickenPopcornLarge',
      },
      {
        id: 'cfc-crunchy-2',
        name: 'Crunchy Chicken (2 pcs)',
        price: 160,
        description:
          'Two hearty pieces of classic RED WINGS fried chicken featuring a textured, extra-crispy golden crust over juicy, freshly fried meat. Designed for traditional fried-chicken lovers looking for bold crunch and satisfying bite.',
        verifyNote: 'Exact bone-in cut selection and marinade/allergen details: verify at the counter.',
        imageKey: 'crunchyChicken2',
      },
      {
        id: 'cfc-spl-tree-1',
        name: 'SPL Tree Chicken (1 pc)',
        price: 110,
        description:
          'One piece of our signature SPL Tree Chicken, deep-fried to achieve a crisp golden exterior and tender, juicy interior. A distinctive house-special fried chicken option ideal for sampling alongside fries or loaded bags.',
        verifyNote: 'Exact cut, preparation style, and house spice details for SPL Tree Chicken: verify at the counter.',
        imageKey: 'splTreeChicken1',
      },
      {
        id: 'cfc-spl-tree-2',
        name: 'SPL Tree Chicken (2 pcs)',
        price: 200,
        description:
          'Two pieces of RED WINGS signature SPL Tree Chicken, freshly fried until golden and crunchy outside while staying moist and flavorful inside. Double the portion for fans who want our special fried chicken as a full meal.',
        verifyNote: 'Exact cut, preparation style, and house spice details for SPL Tree Chicken: verify at the counter.',
        imageKey: 'splTreeChicken2',
      },
    ],
  },
  {
    id: 'burgers',
    number: '03',
    name: 'Burgers',
    tagline: 'Bigger, better, tastier — soft buns stacked with crunchy chicken.',
    heroImageKey: 'friedChickenBurger',
    items: [
      {
        id: 'bg-classic',
        name: 'Classic Chicken Burger',
        price: 130,
        description:
          'A comforting everyday burger pairing a seasoned chicken patty with soft burger buns for a balanced, savory bite. Clean, approachable, and satisfying—crafted for guests who prefer mild classic flavours without heavy heat.',
        verifyNote: 'Exact bun type, fresh toppings, sauce recipe, and allergens: verify at the counter.',
        imageKey: 'classicChickenBurger',
      },
      {
        id: 'bg-cheese',
        name: 'Cheese Chicken Burger',
        price: 140,
        description:
          'Builds on our classic chicken burger with a rich layer of melted cheese draped over the warm chicken patty. Creamy, savory, and satisfying inside soft burger buns for an easy cheese-forward comfort option.',
        verifyNote: 'Cheese variety, fresh toppings, sauce recipe, and allergens: verify at the counter.',
        imageKey: 'cheeseChickenBurger',
      },
      {
        id: 'bg-fried',
        name: 'Fried Chicken Burger',
        price: 150,
        description:
          'Features a crisp, golden-fried chicken fillet layered inside soft burger buns for bold crunch in every bite. Juicy inside and flaky outside, offering true fried-chicken texture compared to standard patty burgers.',
        verifyNote: 'Exact toppings, house dressing, and allergen details: verify at the counter.',
        imageKey: 'friedChickenBurger',
      },
      {
        id: 'bg-cheese-fried',
        name: 'Cheese Fried Chicken Burger',
        price: 170,
        description:
          'Combines our crunchy golden-fried chicken fillet with creamy melted cheese inside toasted burger buns. Every bite balances crisp breaded texture, juicy chicken, and smooth cheesy richness for a fuller, indulgent burger.',
        verifyNote: 'Cheese type, salad toppings, sauce recipe, and allergens: verify at the counter.',
        imageKey: 'cheeseFriedChickenBurger',
      },
      {
        id: 'bg-korean',
        name: 'Korean Fried Chicken Burger',
        price: 180,
        badge: 'NEW',
        description:
          'A NEW RED WINGS creation pairing crisp fried chicken with our signature sweet, spicy, and juicy Korean-style glaze inside soft burger buns. Sticky, bold, and rich in flavour for fans of Korean fried chicken.',
        verifyNote: 'Exact slaw/sauce toppings and allergen profile: verify at the counter.',
        imageKey: 'koreanFriedChickenBurger',
      },
      {
        id: 'bg-nashville',
        name: 'Nashville Spicy Fried Chicken Burger',
        price: 190,
        badge: 'NEW',
        description:
          'Our NEW fiery burger built around crispy fried chicken coated in bold Nashville hot-and-spicy seasoning. Delivers intense chili warmth, deep crunch, and big street-food attitude for true spice enthusiasts.',
        verifyNote: 'Exact heat level, pickle/sauce additions, and allergens: verify at the counter.',
        imageKey: 'nashvilleSpicyBurger',
      },
      {
        id: 'bg-double-patty',
        name: 'Double Patty Chicken Burger',
        price: 180,
        description:
          'Stacked high with two savory chicken patties for double the bite and protein-packed satisfaction inside soft burger buns. Built for big appetites wanting extra meaty texture and hearty street-food value.',
        verifyNote: 'Cheese inclusion, sauce recipe, toppings, and allergens: verify at the counter.',
        imageKey: 'doublePattyChickenBurger',
      },
    ],
  },
  {
    id: 'hot-spicy-loaded-fries',
    number: '04',
    name: 'Hot & Spicy Loaded Fries',
    tagline: 'Crispy fries piled high with saucy fried chicken and bold heat.',
    heroImageKey: 'koreanChickenLoadedFries',
    items: [
      {
        id: 'lf-chicken',
        name: 'Chicken Loaded Fries',
        price: 160,
        description:
          'A generous tray of crisp golden French fries topped with pieces of crunchy fried chicken and hot-and-spicy street-style drizzles. Combines salty potato crunch with savory chicken bites in one fork-friendly meal.',
        verifyNote: 'Exact sauce blend and garnish toppings: verify at the counter.',
        imageKey: 'chickenLoadedFries',
      },
      {
        id: 'lf-cheese-chicken',
        name: 'Cheese Chicken Loaded Fries',
        price: 180,
        description:
          'Hot, crispy fries piled with crunchy fried chicken and finished with a rich layer of melted cheese and spicy accents. Creamy, gooey, and loaded with texture—perfect when regular fries are not enough.',
        verifyNote: 'Cheese sauce blend and spice toppings: verify at the counter.',
        imageKey: 'cheeseChickenLoadedFries',
      },
      {
        id: 'lf-nashville-chicken',
        name: 'Nashville Chicken Loaded Fries',
        price: 190,
        description:
          'Crispy golden fries crowned with fiery Nashville hot-and-spicy fried chicken for an unmistakable hit of smoky chili heat. Every forkful pairs crunchy seasoned chicken with hot fries and bold spice.',
        verifyNote: 'Exact sauce drizzles and spice heat details: verify at the counter.',
        imageKey: 'nashvilleChickenLoadedFries',
      },
      {
        id: 'lf-korean-chicken',
        name: 'Korean Chicken Loaded Fries',
        price: 210,
        badge: 'SPECIAL',
        recommended: true,
        description:
          'Our must-try special recommendation: crisp golden fries generously loaded with sweet, spicy, and juicy Korean-glazed fried chicken. Sticky glaze meets crunchy fries and tender chicken for our richest loaded tray.',
        verifyNote: 'Exact cheese/garnish additions and allergen details: verify at the counter.',
        imageKey: 'koreanChickenLoadedFries',
      },
    ],
  },
  {
    id: 'fried-momos',
    number: '05',
    name: 'Fried Momos',
    tagline: 'Small bites, big happiness — golden fried momos cooked crisp.',
    heroImageKey: 'chickenMomos',
    items: [
      {
        id: 'fm-chicken',
        name: 'Chicken Momos (5 pcs)',
        price: 110,
        description:
          'Five crisp, deep-fried chicken momos featuring a golden, bubbly crunchy wrapper around a savory spiced chicken filling. Served hot off the fryer for a satisfying street-style crunch in every bite.',
        verifyNote: 'Accompanying dip/chutney, exact filling herbs, and allergens: verify at the counter.',
        imageKey: 'chickenMomos',
      },
      {
        id: 'fm-chicken-cheese',
        name: 'Chicken Cheese Momos (5 pcs)',
        price: 120,
        description:
          'Five golden deep-fried momos combining a crunchy crisp shell with a savory chicken and rich melted cheese filling inside. Creamy, hot, and indulgent—made for momo lovers craving an extra cheesy centre.',
        verifyNote: 'Cheese blend, accompanying chutney/dip, and allergens: verify at the counter.',
        imageKey: 'chickenCheeseMomos',
      },
    ],
  },
  {
    id: 'korean-juicy-fried-chicken',
    number: '06',
    name: 'Korean Juicy Fried Chicken',
    tagline: 'Sweet, spicy, juicy — glazed to perfection.',
    heroImageKey: 'koreanPopcornReg',
    items: [
      {
        id: 'kj-popcorn-reg',
        name: 'Korean Juicy Popcorn Regular (8 pcs)',
        price: 110,
        description:
          'Eight crispy bite-sized chicken popcorn pieces coated in RED WINGS sweet, spicy, and glossy Korean glaze. Balances sticky sweetness, gentle chili warmth, and juicy crunch inside every tender bite.',
        verifyNote: 'Exact Korean glaze ingredients, sesame/scallion garnish, and allergens: verify at the counter.',
        imageKey: 'koreanPopcornReg',
      },
      {
        id: 'kj-popcorn-med',
        name: 'Korean Juicy Popcorn Medium (17 pcs)',
        price: 200,
        description:
          'Seventeen juicy fried chicken popcorn pieces generously glazed in our signature sweet-and-spicy Korean sauce. Sticky, flavorful, and crisp underneath the glaze—a crowd-favourite medium box ideal for sharing.',
        verifyNote: 'Exact glaze ingredients, garnishes, and allergens: verify at the counter.',
        imageKey: 'koreanPopcornMed',
      },
      {
        id: 'kj-strips',
        name: 'Korean Juicy Strips (4 pcs)',
        price: 150,
        description:
          'Four whole boneless chicken strips fried crisp and drenched in glossy, sweet-spicy Korean glaze. Offers meaty, juicy strips packed with sticky flavour and rich street-food aroma.',
        verifyNote: 'Dip pairing, garnish, and allergen details: verify at the counter.',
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
        description:
          'Eight crunchy chicken popcorn bites seasoned heavily with fiery Nashville hot-and-spicy blend. Delivers crisp texture followed by bold, lingering chili heat for snackers who love intense spice.',
        verifyNote: 'Exact chili blend, dipping sauce, and allergen details: verify at the counter.',
        imageKey: 'nashvillePopcornReg',
      },
      {
        id: 'nh-popcorn-med',
        name: 'Nashville Spicy Popcorn Medium (17 pcs)',
        price: 220,
        description:
          'Seventeen crispy fried chicken popcorn pieces tossed in our hotter, spicier Nashville seasoning for bigger taste. Juicy chicken beneath a fiery, crunchy crust built for sharing among spice fans.',
        verifyNote: 'Exact chili blend, dipping sauce, and allergen details: verify at the counter.',
        imageKey: 'nashvillePopcornMed',
      },
      {
        id: 'nh-strips',
        name: 'Nashville Spicy Strips (4 pcs)',
        price: 170,
        description:
          'Four substantial boneless chicken strips fried golden and coated in bold Nashville hot-and-spicy seasoning. Packs deep crunch, juicy chicken breast tenderness, and serious fiery heat.',
        verifyNote: 'Dip pairing and allergen profile: verify at the counter.',
        imageKey: 'nashvilleStrips',
      },
    ],
  },
  {
    id: 'lays-chicken-loaded-bags',
    number: '08',
    name: 'Lays Chicken Loaded Bags',
    tagline: 'Crispy chicken loaded crunch served street-style inside Lay’s bags.',
    heroImageKey: 'laysLoadedReg',
    items: [
      {
        id: 'll-reg',
        name: 'Lays Loaded Chicken Regular',
        price: 80,
        description:
          'A street-style classic serving crunchy Lay’s potato chips loaded directly in the bag with crispy fried chicken bites and savory toppings. Quick, playful, and packed with double crunch in every handful.',
        verifyNote: 'Exact Lay’s flavour base, sauce drizzle, and allergen details: verify at the counter.',
        imageKey: 'laysLoadedReg',
      },
      {
        id: 'll-spl',
        name: 'Lays Loaded Chicken Special',
        price: 100,
        description:
          'Steps up the regular loaded Lay’s bag with extra special toppings alongside crispy fried chicken and crunchy potato chips. Richer, saucier, and crafted for maximum street-food flavour on the go.',
        verifyNote: 'Exact special toppings, cheese/sauces, and allergens: verify at the counter.',
        imageKey: 'laysLoadedSpl',
      },
      {
        id: 'll-korean',
        name: 'Korean Juicy Lays Loaded Special',
        price: 120,
        badge: 'SPECIAL',
        description:
          'Combines crisp Lay’s potato chips with our sweet, spicy, and juicy Korean-glazed fried chicken inside a special loaded bag. Sweet-heat glaze coats the crunchy chicken and chips for bold contrast.',
        verifyNote: 'Exact sauce drizzles and allergen profile: verify at the counter.',
        imageKey: 'koreanLaysLoadedSpl',
      },
      {
        id: 'll-nashville',
        name: 'Nashville Spicy Lays Loaded Special',
        price: 130,
        badge: 'SPECIAL',
        description:
          'Our hottest loaded bag—crispy Lay’s potato chips piled with fiery Nashville hot-and-spicy fried chicken and special street-style finish. Delivers serious crunch and bold chili punch in every bite.',
        verifyNote: 'Exact sauce drizzles and allergen profile: verify at the counter.',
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
