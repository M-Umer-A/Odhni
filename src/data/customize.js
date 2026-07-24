// import kaftanWhite from '../assets/products/kaftan-white.png';
// import kaftanNavy from '../assets/products/kaftan-navy.png';
import suitBrown from '../assets/products/suit-brown.png';
import lehngaBlue from '../assets/products/lehnga-blue.png';
import suitLavender from '../assets/products/suit-lavender.png';

export const skinTones = [
  { id: 'fair', label: 'Fair', hex: '#f2d3b8' },
  { id: 'light', label: 'Light', hex: '#e6b892' },
  { id: 'medium', label: 'Medium', hex: '#c98f63' },
  { id: 'tan', label: 'Tan', hex: '#a8703f' },
  { id: 'deep', label: 'Deep', hex: '#7a4a2a' },
];

export const hairColors = [
  { id: 'black', label: 'Black', hex: '#241814' },
  { id: 'darkbrown', label: 'Dark Brown', hex: '#3c2415' },
  { id: 'brown', label: 'Brown', hex: '#5a3620' },
  { id: 'auburn', label: 'Auburn', hex: '#7a3320' },
  { id: 'honey', label: 'Honey', hex: '#a06a30' },
];

export const dresses = [
  {
    id: 'kaftan-white',
    name: 'Embroidered Kaftan — Ivory Floral',
    fabric: 'Pure cotton, hand-embroidered floral motifs',
    tagline: 'Our best seller — cotton that breathes, embroidery that holds up.',
    price: 'From $95',
    photo: kaftanWhite,
  },
  {
    id: 'kaftan-navy',
    name: 'Embroidered Kaftan — Navy Garden',
    fabric: 'Pure cotton, thread-embroidered swans & florals',
    tagline: 'The same cut, a quieter palette — for everyday elegance.',
    price: 'From $95',
    photo: kaftanNavy,
  },
  {
    id: 'suit-brown',
    name: 'Chocolate Threadwork Suit',
    fabric: 'Silk blend, tonal thread embroidery',
    tagline: 'Understated tonal embroidery that photographs beautifully in low light.',
    price: 'From $120',
    photo: suitBrown,
  },
  {
    id: 'lehnga-blue',
    name: 'Sky Blue Mirror-Work Lehnga',
    fabric: 'Raw silk, hand-set mirror & pearl embellishment',
    tagline: 'Full-flare silhouette, mirror work that catches every camera flash.',
    price: 'From $310',
    photo: lehngaBlue,
  },
  {
    id: 'suit-lavender',
    name: "Kids' Lavender Suit",
    fabric: 'Soft cotton blend, lace cuffs',
    tagline: 'Matching family sets available — ask us for coordinating adult designs.',
    price: 'From $60',
    photo: suitLavender,
  },
];
