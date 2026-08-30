import { ArrowRight, Calendar } from 'lucide-react';
import { heroImages } from '@/data/projects';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImages.main}
          alt="Modern luxury residential tower in Pune"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        {/* Dark photographic overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/70 via-ink-deep/40 to-ink-deep/85" />
        <div className="absolute inset-0 bg-ink-deep/30" />
        {/* Architectural grid detail */}
        <div className="arch-grid absolute inset-0 opacity-60" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-editorial flex-col justify-center px-6 lg:px-10">
        <div className="max-w-4xl">
          <p
            className="eyebrow mb-7 reveal-in"
            style={{ animationDelay: '200ms', animationFillMode: 'both' }}
          >
            Real Estate Developers &nbsp;•&nbsp; Pune
          </p>

          <h1
            className="heading-serif text-[3.4rem] text-ivory sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
            style={{ animationDelay: '350ms' }}
          >
            <span className="block reveal-in" style={{ animationDelay: '350ms', animationFillMode: 'both' }}>
              Spaces Designed
            </span>
            <span className="block reveal-in" style={{ animationDelay: '500ms', animationFillMode: 'both' }}>
              For The Life
            </span>
            <span
              className="block reveal-in text-gold"
              style={{ animationDelay: '650ms', animationFillMode: 'both' }}
            >
              You Imagine.
            </span>
          </h1>

          <p
            className="mt-8 max-w-xl font-sans text-base leading-relaxed text-ivory/70 sm:text-lg reveal-in"
            style={{ animationDelay: '800ms', animationFillMode: 'both' }}
          >
            Discover thoughtfully selected homes and premium properties across Pune.
          </p>

          <div
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center reveal-in"
            style={{ animationDelay: '950ms', animationFillMode: 'both' }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 font-sans text-[11px] font-semibold uppercase tracking-widest text-ink-deep transition-all duration-500 ease-smooth hover:bg-gold-soft"
            >
              Explore Properties
              <ArrowRight
                className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-3 border border-ivory/30 px-8 py-4 font-sans text-[11px] font-semibold uppercase tracking-widest text-ivory transition-all duration-500 ease-smooth hover:border-gold hover:text-gold"
            >
              <Calendar className="h-4 w-4" strokeWidth={1.5} />
              Schedule a Visit
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="font-sans text-[10px] uppercase tracking-widest text-ivory/50">
          Scroll
        </span>
        <div className="relative h-12 w-px bg-ivory/20">
          <div className="absolute left-0 top-0 h-1/2 w-px bg-gold animate-scroll-hint" />
        </div>
      </div>
    </section>
  );
}
