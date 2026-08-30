import { heroImages } from '@/data/projects';
import { useReveal } from '@/hooks/useReveal';

export default function FinalCTA() {
  const { ref, shown } = useReveal<HTMLDivElement>();

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImages.cta}
          alt="Architectural tower view at night"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-deep/75" />
        <div className="arch-grid absolute inset-0 opacity-40" />
      </div>

      <div
        ref={ref}
        className="relative z-10 mx-auto w-full max-w-editorial px-6 py-24 text-center lg:px-10"
        style={{
          opacity: shown ? 1 : 0,
          transform: shown ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 1000ms ease, transform 1000ms ease',
        }}
      >
        <h2 className="heading-serif text-4xl text-ivory sm:text-5xl lg:text-7xl">
          Let's Find A Place
          <br />
          <span className="text-gold">That Feels Like Yours.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl font-sans text-base leading-relaxed text-ivory/70">
          Tell us what you're looking for and our team will help you explore the right
          property opportunities.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-gold px-8 py-4 font-sans text-[11px] font-semibold uppercase tracking-widest text-ink-deep transition-all duration-500 ease-smooth hover:bg-gold-soft"
          >
            Talk To Us
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center border border-ivory/30 px-8 py-4 font-sans text-[11px] font-semibold uppercase tracking-widest text-ivory transition-all duration-500 ease-smooth hover:border-gold hover:text-gold"
          >
            Schedule A Visit
          </a>
        </div>
      </div>
    </section>
  );
}
