'use client';
import { useState } from 'react';
import type { Product } from '../lib/products';
import ToyIllustration from './ToyIllustration';

// Demo photographs from the linked retailers. Replace with licensed product
// photography before publishing. These URLs require an internet connection.
const photos: Record<number, string> = {
  1: 'https://www.toynix.pk/cdn/shop/files/MAGNETIC-BUILDING-BLOCKS.png?v=1786531447&width=980',
  2: 'https://www.toynix.pk/cdn/shop/files/download_4a628606-9f62-4f3d-8e2c-546a13fd5a86_980x.png?v=1755523160',
  3: 'https://www.toynix.pk/cdn/shop/files/Peek-A-Boo-Teddy-Bear-Toy-With-Motion-_-Sound-For-Kids-Toynix-207121047_980x.png?v=1771655808',
  4: 'https://www.toyworld.com.au/cdn/shop/files/122938_5026175562025_Spirograph_20Kit_20with_20Markers_result.jpg?v=1736730021&width=900',
  5: 'https://www.toynix.pk/cdn/shop/files/62c64148-d8f1-4650-81fd-b455a3b0d4d9_980x.png?v=1773055283',
  6: 'https://www.toynix.pk/cdn/shop/files/RC-Smart-Robot-Toy-0.webp?v=1796908421&width=980',
  7: 'https://toysisland.pk/cdn/shop/files/toysislandpk-dream-villa-doll-house-playset-for-girls-product.webp?v=1772650730&width=900',
  8: 'https://kidshome.pk/cdn/shop/files/WhatsApp-Image-2025-11-21-at-4.51.41-PM.jpg?v=1777650831&width=900',
};
export default function ProductPhoto({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false);
  return <span className="product-photo">
    {failed || !photos[product.id] ? <ToyIllustration name={product.art}/> :
      <img src={photos[product.id]} alt={product.name} loading="lazy" onError={() => setFailed(true)}/>}
  </span>;
}
