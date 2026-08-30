import { Instagram, Facebook, Linkedin, ArrowUp } from 'lucide-react';
import { contact } from '@/data/projects';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Properties', href: '#properties' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink-deep pt-20">
      <div className="mx-auto max-w-editorial px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 pb-16 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl font-medium tracking-[0.18em] text-ivory">
                UNIQUE
              </span>
              <span className="font-sans text-[10px] uppercase tracking-2xl text-gold">
                Properties
              </span>
            </div>
            <p className="mt-6 max-w-sm font-serif text-lg font-light leading-relaxed text-ivory/70">
              Building Spaces. Creating Possibilities.
            </p>
            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-muted">
              A Pune-based real estate brand helping individuals and families discover
              thoughtfully selected properties and investment opportunities.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-sans text-[10px] uppercase tracking-widest text-gold">
              Navigation
            </p>
            <ul className="mt-6 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="link-underline font-sans text-sm text-ivory/70 transition-colors hover:text-ivory"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + legal */}
          <div>
            <p className="font-sans text-[10px] uppercase tracking-widest text-gold">
              Connect
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href={contact.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-ink-line text-ivory/70 transition-all duration-500 hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center border border-ink-line text-ivory/70 transition-all duration-500 hover:border-gold hover:text-gold"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center border border-ink-line text-ivory/70 transition-all duration-500 hover:border-gold hover:text-gold"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>

            <ul className="mt-8 space-y-3">
              <li>
                <a
                  href="#"
                  className="link-underline font-sans text-sm text-ivory/70 transition-colors hover:text-ivory"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="link-underline font-sans text-sm text-ivory/70 transition-colors hover:text-ivory"
                >
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-6 border-t border-ink-line py-8 sm:flex-row">
          <p className="font-sans text-xs text-muted">
            &copy; 2026 Unique Properties. All Rights Reserved.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-widest text-muted transition-colors hover:text-gold"
          >
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-1"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
