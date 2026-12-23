import './globals.css';

export const metadata = {
  title: 'Playora — Where Little Dreams Come to Play',
  description: 'Explore playful toys, creative games and gifts for little explorers.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
