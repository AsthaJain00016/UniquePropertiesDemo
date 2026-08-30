import { puneLocations } from '@/data/projects';
import { useReveal } from '@/hooks/useReveal';

export default function Locations() {
  const { ref, shown } = useReveal<HTMLDivElement>();

  return (
    <section className="bg-ink-deep py-24 lg:py-36">
      <div className="mx-auto max-w-editorial px-6 lg:px-10">
        <div
          ref={ref}
          className="mb-14 max-w-3xl"
          style={{
            opacity: shown ? 1 : 0,
            transform: shown ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 900ms ease, transform 900ms ease',
          }}
        >
          <p className="eyebrow mb-5">Our Geography</p>
          <h2 className="heading-serif text-4xl text-ivory sm:text-5xl lg:text-6xl">
            Connected to Pune's Most Promising Locations
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Map-inspired visual */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden border border-ink-line bg-ink-mid">
              {/* Architectural grid base */}
              <div className="arch-grid absolute inset-0 opacity-50" />
              {/* River line — a single elegant diagonal suggesting the Mula-Mutha */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <path
                  d="M 10 20 Q 30 35, 45 50 T 95 90"
                  fill="none"
                  stroke="rgba(201,169,110,0.25)"
                  strokeWidth="0.4"
                  strokeDasharray="2 2"
                />
                <path
                  d="M 5 70 Q 25 65, 40 78 T 80 95"
                  fill="none"
                  stroke="rgba(156,163,175,0.15)"
                  strokeWidth="0.3"
                />
              </svg>

              {/* Location markers */}
              {puneLocations.map((loc, i) => (
                <div
                  key={loc.name}
                  className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                  style={{ top: loc.top, left: loc.left }}
                >
                  <div className="relative">
                    {/* pulse ring */}
                    <span className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/40" />
                    <span className="relative block h-2 w-2 rounded-full bg-gold transition-all duration-500 group-hover:scale-150" />
                  </div>
                  <div className="mt-3 whitespace-nowrap font-sans text-[10px] uppercase tracking-widest text-ivory/70 transition-colors duration-300 group-hover:text-gold">
                    {loc.name}
                  </div>
                  <div className="mt-1 max-w-[140px] whitespace-normal text-center font-sans text-[9px] leading-tight text-muted opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    {loc.blurb}
                  </div>
                </div>
              ))}

              {/* Corner labels */}
              <span className="absolute left-4 top-4 font-sans text-[9px] uppercase tracking-widest text-muted/60">
                Pune · Maharashtra
              </span>
              <span className="absolute bottom-4 right-4 font-sans text-[9px] uppercase tracking-widest text-muted/60">
                N 18.52° · E 73.85°
              </span>
            </div>
          </div>

          {/* Copy + location list */}
          <div className="flex flex-col justify-center">
            <p className="font-serif text-2xl font-light leading-relaxed text-ivory/90">
              Pune moves quickly. Its residential map is being redrawn every year — new
              corridors, new employment hubs, new neighbourhoods rising into prominence.
            </p>
            <p className="mt-6 font-sans text-base leading-relaxed text-muted">
              We work where the city is growing with intention: well-connected corridors
              with strong infrastructure, access to IT and commercial belts, and a rising
              quality of life. Whether you are buying to live or investing for the long
              term, location is the first decision — and the one we help you get right.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-ink-line pt-8 sm:grid-cols-3">
              {puneLocations.map((loc) => (
                <div key={loc.name} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-gold" />
                  <span className="font-sans text-sm text-ivory/80">{loc.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
