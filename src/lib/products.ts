import type { Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function findImage(id: string) {
  const img = PlaceHolderImages.find((img) => img.id === id);
  return { id, url: img?.imageUrl || '', hint: img?.imageHint || '' };
}

export const products: Product[] = [
  {
    id: '1',
    name: 'La Luna',
    price: 2400,
    description: 'A celestial-inspired handbag crafted from the finest Italian calfskin. Its crescent shape and polished gold hardware evoke the beauty of a moonlit night.',
    details: 'Magnetic closure, one interior zip pocket, adjustable shoulder strap. Dimensions: 25 x 18 x 7 cm.',
    material: 'Italian Calfskin Leather, Gold-plated Brass',
    images: [findImage('product-1a'), findImage('product-1b'), findImage('product-1c')],
    category: 'Handbags',
  },
  {
    id: '2',
    name: 'Seraphina Clutch',
    price: 1850,
    description: 'An exquisite evening clutch, adorned with hand-embroidered crystals on a bed of pure silk. The Seraphina is a statement piece for any formal occasion.',
    details: 'Crystal-embellished clasp, optional chain strap, silk lining. Dimensions: 20 x 12 x 5 cm.',
    material: 'Pure Silk, Swarovski Crystals, Silver-plated Hardware',
    images: [findImage('product-2a'), findImage('product-2b'), findImage('product-2c')],
    category: 'Purses',
  },
  {
    id: '3',
    name: 'Orion Tote',
    price: 2900,
    description: 'The Orion Tote is the epitome of functional luxury. Its spacious, structured design is perfect for the modern woman on the go, without compromising on style.',
    details: 'Open top with central zip compartment, two top handles, protective feet. Dimensions: 35 x 28 x 15 cm.',
    material: 'Grained French Leather, Suede Lining',
    images: [findImage('product-3a'), findImage('product-3b'), findImage('product-3c')],
    category: 'Handbags',
  },
  {
    id: '4',
    name: 'Elysian Wallet',
    price: 750,
    description: 'A compact and elegant wallet, the Elysian is designed to keep your essentials organized. Made from supple lambskin with a minimalist logo plaque.',
    details: 'Zip-around closure, eight card slots, one central zip coin pocket, two bill compartments. Dimensions: 19 x 10 x 2 cm.',
    material: 'Supple Lambskin, Palladium Hardware',
    images: [findImage('product-4a'), findImage('product-4b')],
    category: 'Accessories',
  },
  {
    id: '5',
    name: 'Solstice Crossbody',
    price: 1600,
    description: 'Capture the essence of summer with the Solstice Crossbody. Its playful circular shape and woven raffia design are perfect for sunny days and warm nights.',
    details: 'Top zip closure, leather trim, adjustable leather strap. Dimensions: 18 x 18 x 6 cm.',
    material: 'Woven Raffia, Nappa Leather Trim',
    images: [findImage('product-5a'), findImage('product-5b')],
    category: 'Handbags',
  },
  {
    id: '6',
    name: 'Aura Silk Scarf',
    price: 450,
    description: 'A luxurious silk twill scarf featuring a vibrant, abstract print inspired by the aurora borealis. A versatile accessory to elevate any outfit.',
    details: 'Hand-rolled edges, designer signature. Dimensions: 90 x 90 cm.',
    material: '100% Silk Twill',
    images: [findImage('product-6a'), findImage('product-6b')],
    category: 'Accessories',
  },
];
