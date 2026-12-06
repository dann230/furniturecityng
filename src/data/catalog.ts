export type RoomCategory = 'All furniture' | 'Living room' | 'Dining' | 'Bedroom' | 'Workspace';

export type FinishOption = 'Natural' | 'Walnut' | 'Olive';

export interface ProductGallerySlide {
  label: 'Studio' | 'In Room' | 'Detail';
  image: string;
  caption: string;
  objectPosition?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<RoomCategory, 'All furniture'>;
  price: number;
  material: string;
  dimensions: string;
  tag?: string;
  image?: string;
  plateType?: 'console' | 'sidetable' | 'diningset' | 'desk';
  description: string;
  gallery?: ProductGallerySlide[];
}

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  image: string;
  intro: string;
  sections: {
    title: string;
    text: string;
  }[];
}

export const BRAND = {
  name: 'Furniture City',
  tagline: 'Comfort for every residence.',
  phoneDisplay: '+234 916 936 9672',
  whatsappDigits: '2349169369672',
  email: 'furniturecitynigeria@gmail.com',
  instagramHandle: '@furniturecity.ng',
  instagramUrl: 'https://instagram.com/furniturecity.ng',
  addressLine1: 'Empire Gold Tower, Plot 50 sector Centre A/B15,',
  addressLine2: 'Wole Soyinka way, Katampe, Abuja.',
  hours: 'Mon–Sat · 8:30 AM–6:00 PM',
  logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/e7f1868a-1fe8-474e-87d7-503b6b57bc46_49e70825.jpg`,
};

export const IMAGES = {
  heroShowroom: `${import.meta.env.BASE_URL}src/assets/images/hero_showroom_1796567894195.jpg`,
  craftWorkshop: `${import.meta.env.BASE_URL}src/assets/images/craft_workshop_1796567895125.jpg`,
  amaraSofa: `${import.meta.env.BASE_URL}src/assets/images/amara_sofa_1796567895459.jpg`,
  niaLounge: `${import.meta.env.BASE_URL}src/assets/images/nia_lounge_1796567895791.jpg`,
  koraDining: `${import.meta.env.BASE_URL}src/assets/images/kora_dining_1796567896622.jpg`,
  zuriBed: `${import.meta.env.BASE_URL}src/assets/images/zuri_bed_1796567896749.jpg`,
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const PRODUCTS: Product[] = [
  {
    id: 'amara',
    name: 'Amara 3-Seater Sofa',
    category: 'Living room',
    price: 485000,
    material: 'Solid walnut · Textured bouclé',
    dimensions: '220 × 90 × 78 cm',
    tag: 'Bestseller',
    image: IMAGES.amaraSofa,
    description:
      'Deep feather-wrapped seating framed by a sculpted solid walnut plinth. Built for unhurried evenings and everyday elegance.',
    gallery: [
      {
        label: 'Studio',
        image: IMAGES.amaraSofa,
        caption: 'Front-three-quarter studio profile in Ivory Bouclé & Smoked Walnut.',
      },
      {
        label: 'In Room',
        image: IMAGES.heroShowroom,
        caption: 'Styled in our Katampe showroom alongside travertine & brass accents.',
        objectPosition: '58% 60%',
      },
      {
        label: 'Detail',
        image: IMAGES.craftWorkshop,
        caption: 'Hand-oiled hardwood joinery finished in our Nigerian workshop.',
      },
    ],
  },
  {
    id: 'nia',
    name: 'Nia Lounge Chair',
    category: 'Living room',
    price: 185000,
    material: 'Teak wood · Linen blend',
    dimensions: '78 × 82 × 80 cm',
    tag: 'A quiet favourite',
    image: IMAGES.niaLounge,
    description:
      'Gentle rake, rounded teak armrests, and breathable tailored linen cushions designed for sunlit reading corners.',
    gallery: [
      {
        label: 'Studio',
        image: IMAGES.niaLounge,
        caption: 'Sculpted solid teak frame with piped oatmeal linen cushioning.',
      },
      {
        label: 'In Room',
        image: IMAGES.heroShowroom,
        caption: 'Paired effortlessly beside low-slung living room seating.',
        objectPosition: '15% 75%',
      },
      {
        label: 'Detail',
        image: IMAGES.craftWorkshop,
        caption: 'Hand-sanded timber transitions and dowel joinery.',
      },
    ],
  },
  {
    id: 'kora',
    name: 'Kora Dining Table',
    category: 'Dining',
    price: 395000,
    material: 'Solid oak · Natural finish',
    dimensions: '120 × 120 × 75 cm',
    tag: 'Made for gathering',
    image: IMAGES.koraDining,
    description:
      'Circular solid oak tabletop resting on a monolithic fluted pedestal base—inviting conversation from every seat.',
    gallery: [
      {
        label: 'Studio',
        image: IMAGES.koraDining,
        caption: '120 cm round tabletop with four sculpted oak dining chairs.',
      },
      {
        label: 'Detail',
        image: IMAGES.craftWorkshop,
        caption: 'Continuous book-matched timber grain with matte hardwax oil.',
      },
      {
        label: 'In Room',
        image: IMAGES.heroShowroom,
        caption: 'Warm neutral finishes that anchor open-plan Abuja homes.',
      },
    ],
  },
  {
    id: 'zuri',
    name: 'Zuri Bed',
    category: 'Bedroom',
    price: 520000,
    material: 'Nigerian hardwood · Upholstery',
    dimensions: 'Queen / King sizes',
    tag: 'Made to order',
    image: IMAGES.zuriBed,
    description:
      'A serene architectural wingback headboard upholstered in raw linen, grounded by a sturdy tapered walnut platform.',
    gallery: [
      {
        label: 'Studio',
        image: IMAGES.zuriBed,
        caption: 'Queen & King frame in sand linen upholstery and dark walnut.',
      },
      {
        label: 'In Room',
        image: IMAGES.heroShowroom,
        caption: 'Warm tonal harmony designed for restful master suites.',
      },
      {
        label: 'Detail',
        image: IMAGES.craftWorkshop,
        caption: 'Mortise-and-tenon rails crafted for silent, creak-free support.',
      },
    ],
  },
  {
    id: 'eko',
    name: 'Eko Media Console',
    category: 'Living room',
    price: 275000,
    material: 'Slatted mahogany · Brushed steel',
    dimensions: '180 × 42 × 50 cm',
    plateType: 'console',
    description:
      'Ventilated slatted mahogany doors conceal media cables and electronics while adding warm architectural rhythm below your wall.',
  },
  {
    id: 'tano',
    name: 'Tano Side Table',
    category: 'Living room',
    price: 95000,
    material: 'Solid walnut · Brass joinery',
    dimensions: '40 × 40 × 55 cm',
    plateType: 'sidetable',
    description:
      'A compact solid walnut cylinder accented with inlaid brushed brass—ideal beside a bed or low sofa.',
  },
  {
    id: 'sena',
    name: 'Sena 6-Seater Dining Set',
    category: 'Dining',
    price: 695000,
    material: 'Solid oak · Upholstered chairs',
    dimensions: '180 × 90 × 75 cm',
    plateType: 'diningset',
    description:
      'Generously proportioned six-seater dining table paired with six curved backrest chairs for family dinners and hosting.',
  },
  {
    id: 'ayo',
    name: 'Ayo Work Desk',
    category: 'Workspace',
    price: 245000,
    material: 'Oak veneer · Integrated cable tray',
    dimensions: '140 × 65 × 75 cm',
    plateType: 'desk',
    description:
      'Calm, clutter-free home workspace with dual soft-close drawers and hidden rear cable routing.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'a-room-to-exhale',
    title: 'A room to exhale.',
    category: 'Spaces & Living',
    readTime: '4 min read',
    image: IMAGES.heroShowroom,
    intro: 'A considered home begins with the way you want to feel in it.',
    sections: [
      {
        title: 'Start with the everyday.',
        text: 'The best rooms are built around real life. A seat that invites you to stay, a table that holds a conversation, and enough space to move without thinking. Before choosing furniture, look at the small moments that make up your day.',
      },
      {
        title: 'Let materials do the talking.',
        text: 'Natural wood, tactile upholstery, and a restrained palette bring a quiet richness to a room. Mix smooth and textured surfaces, and give each piece a little breathing room. The result is a home that feels collected rather than crowded.',
      },
    ],
  },
  {
    id: 'the-hands-behind-the-piece',
    title: 'The hands behind the piece.',
    category: 'Craft & Material',
    readTime: '5 min read',
    image: IMAGES.craftWorkshop,
    intro: 'Good design is only the beginning. Craft is what brings it home.',
    sections: [
      {
        title: 'The beauty of honest timber.',
        text: 'Natural wood is never uniform. Each grain pattern carries a different character, making every finished piece subtly its own. Thoughtful joinery and careful finishing let that character remain visible.',
      },
      {
        title: 'Made with intention.',
        text: 'From proportions to the final surface, furniture rewards careful attention. Our approach pairs contemporary forms with hands-on craft in Nigeria, keeping both function and feeling at the centre of each piece.',
      },
    ],
  },
  {
    id: 'the-art-of-gathering',
    title: 'The art of gathering.',
    category: 'Around the Table',
    readTime: '3 min read',
    image: IMAGES.koraDining,
    intro: 'A dining table is more than a surface. It is a place to come together.',
    sections: [
      {
        title: 'Make room for company.',
        text: 'Choose a table that suits your room as much as your guest list. Leave comfortable space for chairs to move, and consider how the table feels on an ordinary weekday, not just on a special occasion.',
      },
      {
        title: 'Simple, lasting choices.',
        text: 'A natural timber table and comfortable chairs can anchor a dining room for years. Keep the details simple, add the things you love, and let the people around the table bring the rest.',
      },
    ],
  },
];
