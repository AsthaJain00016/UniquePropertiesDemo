import { whyItems } from '@/data/projects';
import { useReveal } from '@/hooks/useReveal';

function WhyBlock({
  number,
  title,
  body,
  index,
}: {
  number: string;
  title: string;
  body: string;
  index: number;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="group relative border-t border-ink-line pt-10"
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 900ms ease ${index * 120}ms, transform 900ms ease ${index * 120}ms`,
      }}
    >
      {/* Gold accent line on hover */}
      <div className="absolute left-0 top-0 h-px w-0 bg-gold transition-all duration-700 ease-smooth group-hover:w-full" />
      <p className="font-serif text-5xl font-light text-gold/30 transition-colors duration-500 group-hover:text-gold">
        {number}
      </p>
      <h3 className="mt-6 font-serif text-2xl font-light text-ivory lg:text-3xl">{title}</h3>
      <p className="mt-4 font-sans text-sm leading-relaxed text-muted">{body}</p>
    </div>
  );
}

export default function WhyUs() {
  const { ref, shown } = useReveal<HTMLDivElement>();

  return (
    <section id="why" className="bg-ink-mid py-24 lg:py-36">
      <div className="mx-auto max-w-editorial px-6 lg:px-10">
        <div
          ref={ref}
          className="mb-16 max-w-2xl"
          style={{
            opacity: shown ? 1 : 0,
            transform: shown ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 900ms ease, transform 900ms ease',
          }}
        >
          <p className="eyebrow mb-5">Our Principles</p>
          <h2 className="heading-serif text-4xl text-ivory sm:text-5xl lg:text-6xl">
            Why Unique Properties
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
          {whyItems.map((w, i) => (
            <WhyBlock
              key={w.number}
              number={w.number}
              title={w.title}
              body={w.body}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
