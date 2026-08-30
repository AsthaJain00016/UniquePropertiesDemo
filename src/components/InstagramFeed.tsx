import { Instagram, ArrowUpRight } from 'lucide-react';
import { instagramImages, contact } from '@/data/projects';
import { useReveal } from '@/hooks/useReveal';

export default function InstagramFeed() {
  const { ref, shown } = useReveal<HTMLDivElement>();

  return (
    <section className="bg-ink-deep py-24 lg:py-36">
      <div className="mx-auto max-w-editorial px-6 lg:px-10">
        <div
          ref={ref}
          className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
          style={{
            opacity: shown ? 1 : 0,
            transform: shown ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 900ms ease, transform 900ms ease',
          }}
        >
          <div>
            <p className="eyebrow mb-5">Social Proof</p>
            <h2 className="heading-serif text-4xl text-ivory sm:text-5xl lg:text-6xl">
              Follow the Journey
            </h2>
          </div>
          <a
            href={contact.instagram}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-widest text-gold transition-all duration-500 hover:gap-4"
          >
            <Instagram className="h-4 w-4" strokeWidth={1.5} />
            Follow {contact.instagramHandle}
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {instagramImages.map((img, i) => (
            <a
              key={i}
              href={contact.instagram}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden"
              style={{
                opacity: shown ? 1 : 0,
                transform: shown ? 'translateY(0)' : 'translateY(24px)',
                transition: `opacity 800ms ease ${i * 90}ms, transform 800ms ease ${i * 90}ms`,
              }}
            >
              <img
                src={img}
                alt="Unique Properties Instagram post"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-smooth group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink-deep/0 transition-colors duration-500 group-hover:bg-ink-deep/40" />
              <Instagram
                className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                strokeWidth={1.2}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
