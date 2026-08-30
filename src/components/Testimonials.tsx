import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';
import { testimonials } from '@/data/projects';
import { useReveal } from '@/hooks/useReveal';

export default function Testimonials() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((a) => (a + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="bg-ink-mid py-24 lg:py-36">
      <div className="mx-auto max-w-editorial px-6 lg:px-10">
        <div
          ref={ref}
          className="mb-14 text-center"
          style={{
            opacity: shown ? 1 : 0,
            transform: shown ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 900ms ease, transform 900ms ease',
          }}
        >
          <p className="eyebrow mb-5">Client Voices</p>
          <h2 className="heading-serif text-4xl text-ivory sm:text-5xl lg:text-6xl">
            What Our Clients Say
          </h2>
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <Quote
            className="mx-auto h-10 w-10 text-gold/40"
            strokeWidth={1}
          />

          <div className="relative mt-8 min-h-[220px] sm:min-h-[200px]">
            {testimonials.map((t, i) => (
              <blockquote
                key={i}
                className="absolute inset-0 transition-all duration-700 ease-smooth"
                style={{
                  opacity: i === active ? 1 : 0,
                  transform: i === active ? 'translateY(0)' : 'translateY(16px)',
                  pointerEvents: i === active ? 'auto' : 'none',
                }}
              >
                <p className="font-serif text-2xl font-light leading-relaxed text-ivory sm:text-3xl lg:text-[2.2rem]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-8">
                  <p className="font-sans text-sm font-medium uppercase tracking-widest text-gold">
                    {t.name}
                  </p>
                  <p className="mt-1 font-sans text-xs uppercase tracking-widest text-muted">
                    {t.project}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Indicators */}
          <div className="mt-10 flex items-center justify-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`h-px transition-all duration-500 ${
                  i === active ? 'w-10 bg-gold' : 'w-6 bg-ink-line hover:bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        <p className="mt-12 text-center font-sans text-[10px] uppercase tracking-widest text-muted/60">
          Placeholder testimonials — replace with verified client feedback
        </p>
      </div>
    </section>
  );
}
