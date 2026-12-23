export default function Icon({ name }: { name: 'search' | 'heart' | 'cart' | 'menu' }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'search' && <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>}
    {name === 'heart' && <path d="M20.8 8.6c0 4.5-8.8 10.1-8.8 10.1S3.2 13.1 3.2 8.6c0-5.3 6-6.7 8.8-2.3 2.8-4.4 8.8-3 8.8 2.3Z"/>}
    {name === 'cart' && <><path d="M2.5 4h2l2.4 11h11.3l2.3-8H5.3"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></>}
    {name === 'menu' && <path d="M4 7h16M4 12h16M4 17h16"/>}
  </svg>;
}
