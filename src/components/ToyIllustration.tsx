'use client';
import { useId } from 'react';
import ToyArt from '../lib/toy-art';
import type { ArtName } from '../lib/products';

export default function ToyIllustration({ name, hero = false }: { name?: ArtName; hero?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const svg = hero ? ToyArt.hero(id) : ToyArt.render(name || 'bear', id);
  return <span className="toy-illustration" dangerouslySetInnerHTML={{ __html: svg }} />;
}
