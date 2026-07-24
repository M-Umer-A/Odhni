import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#customize', label: 'Design Your Order' },
  { href: '#occasions', label: 'Shop by Occasion' },
  { href: '#diaries', label: 'Client Diaries' },
  { href: '#faq', label: 'FAQ' },
  { href: '#about', label: 'Our Story' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-paper/95 backdrop-blur border-b border-ink/10' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-12 py-4">
        <a href="#top" className="font-display text-ink text-2xl tracking-wide">
          Odhni<span className="text-navy">.</span>
        </a>
        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-ink/70 hover:text-navy text-sm tracking-wide transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden lg:inline-block border border-navy text-navy hover:bg-navy hover:text-paper text-sm px-5 py-2 rounded-full transition-colors"
        >
          WhatsApp Us
        </a>
        <button
          className="lg:hidden text-ink"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && (
        <div className="lg:hidden bg-paper border-t border-ink/10 px-6 py-6 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-ink/85 text-base"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
