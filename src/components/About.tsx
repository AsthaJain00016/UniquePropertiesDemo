import { heroImages, stats } from '@/data/projects';
import { useReveal, useCountUp } from '@/hooks/useReveal';

function StatBlock({ value, label, delay }: { value: string; label: string; delay: number }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const numeric = parseInt(value.replace(/\D/g, ''), 10) || 0;
  const suffix = value.replace(/[0-9]/g, '');
  const count = useCountUp(numeric, shown);

  return (
    <div
      ref={ref}
      className="border-t border-ink-line pt-6"
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 800ms ease ${delay}ms, transform 800ms ease ${delay}ms`,
      }}
    >
      <p className="font-serif text-5xl font-light text-gold lg:text-6xl">
        {count}
        <span className="text-gold-soft">{suffix}</span>
      </p>
      <p className="mt-3 font-sans text-[11px] uppercase tracking-widest text-muted">
        {label}
      </p>
    </div>
  );
}

export default function About() {
  const { ref, shown } = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="bg-ink-deep py-24 lg:py-36">
      <div className="mx-auto max-w-editorial px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image side */}
          <div
            ref={ref}
            className="relative order-2 lg:order-1"
            style={{
              opacity: shown ? 1 : 0,
              transform: shown ? 'translateY(0)' : 'translateY(40px)',
              transition: 'opacity 1000ms ease, transform 1000ms ease',
            }}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={heroImages.about}
                alt="Architectural detail of a premium residential building"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1500ms] ease-smooth hover:scale-105"
              />
            </div>
            {/* thin frame accent */}
            <div className="absolute -bottom-4 -right-4 h-24 w-24 border-b border-r border-gold/40" />
          </div>

          {/* Text side */}
          <div className="order-1 flex flex-col justify-center lg:order-2">
            <p className="eyebrow mb-6">Who We Are</p>
            <h2 className="heading-serif text-4xl text-ivory sm:text-5xl lg:text-[3.5rem]">
              More than properties.
              <br />
              We help people find
              <br />
              <span className="text-gold">places worth calling home.</span>
            </h2>
            <p className="mt-8 max-w-md font-sans text-base leading-relaxed text-muted">
              Unique Properties is a Pune-based real estate brand focused on helping
              individuals and families discover thoughtfully selected properties and
              investment opportunities.
            </p>

            <div className="mt-12 grid grid-cols-3 gap-6">
              {stats.map((s, i) => (
                <StatBlock key={s.label} value={s.value} label={s.label} delay={i * 120} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
