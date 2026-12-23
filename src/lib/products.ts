export type ArtName = 'robot' | 'doll' | 'car' | 'blocks' | 'puzzle' | 'bear' | 'artkit' | 'rings' | 'gift' | 'rainbow';
export type Product = { id: number; name: string; price: number; art: ArtName; category: string; age: string; bg: string; badge?: string };

export const categories: { name: string; art: ArtName; bg: string }[] = [
  { name: 'Action Figures', art: 'robot', bg: '#e1edff' },
  { name: 'Dolls & Accessories', art: 'doll', bg: '#ffe5ef' },
  { name: 'Cars & Vehicles', art: 'car', bg: '#dceeff' },
  { name: 'Building Blocks', art: 'blocks', bg: '#fff0bc' },
  { name: 'Educational Toys', art: 'puzzle', bg: '#ddf4e8' },
  { name: 'Soft Toys', art: 'bear', bg: '#fbe6d2' },
];
export const products: Product[] = [
  { id: 1, name: 'Magnetic Building Blocks', price: 2499, art: 'blocks', category: 'Building Blocks', age: '3–5', bg: '#fff0bd', badge: 'Bestseller' },
  { id: 2, name: 'Mini Die-Cast Cars Set', price: 899, art: 'car', category: 'Cars & Vehicles', age: '3–5', bg: '#dceeff', badge: 'Bestseller' },
  { id: 3, name: 'Peek-a-Boo Teddy Bear', price: 1499, art: 'bear', category: 'Soft Toys', age: '0–2', bg: '#fbe6d2' },
  { id: 4, name: 'Spirograph Art Kit', price: 1799, art: 'artkit', category: 'Educational Toys', age: '6–8', bg: '#f6e2ff' },
  { id: 5, name: 'Colorful Stacking Rings', price: 1299, art: 'rings', category: 'Educational Toys', age: '0–2', bg: '#ddf4e8', badge: 'New' },
  { id: 6, name: 'Smart RC Robot', price: 2299, art: 'robot', category: 'Action Figures', age: '6–8', bg: '#e1edff', badge: 'New' },
  { id: 7, name: 'Dream Villa Dollhouse', price: 1899, art: 'doll', category: 'Dolls & Accessories', age: '3–5', bg: '#ffe5ef', badge: 'New' },
  { id: 8, name: 'Alphabet Puzzle Board', price: 1199, art: 'puzzle', category: 'Educational Toys', age: '9–12', bg: '#fff0bc', badge: 'New' },
];
export const money = (amount: number) => 'Rs. ' + amount.toLocaleString('en-PK');
