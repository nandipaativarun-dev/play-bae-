import { CAFE_ASSETS } from './assets';

export interface GameCategory {
  id: string;
  title: string;
  count: string;
  vibe: string;
  description: string;
  sampleTitles: string[];
  accentColor: string;
  image: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'Mains & Pasta' | 'Pizzas' | 'Sides & Shares' | 'Sweets & Sips';
  price: string;
  diet: 'Veg' | 'Non-Veg';
  description: string;
  tag: string;
  image: string;
}

export interface OccasionItem {
  id: string;
  title: string;
  kicker: string;
  caption: string;
  image: string;
  side: 'left' | 'right';
  rotation: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  context: string;
  rating: string;
  quote: string;
}

export interface LocationBranch {
  id: 'besant-nagar' | 'thoraipakkam';
  name: string;
  badge: string;
  address: string;
  hours: string;
  phone: string;
  email: string;
  highlight: string;
  mapEmbedUrl: string;
  mapsDirectionsUrl: string;
  zomatoUrl: string;
  swiggyUrl: string;
}

export const LINKS = {
  zomato: 'https://www.zomato.com/chennai/play-bae-cafe-besant-nagar/book',
  swiggyDineout: 'https://www.swiggy.com/dineout',
  whatsapp: 'https://wa.me/917825899949',
  instagram: 'https://www.instagram.com/playbae.cafe',
  phoneHref: 'tel:+917825899949',
  emailHref: 'mailto:info@playbae.cafe',
  website: 'https://www.playbae.cafe',
};

export const GAME_CATEGORIES: GameCategory[] = [
  {
    id: 'party',
    title: 'Party',
    count: '75+ Games',
    vibe: 'Fast · Loud · Chaotic Fun',
    description:
      'Rapid-fire bluffing, shouting, and group laughs that turn quiet tables into the loudest booth in Besant Nagar within two minutes.',
    sampleTitles: ['Taco Cat Goat Cheese Pizza', 'Secret Hitler', 'Codenames', 'Exploding Kittens'],
    accentColor: '#f91814',
    image: CAFE_ASSETS.realGamesAndBrownies,
  },
  {
    id: 'strategy',
    title: 'Strategy',
    count: '65+ Games',
    vibe: 'Deep · Tactical · 45–90 Min',
    description:
      'Engine builders, resource trading, and clever bluffing titles—our game hosts walk you through the first round so nobody gets lost in a rulebook.',
    sampleTitles: ['Catan', 'Citadels', 'Splendor', 'Ticket to Ride'],
    accentColor: '#f4a804',
    image: CAFE_ASSETS.realFriendsPizzaGame,
  },
  {
    id: 'classics',
    title: 'Classics',
    count: '40+ Games',
    vibe: 'Timeless · Easy Rules',
    description:
      'Wooden classics and nostalgic favourites polished and ready for effortless drop-in rounds over fries, coffee, and sea breeze.',
    sampleTitles: ['Sequence', 'Chess & Checkers', 'Jenga Giant', 'Monopoly Deal'],
    accentColor: '#1b1b1b',
    image: CAFE_ASSETS.realPastaAndCards,
  },
  {
    id: 'couples',
    title: 'Couples',
    count: '35+ Games',
    vibe: 'Two-Player · Cozy · Clever',
    description:
      'Tight two-player duels and cooperative puzzles built for first dates, slow evenings, and playful competition across tan leather booths.',
    sampleTitles: ['7 Wonders Duel', 'Patchwork', 'Jaipur', 'Azul'],
    accentColor: '#f91814',
    image: CAFE_ASSETS.realBesantSeaView,
  },
  {
    id: 'family',
    title: 'Family',
    count: '45+ Games',
    vibe: 'All Ages · Screen-Free',
    description:
      'Tactile tile-layers, storytellers, and joyful dexterity games where kids, parents, and grandparents actually play on equal footing.',
    sampleTitles: ['Dixit', 'Carcassonne', 'Sheriff of Nottingham', 'Uno Flip'],
    accentColor: '#60a905',
    image: CAFE_ASSETS.realCafeInterior,
  },
];

export const MENU_HIGHLIGHTS: MenuItem[] = [
  {
    id: 'chicken-stroganoff',
    name: 'Chicken Stroganoff with Herb Rice',
    category: 'Mains & Pasta',
    price: '₹449',
    diet: 'Non-Veg',
    description:
      'Tender seared chicken strips folded in velvety mushroom pepper cream, served beside warm buttered parsley herb rice.',
    tag: 'Signature Main',
    image: CAFE_ASSETS.dishChickenStroganoff,
  },
  {
    id: 'veg-pesto-pasta',
    name: 'Veg Pesto Green Sauce Pasta',
    category: 'Mains & Pasta',
    price: '₹329',
    diet: 'Veg',
    description:
      'Al dente penne coated in fresh house-ground basil pesto, roasted garlic, cherry tomatoes, and shaved parmesan.',
    tag: 'House Favorite',
    image: CAFE_ASSETS.dishPestoPasta,
  },
  {
    id: 'black-olive-pizza',
    name: 'Black Olive Artisan Pizza',
    category: 'Pizzas',
    price: '₹389',
    diet: 'Veg',
    description:
      'Hand-stretched crisp crust layered with tangy marinara, bubbling mozzarella, sliced black olives, and wild oregano.',
    tag: 'Stone Baked',
    image: CAFE_ASSETS.dishOlivePizza,
  },
  {
    id: 'breaded-onion-rings',
    name: 'Breaded Onion Rings with Dip',
    category: 'Sides & Shares',
    price: '₹219',
    diet: 'Veg',
    description:
      'Golden crunch-battered onion rings served hot with our creamy garlic-herb dip—built for one-handed card-table snacking.',
    tag: 'Table Crunch',
    image: CAFE_ASSETS.realOnionRingsGame,
  },
  {
    id: 'veg-bomb-nachos',
    name: "Bae's Loaded Nachos & Baked Pasta",
    category: 'Sides & Shares',
    price: '₹299',
    diet: 'Veg',
    description:
      'Crispy tortilla stacks or bubbling cheese-baked pasta trays crafted to share while plotting your next board-game move.',
    tag: 'Share Plate',
    image: CAFE_ASSETS.realPastaAndCards,
  },
  {
    id: 'brownie-sundae',
    name: 'Fudge Brownie & Game Night Dessert',
    category: 'Sweets & Sips',
    price: '₹249',
    diet: 'Veg',
    description:
      'Warm crackle-top dark chocolate walnut brownie paired with whipped cream, chocolate ganache, and artisanal shakes.',
    tag: 'Sweet Finish',
    image: CAFE_ASSETS.realGamesAndBrownies,
  },
];

export const OCCASIONS_JOURNEY: OccasionItem[] = [
  {
    id: 'art-dates',
    title: 'Ceramic Dates',
    kicker: 'DATES',
    caption: 'Pick a raw ceramic piece, choose your acrylic palette, paint together, and take your keepsake home.',
    image: CAFE_ASSETS.realCeramicPainting,
    side: 'right',
    rotation: 'rotate-6',
  },
  {
    id: 'birthdays',
    title: 'Birthday Tables',
    kicker: 'BIRTHDAYS',
    caption: 'Custom art corners, dessert platters, and 250+ party games without anyone staring at a phone.',
    image: CAFE_ASSETS.realArtWallStudio,
    side: 'left',
    rotation: '-rotate-6',
  },
  {
    id: 'friends',
    title: 'Friends & Sea Breeze',
    kicker: 'FRIENDS',
    caption: 'Elliot’s Beach views from our Besant Nagar rooftop, handcrafted pizzas, and hours of friendly rivalry.',
    image: CAFE_ASSETS.realBesantSeaView,
    side: 'right',
    rotation: 'rotate-7',
  },
  {
    id: 'family',
    title: 'Family Outings',
    kicker: 'FAMILY',
    caption: 'Patient rule-explainers match every age group with easy-to-learn games and all-day comfort food.',
    image: CAFE_ASSETS.realFriendsPizzaGame,
    side: 'left',
    rotation: '-rotate-7',
  },
  {
    id: 'corporate',
    title: 'Team Offsites',
    kicker: 'CORPORATE TEAMS',
    caption: 'Creative painting workshops and strategy tournaments designed for Chennai teams who want real bonding.',
    image: CAFE_ASSETS.realCafeInterior,
    side: 'right',
    rotation: 'rotate-5',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Local Guest · Google Review',
    context: 'Besant Nagar Branch · Board Games & Food',
    rating: '5.0 ★',
    quote:
      'The perfect place to unwind! Amazing food, an incredible collection of board games, and a fun atmosphere. We ended up spending hours here without even realizing it.',
  },
  {
    id: 'rev-2',
    author: 'Maddy A.',
    context: 'Google Review · Ceramic Painting & Outing',
    rating: '5.0 ★',
    quote:
      "Loved the ceramic painting experience! Great food, friendly staff, and a unique concept that's perfect for dates, friends, and family outings.",
  },
  {
    id: 'rev-3',
    author: 'Weekend Regular · Chennai',
    context: 'Elliot’s Beach Terrace · Group Night',
    rating: '4.6 ★ Avg',
    quote:
      'Zero awkwardness picking games—the hosts ask your group mood, set up the table, and teach the rules in five minutes while piping hot pesto pasta and onion rings arrive.',
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 'gal-1',
    title: 'Besant Nagar Sea-Facing Terrace',
    category: 'Elliot’s Beach View',
    image: CAFE_ASSETS.realBesantSeaView,
  },
  {
    id: 'gal-2',
    title: 'Hands-On Ceramic Painting',
    category: 'Art Studio',
    image: CAFE_ASSETS.realCeramicPainting,
  },
  {
    id: 'gal-3',
    title: 'Pizza & Card Nights',
    category: 'Board • Eat',
    image: CAFE_ASSETS.realFriendsPizzaGame,
  },
  {
    id: 'gal-4',
    title: 'Tan Leather Booths & Art Walls',
    category: 'Interiors',
    image: CAFE_ASSETS.realCafeInterior,
  },
  {
    id: 'gal-5',
    title: 'Crispy Onion Rings & Pawns',
    category: 'Kitchen',
    image: CAFE_ASSETS.realOnionRingsGame,
  },
  {
    id: 'gal-6',
    title: 'Art Pantry & Ceramic Shelf',
    category: 'Paint Studio',
    image: CAFE_ASSETS.realArtWallStudio,
  },
  {
    id: 'gal-7',
    title: 'Secret Hitler, Citadels & Brownies',
    category: 'Sweet Rounds',
    image: CAFE_ASSETS.realGamesAndBrownies,
  },
  {
    id: 'gal-8',
    title: 'Cheesy Bake, Coolers & Hourglass',
    category: 'All-Day Menu',
    image: CAFE_ASSETS.realPastaAndCards,
  },
];

export const LOCATIONS: LocationBranch[] = [
  {
    id: 'besant-nagar',
    name: 'Besant Nagar (Main)',
    badge: 'Sea-Facing Rooftop · Elliot’s Beach',
    address: '1st Floor, No. 13, 5th Avenue, Urur Kuppam, Besant Nagar, Chennai, Tamil Nadu 600090',
    hours: 'Monday – Sunday · 11:00 AM – 11:00 PM',
    phone: '+91 78258 99949',
    email: 'info@playbae.cafe',
    highlight: 'Ocean-breeze terrace seating overlooking Elliot’s Beach, full 250+ board game library, and DIY ceramic studio.',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Play+Bae+Cafe+Besant+Nagar+Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed',
    mapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Play+Bae+Cafe+1st+Floor+No+13+5th+Avenue+Besant+Nagar+Chennai+600090',
    zomatoUrl: LINKS.zomato,
    swiggyUrl: LINKS.swiggyDineout,
  },
  {
    id: 'thoraipakkam',
    name: 'Thoraipakkam (OMR)',
    badge: 'OMR Hangout · Ceramic & Game Studio',
    address: '48/49, Sai Nagar 1st Main Road, Sri Sai Nagar, Thoraipakkam, Chennai, Tamil Nadu 600097',
    hours: 'Monday – Sunday · 11:00 AM – 11:00 PM',
    phone: '+91 78258 99949',
    email: 'info@playbae.cafe',
    highlight: 'Spacious warm-wood dining booths, corporate team game tables, art tiles, and full all-day kitchen.',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Play+Bae+Cafe+Thoraipakkam+Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed',
    mapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Play+Bae+Cafe+48+49+Sai+Nagar+1st+Main+Road+Thoraipakkam+Chennai+600097',
    zomatoUrl: LINKS.zomato,
    swiggyUrl: LINKS.swiggyDineout,
  },
];
