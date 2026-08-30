import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { contact } from '@/data/projects';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Properties', href: '#properties' },
  { label: 'Why Us', href: '#why' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-smooth ${
          scrolled
            ? 'bg-ink-deep/95 backdrop-blur-md border-b border-ink-line'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-editorial items-center justify-between px-6 py-5 lg:px-10">
          <a
            href="#home"
            className="flex flex-col leading-none"
            aria-label="Unique Properties home"
          >
            <span className="font-serif text-xl font-medium tracking-[0.18em] text-ivory">
              UNIQUE
            </span>
            <span className="font-sans text-[10px] uppercase tracking-2xl text-gold">
              Properties
            </span>
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="link-underline font-sans text-[13px] font-medium uppercase tracking-wider text-ivory/80 transition-colors duration-300 hover:text-ivory"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <a
              href="#contact"
              className="border border-gold/60 px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-widest text-gold transition-all duration-500 ease-smooth hover:bg-gold hover:text-ink-deep"
            >
              Schedule a Visit
            </a>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6 text-ivory" strokeWidth={1.2} />
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] bg-ink-deep transition-opacity duration-500 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <span className="font-serif text-xl font-medium tracking-[0.18em] text-ivory">
            UNIQUE
          </span>
          <button onClick={() => setOpen(false)} aria-label="Close menu">
            <X className="h-6 w-6 text-ivory" strokeWidth={1.2} />
          </button>
        </div>
        <div className="arch-grid mt-8 h-full px-6">
          <ul className="flex flex-col gap-1">
            {links.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-ink-line py-5 font-serif text-3xl font-light text-ivory transition-colors duration-300 hover:text-gold"
                  style={{
                    opacity: open ? 1 : 0,
                    transform: open ? 'translateY(0)' : 'translateY(20px)',
                    transition: `opacity 600ms ease ${i * 60}ms, transform 600ms ease ${i * 60}ms, color 300ms ease`,
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-8 inline-block border border-gold px-8 py-4 font-sans text-xs font-semibold uppercase tracking-widest text-gold"
          >
            Schedule a Visit
          </a>
          <a
            href={`https://wa.me/${contact.phoneRaw}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 block font-sans text-sm text-muted"
          >
            WhatsApp: {contact.phone}
          </a>
        </div>
      </div>
    </>
  );
}
