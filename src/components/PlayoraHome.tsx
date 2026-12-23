'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { categories, products, money, type Product } from '../lib/products';
import ToyIllustration from './ToyIllustration';
import ProductPhoto from './ProductPhoto';
import Icon from './Icon';

const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, '');
const hasWhatsAppNumber = /^\d{8,15}$/.test(whatsappNumber);
const whatsappUrl = (message: string) => 'https://wa.me/' + (hasWhatsAppNumber ? whatsappNumber : '') + '?text=' + encodeURIComponent(message);

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
    <path d="M20.5 11.6a8.6 8.6 0 0 1-12.8 7.5L3 20.5l1.4-4.7a8.6 8.6 0 1 1 16.1-4.2Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round"/>
    <path d="M8.1 7.8c.3-.3.6-.3.9-.1l1.1 1.7c.2.3.1.6-.2.9l-.6.6c.8 1.5 1.9 2.6 3.4 3.4l.7-.7c.3-.3.6-.4.9-.2l1.7 1c.3.2.4.5.2.9-.5 1.2-1.4 1.6-2.5 1.3-3.8-1.1-7.1-4.4-8.2-8.1-.3-1.1.3-2.1 1.3-2.7l1.3 2Z" fill="currentColor" transform="translate(1 0)"/>
  </svg>;
}

type Panel = 'search' | 'wishlist' | 'cart' | 'product' | 'order' | 'contact' | null;
type Filter = { type: 'all' | 'category' | 'age' | 'gift'; value: string } | null;
const nav = [
  ['Home', '#home'], ['All Toys', '#bestsellers'], ['Categories', '#categories'],
  ['Shop by Age', '#ages'], ['New Arrivals', '#new'],
];
const ages = ['0–1', '1–3', '3–5', '5–7', '7+'];
const ageCards = [
  { art: 'baby', title: 'Baby Toys', caption: 'Little Discoveries' },
  { art: 'toddler', title: 'Toddler Toys', caption: 'Play & Explore' },
  { art: 'preschool', title: 'Preschool Toys', caption: 'Learn & Grow' },
  { art: 'creative', title: 'Creative Toys', caption: 'Create & Imagine' },
  { art: 'big-kids', title: 'Big Kids Toys', caption: 'Explore More' },
];
// Show products whose listed age ranges overlap the selected range.
const ageRanges: Record<string, [number, number]> = {
  '0–1': [0, 1], '1–3': [1, 3], '3–5': [3, 5],
  '5–7': [5, 7], '7+': [7, Infinity],
};
function matchesAge(productAge: string, selectedAge: string) {
  const selected = ageRanges[selectedAge];
  const [min, max] = productAge.split('–').map(Number);
  return !!selected && Number.isFinite(min) && Number.isFinite(max) &&
    Math.max(min, selected[0]) < Math.min(max, selected[1]);
}
// Curated demo gifts, selected from the catalog.
const giftPickIds = new Set([1, 2, 3, 7]);
const byId = (id: number) => products.find(p => p.id === id);

export default function PlayoraHome() {
  const [cart, setCart] = useState<Record<number, number>>({});
  const [wishes, setWishes] = useState<number[]>([]);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [selected, setSelected] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [filter, setFilter] = useState<Filter>(null);
  const [query, setQuery] = useState('');
  const [menu, setMenu] = useState(false);
  const [navDropdown, setNavDropdown] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<string | null>('#home');
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setNavDropdown(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setNavDropdown(null);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, []);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = (headerRef.current?.offsetHeight || 0) + 24;
      const sections: [string, string | null][] = [
        ['.hero', '#home'], ['#categories', '#categories'],
        ['#bestsellers', filter?.type === 'category' ? '#categories' :
          filter?.type === 'age' ? '#ages' : filter?.type === 'gift' ? null : '#bestsellers'],
        ['#ages', '#ages'], ['.gift-wrap', null], ['#new', '#new'],
        ['.promo-section', null], ['#about', null],
      ];
      let current: string | null = '#home';
      for (const [selector, href] of sections) {
        const section = document.querySelector(selector);
        if (section && section.getBoundingClientRect().top <= threshold) current = href;
      }
      setActiveNav(current);
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [filter]);
  const [notice, setNotice] = useState('');
  const dialog = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem('playora-cart') || '{}');
      const savedWishes = JSON.parse(localStorage.getItem('playora-wishes') || '[]');
      if (savedCart && typeof savedCart === 'object' && !Array.isArray(savedCart)) {
        const clean: Record<number, number> = {};
        for (const [key, value] of Object.entries(savedCart)) {
          if (byId(Number(key)) && typeof value === 'number' && Number.isInteger(value) && value > 0) clean[Number(key)] = Math.min(value, 99);
        }
        setCart(clean);
      }
      if (Array.isArray(savedWishes)) setWishes(savedWishes.filter((id): id is number => typeof id === 'number' && !!byId(id)));
    } catch { /* Storage may be unavailable. */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem('playora-cart', JSON.stringify(cart));
      localStorage.setItem('playora-wishes', JSON.stringify(wishes));
    } catch { /* Keep shopping state in memory. */ }
  }, [cart, wishes, ready]);
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 1900);
    return () => window.clearTimeout(timer);
  }, [notice]);
  const isOpen = panel !== null;
  useEffect(() => {
    if (!isOpen) return;
    previousFocus.current = document.activeElement as HTMLElement;
    document.body.style.overflow = 'hidden';
    dialog.current?.querySelector<HTMLElement>('input, button')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPanel(null);
      if (event.key === 'Tab') {
        const items = Array.from(dialog.current?.querySelectorAll<HTMLElement>('button, input, a[href]') || []);
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      previousFocus.current?.focus();
    };
  }, [isOpen]);

  const add = (id: number, amount = 1) => {
    setCart(old => ({ ...old, [id]: Math.min(99, (old[id] || 0) + amount) }));
    setNotice('Added to cart');
  };
  const toggleWish = (id: number) => {
    const exists = wishes.includes(id);
    setWishes(old => exists ? old.filter(x => x !== id) : [...old, id]);
    setNotice(exists ? 'Removed from wishlist' : 'Saved to wishlist');
  };
  const changeQuantity = (id: number, amount: number) => setCart(old => {
    const next = { ...old };
    const value = Math.min(99, (next[id] || 0) + amount);
    if (value <= 0) delete next[id]; else next[id] = value;
    return next;
  });
  const openProduct = (p: Product) => { setSelected(p); setQuantity(1); setPanel('product'); };
  const applyFilter = (next: Filter) => {
    setFilter(next); setPanel(null); setMenu(false); setNavDropdown(null);
    document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' });
  };
  const entries = Object.entries(cart).flatMap(([id, qty]) => {
    const p = byId(Number(id)); return p ? [{ product: p, qty }] : [];
  });
  const count = entries.reduce((sum, x) => sum + x.qty, 0);
  const total = entries.reduce((sum, x) => sum + x.qty * x.product.price, 0);
  const order = 'Hi Playora! I would like to place an order.\n\n' +
    entries.map(x => '- ' + x.product.name + ' × ' + x.qty + ' — ' + money(x.product.price * x.qty)).join('\n') +
    '\n\nTotal: ' + money(total) + '\nPlease share the ordering details.';
  const displayed = !filter ? products.slice(0, 4) : products.filter(p =>
    filter.type === 'all' ||
    (filter.type === 'gift' && giftPickIds.has(p.id)) ||
    (filter.type === 'category' && p.category === filter.value) ||
    (filter.type === 'age' && matchesAge(p.age, filter.value)));
  const heading = !filter ? 'Little Favorites, Big Smiles!' : filter.type === 'all' ? 'All Toys' :
    filter.type === 'gift' ? 'Birthday Gift Picks' : filter.type === 'age' ? 'Toys for Ages ' + filter.value : filter.value;

  const productCard = (p: Product) => <article className="product-card" key={p.id}>
    <div className="product-visual">
      <button className="product-image" style={{ background: p.bg }} onClick={() => openProduct(p)} aria-label={'View ' + p.name}>
        <ProductPhoto product={p}/>
      </button>
      <button className="quick-add-overlay" onClick={() => add(p.id)} aria-label={'Add ' + p.name + ' to cart'}>
        Add To Cart
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>
        </svg>
      </button>
    </div>
    {p.badge && <span className="badge">{p.badge}</span>}
    <button className={'wish ' + (wishes.includes(p.id) ? 'selected' : '')} onClick={() => toggleWish(p.id)} aria-label={'Toggle wishlist for ' + p.name} aria-pressed={wishes.includes(p.id)}><Icon name="heart"/></button>
    <div className="product-body">
      <div className="product-meta">Ages {p.age}</div>
      <h3 className="product-title"><button className="title-button" onClick={() => openProduct(p)}>{p.name}</button></h3>
      <div className="product-actions"><span className="price">{money(p.price)}</span></div>
    </div>
  </article>;
  const navClick = (href: string) => {
    setMenu(false); setNavDropdown(null);
    if (href === '#home') setFilter(null);
    if (href === '#bestsellers') setFilter({ type: 'all', value: '' });
  };

  const renderNavItem = ([label, href]: string[]) => {
    const isCategory = href === '#categories';
    const isAge = href === '#ages';
    if (!isCategory && !isAge) return <a key={href} className={activeNav === href ? 'active' : ''} aria-current={activeNav === href ? 'location' : undefined} href={href} onClick={() => navClick(href)}>{label}</a>;
    const open = navDropdown === href;
    return <div className="nav-dropdown-wrap" key={href}>
      <button className={'nav-dropdown-trigger ' + (activeNav === href ? 'active' : '')} aria-expanded={open} onClick={() => setNavDropdown(open ? null : href)}>
        <span className="nav-emoji" aria-hidden="true">{isCategory ? '🧸' : '👶'}</span>
        {isCategory ? 'Shop By Category' : 'Shop By Age'}
        <svg className="nav-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      {open && <div className="nav-dropdown">
        {isCategory ? categories.map(c => <button key={c.name} onClick={() => applyFilter({ type: 'category', value: c.name })}>{c.name}</button>) :
          ages.map(age => <button key={age} onClick={() => applyFilter({ type: 'age', value: age })}>{age} Years</button>)}
      </div>}
    </div>;
  };

  return <>
    <header className="site-header" ref={headerRef}>
      <div className="brand-row">
        <div className="brand-row-inner">
          <a className="brand" href="#home" aria-label="Playora home" onClick={() => navClick('#home')}>
            <span className="brand-mark" aria-hidden="true">✦</span>playora<span className="brand-dot">.</span>
          </a>
          <span className="brand-tagline">Toys &amp; little adventures</span>
          <span className="delivery-pill"><span aria-hidden="true">✦</span> Free delivery over Rs. 3,000</span>
        </div>
      </div>
      <div className="shopping-strip">
        <div className="nav-inner">
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map(renderNavItem)}
          </nav>
          <div className="nav-actions">
            <form className="strip-search" role="search" onSubmit={e => { e.preventDefault(); setPanel('search'); setMenu(false); }}>
              <input aria-label="Search toys" type="search" placeholder="Search toys..." value={query} onChange={e => setQuery(e.target.value)}/>
              <button type="submit" aria-label="Search"><Icon name="search"/></button>
            </form>
            <button className="nav-icon" aria-label="Open wishlist" onClick={() => setPanel('wishlist')}><Icon name="heart"/><span className="action-label">Wishlist</span></button>
            <button className="nav-icon cart-icon" aria-label={'Open cart, ' + count + ' items'} onClick={() => setPanel('cart')}><Icon name="cart"/><span className="action-label">Cart</span><span id="cart-count">{count}</span></button>
            <button className="nav-icon menu-button" aria-label="Toggle navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name="menu"/></button>
          </div>
        </div>
        <nav className="mobile-nav" aria-label="Mobile navigation" hidden={!menu}>
          {nav.map(renderNavItem)}
        </nav>
      </div>
    </header>
    <main id="home">
      <section className="hero">
        <div className="hero-photo" aria-hidden="true"><Image src="/toy-hero-reference.png" alt="" fill sizes="(max-width: 760px) 100vw, 71vw" preload /></div>
        <div className="hero-inner wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span>●</span> WELCOME TO PLAYORA</div>
          <h1>Little Toys.<br/><span>Big Adventures.</span></h1>
          <p>Discover exciting toys, creative games and endless fun for every little explorer.</p>
          <div className="hero-actions">
            <a className="button primary" href="#bestsellers" onClick={() => navClick('#bestsellers')}>Shop All Toys <span>→</span></a>
            <a className="button secondary" href="#categories">Explore Categories</a>
          </div>
          <div className="hero-highlights"><span>✦ &nbsp;Fun &amp; Learning</span><span>✦ &nbsp;Amazing Choices</span></div>
        </div>

      </div></section>
      <section className="section wrap categories-section" id="categories">
        <div className="section-heading collection-heading"><div className="collection-heading-copy"><h2 className="collection-title">Shop By <span>Category</span></h2><p className="collection-subtitle">Explore colorful toys for every kind of play!</p></div>
          <a className="text-link" href="#bestsellers" onClick={() => navClick('#bestsellers')}>View all toys <span>→</span></a></div>
        <div className="category-grid">{categories.map(c =>
          <button key={c.name} className="category-card" onClick={() => applyFilter({ type: 'category', value: c.name })}>
            <span className={'category-image category-art-' + c.art}><Image src={'/category-scenes/' + c.art + '.webp'} alt="" width={800} height={600} unoptimized /></span>
            <span className="category-label">{c.name}<b>→</b></span>
          </button>)}</div>
      </section>
      <section className="section products-section" id="bestsellers"><div className="wrap">
        <div className="section-heading"><div><div className="kicker">POPULAR PICKS</div><h2>{heading}</h2></div>
          <button className="text-link" onClick={() => setFilter({ type: 'all', value: '' })}>View all toys <span>→</span></button></div>
        {filter && <div className="filter-bar">Showing {displayed.length} {displayed.length === 1 ? 'toy' : 'toys'} <button onClick={() => setFilter(null)}>Clear filter</button>
          {filter.type === 'age' && <span className="age-filter-note">Age ranges may overlap. Check each toy’s recommended age.</span>}
        </div>}
        <div className="product-grid">{displayed.map(productCard)}</div>
      </div></section>
      <section className="section wrap" id="ages">
        <div className="section-heading collection-heading"><div className="collection-heading-copy"><h2 className="collection-title">Shop By <span>Age</span></h2><p className="collection-subtitle">Discover the perfect toys for every stage of childhood!</p></div></div>
        <div className="age-grid">{ages.map((age, i) => <button className={'age-tile age-tile-' + i} key={age}
          onClick={() => applyFilter({ type: 'age', value: age })}>
          <span className="age-orb">
            <span className="age-character"><Image src={'/age-cards/' + ageCards[i].art + '.webp'} alt="" width={220} height={180} unoptimized /></span>
            <span className="age-number">{age}<small>YEARS</small></span>
          </span>
          <span className="age-label">{ageCards[i].title}</span>
          <span className="age-caption">{ageCards[i].caption}</span>
        </button>)}</div>
      </section>
      <section className="wrap gift-wrap"><div className="gift-banner"><div>
        <div className="kicker">GIFT INSPIRATION</div><h2>Make Every Birthday Extra Special!</h2>
        <p>Find a delightful surprise for their big day.</p>
        <button className="button primary" onClick={() => applyFilter({ type: 'gift', value: '' })}>Explore Gift Picks <span>→</span></button>
      </div><div className="gift-art"><ToyIllustration name="gift"/></div></div></section>
      <section className="section wrap" id="new">
        <div className="section-heading"><div><div className="kicker">FRESH TO PLAYORA</div><h2>New Arrivals</h2></div></div>
        <div className="product-grid">{products.slice(4).map(productCard)}</div>
      </section>
      <section className="wrap promo-section" aria-label="Featured toy collections">
        <div className="toy-promos">
          {[
            { title: 'Toys for Girls', eyebrow: 'CREATIVE PLAY', description: 'Discover dolls, dollhouses and imaginative play sets.', image: 'doll', category: 'Dolls & Accessories', style: 'pink' },
            { title: 'Toys for Boys', eyebrow: 'ADVENTURE PLAY', description: 'Explore colorful cars, vehicles and exciting play toys.', image: 'car', category: 'Cars & Vehicles', style: 'blue' },
          ].map(card => <article className={'toy-promo toy-promo-' + card.style} key={card.title}>
            <div className="promo-photo" aria-hidden="true"><Image src={'/category-scenes/' + card.image + '.webp'} alt="" fill sizes="(max-width: 760px) 48vw, 25vw"/></div>
            <div className="promo-copy">
              <div className="promo-eyebrow">{card.eyebrow}</div>
              <h2>{card.title}</h2>
              <p>{card.description}</p>
              <button className="promo-button" onClick={() => applyFilter({ type: 'category', value: card.category })}>Explore <span aria-hidden="true">›</span></button>
            </div>
          </article>)}
        </div>
      </section>
      <section className="wrap about-section" id="about">
        <div className="about-card">
          <div className="about-banner"><span>🧸 &nbsp; WELCOME TO PLAYORA</span></div>
          <div className="about-content">
            <h2>A World of Toys for <span>Kids &amp; Babies</span></h2>
            <p>Welcome to <strong>Playora</strong>, a toy store made for little explorers. Discover playful picks for babies, toddlers and older kids, from first discoveries to creative adventures.</p>
            <h3>Explore our toy collections</h3>
            <div className="about-collections">
              {[
                { icon: '🧩', name: 'Educational Toys', text: 'Hands-on fun for curious minds.' },
                { icon: '🚗', name: 'Cars & Vehicles', text: 'Little rides and exciting adventures.' },
                { icon: '🧸', name: 'Soft Toys', text: 'Cuddly companions for playtime.' },
              ].map(item => <button key={item.name} onClick={() => applyFilter({ type: 'category', value: item.name })}>
                <span aria-hidden="true">{item.icon}</span><span><strong>{item.name}</strong><small>{item.text}</small></span><b aria-hidden="true">→</b>
              </button>)}
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer className="playora-footer">
      <div className="wrap footer-columns">
        <div className="footer-brand">
          <a className="brand" href="#home"><span className="brand-mark" aria-hidden="true">✦</span>playora<span className="brand-dot">.</span></a>
          <p>Where Little Dreams Come to Play!</p>
        </div>
        <div className="footer-column"><h3>Shop Toys</h3>
          <button onClick={() => applyFilter({ type: 'all', value: '' })}>All Toys</button>
          <a href="#categories">Categories</a><a href="#ages">Shop by Age</a><a href="#new">New Arrivals</a>
        </div>
        <div className="footer-column"><h3>Playora</h3>
          <a href="#about">About Us</a>
          <button onClick={() => setPanel('wishlist')}>Wishlist</button>
          <button onClick={() => setPanel('cart')}>Your Cart</button>
        </div>
        <div className="footer-column footer-help"><h3>Need Help?</h3>
          <p>Questions about toys or ordering? Get in touch.</p>
          <button className="footer-chat" onClick={() => setPanel('contact')}><WhatsAppIcon/> WhatsApp Support</button>
        </div>
      </div>
      <div className="wrap footer-note"><span>© {new Date().getFullYear()} Playora</span><span>Demo store · Products and prices are illustrative.</span></div>
    </footer>
    {panel && <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget) setPanel(null); }}>
      <div className="panel" role="dialog" aria-modal="true" aria-labelledby="panel-title" ref={dialog}>
        <div className="panel-top"><h2 id="panel-title">{panel === 'product' ? selected?.name : panel === 'search' ? 'Search Toys' : panel === 'wishlist' ? 'Your Wishlist' : panel === 'cart' ? 'Your Cart' : panel === 'contact' ? 'Chat with Playora' : 'Order Preview'}</h2>
          <button className="close-button" aria-label="Close dialog" onClick={() => setPanel(null)}>×</button></div>
        {panel === 'search' && <>
          <input type="search" aria-label="Search by toy name" placeholder="Search by toy name…" value={query} onChange={e => setQuery(e.target.value)}/>
          <div className="panel-list">{products.filter(p => p.name.toLowerCase().includes(query.trim().toLowerCase())).map(p =>
            <div className="panel-row" key={p.id}><button onClick={() => openProduct(p)}>{p.name}</button><span>{money(p.price)}</span></div>)}
            {!products.some(p => p.name.toLowerCase().includes(query.trim().toLowerCase())) && <p>No matching toys.</p>}
          </div>
        </>}
        {panel === 'wishlist' && <div className="panel-list">
          {wishes.length === 0 && <p>Your wishlist is empty. Tap a heart to save a toy.</p>}
          {wishes.map(id => { const p = byId(id); return p && <div className="panel-row" key={id}><button onClick={() => openProduct(p)}>{p.name}</button><button onClick={() => toggleWish(id)}>Remove</button></div>; })}
        </div>}
        {panel === 'product' && selected && <>
          <div className="panel-art" style={{ background: selected.bg }}><ProductPhoto product={selected}/></div>
          <p>A playful pick from {selected.category}. Recommended for ages {selected.age}.</p>
          <div className="panel-row"><strong className="price">{money(selected.price)}</strong><span className="qty">
            <button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><b>{quantity}</b>
            <button aria-label="Increase quantity" onClick={() => setQuantity(Math.min(99, quantity + 1))}>+</button></span></div>
          <button className="button primary" onClick={() => { add(selected.id, quantity); setPanel(null); }}>Add to Cart</button>
        </>}
        {panel === 'cart' && <>
          {!entries.length ? <p>Your cart is empty. Explore the toy collection to add something fun.</p> : <>
            <div className="panel-list">{entries.map(({ product: p, qty }) => <div className="panel-row" key={p.id}>
              <div><strong>{p.name}</strong><p>{money(p.price * qty)}</p></div>
              <span className="qty"><button aria-label="Decrease quantity" onClick={() => changeQuantity(p.id, -1)}>−</button><b>{qty}</b>
                <button aria-label="Increase quantity" onClick={() => changeQuantity(p.id, 1)}>+</button></span>
              <button aria-label={'Remove ' + p.name} onClick={() => changeQuantity(p.id, -qty)}>×</button>
            </div>)}</div>
            <div className="panel-row"><strong>Total</strong><strong className="price">{money(total)}</strong></div>
            <button className="button whatsapp-action" onClick={() => setPanel('order')}><WhatsAppIcon/> Checkout with WhatsApp</button>
            <p className="whatsapp-hint">Review your order before opening WhatsApp.</p>
          </>}
        </>}
        {panel === 'contact' && <>
          <div className="whatsapp-contact"><span><WhatsAppIcon/></span><div><strong>Playora support</strong><p>Ask us about toys, availability or your order.</p></div></div>
          <a className="button whatsapp-action" href={whatsappUrl('Hi Playora! I have a question about your toys.')} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/> Continue to WhatsApp</a>
          {!hasWhatsAppNumber && <p className="whatsapp-hint">Demo mode · WhatsApp will ask you to choose a contact.</p>}
        </>}
        {panel === 'order' && <>
          <p>Review your order below, then continue to WhatsApp to send it.</p>
          <pre className="order-message">{order}</pre>
          <a className="button whatsapp-action" href={whatsappUrl(order)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/> Continue to WhatsApp</a>
          {!hasWhatsAppNumber && <p className="whatsapp-hint">Demo mode · WhatsApp will ask you to choose a contact.</p>}
          <button className="button secondary" onClick={() => setPanel('cart')}>Back to Cart</button>
        </>}
      </div>
    </div>}
    {!panel && <button className="whatsapp-float" onClick={() => setPanel('contact')} aria-label="Chat on WhatsApp">
      <WhatsAppIcon/><span>Chat on WhatsApp</span>
    </button>}
    <div className={'toast ' + (notice ? 'show' : '')} role="status" aria-live="polite">{notice}</div>
  </>;
}
