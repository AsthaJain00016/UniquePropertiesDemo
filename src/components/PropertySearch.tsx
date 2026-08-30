import { useMemo, useState } from 'react';
import { Search, MapPin, BedDouble, Building2, IndianRupee, ArrowRight } from 'lucide-react';
import {
  propertyListings,
  locations,
  propertyTypes,
  budgetRanges,
  bedroomOptions,
  type PropertyListing,
} from '@/data/projects';
import { useReveal } from '@/hooks/useReveal';

function Select({
  icon,
  label,
  value,
  onChange,
  options,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
}) {
  return (
    <div className="flex flex-col gap-2 border-b border-ink-line pb-2">
      <label className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-widest text-muted">
        {icon}
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full cursor-pointer bg-transparent font-sans text-sm text-ivory outline-none [&>option]:bg-ink-deep [&>option]:text-ivory"
      >
        <option value="">Any</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function ResultCard({ listing, index, shown }: { listing: PropertyListing; index: number; shown: boolean }) {
  return (
    <div
      className="group relative overflow-hidden"
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 700ms ease ${index * 80}ms, transform 700ms ease ${index * 80}ms`,
      }}
    >
      <div className="relative aspect-[5/4] overflow-hidden">
        <img
          src={listing.image}
          alt={`${listing.name} — ${listing.location}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-smooth group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/85 via-transparent to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="font-sans text-[10px] uppercase tracking-widest text-gold">
          {listing.beds} · {listing.type}
        </p>
        <h3 className="mt-1 font-serif text-xl font-light text-ivory">{listing.name}</h3>
        <div className="mt-1 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 font-sans text-xs text-muted">
            <MapPin className="h-3 w-3" strokeWidth={1.5} /> {listing.location}
          </span>
          <span className="font-sans text-sm text-ivory">{listing.budget}</span>
        </div>
      </div>
      <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-ink-deep/60 text-gold opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
      </div>
    </div>
  );
}

export default function PropertySearch() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const [loc, setLoc] = useState('');
  const [type, setType] = useState('');
  const [budget, setBudget] = useState('');
  const [beds, setBeds] = useState('');
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    return propertyListings.filter((p) => {
      if (loc && p.location !== loc) return false;
      if (type && p.type !== type) return false;
      if (budget && p.budget !== budget) return false;
      if (beds && p.beds !== beds) return false;
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [loc, type, budget, beds, query]);

  const activeFilters = [loc, type, budget, beds].filter(Boolean).length;

  return (
    <section id="properties" className="bg-ink-deep py-24 lg:py-36">
      <div className="mx-auto max-w-editorial px-6 lg:px-10">
        <div
          ref={ref}
          className="mb-12 max-w-2xl"
          style={{
            opacity: shown ? 1 : 0,
            transform: shown ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 900ms ease, transform 900ms ease',
          }}
        >
          <p className="eyebrow mb-5">Property Discovery</p>
          <h2 className="heading-serif text-4xl text-ivory sm:text-5xl lg:text-6xl">
            Find Your Next Address
          </h2>
        </div>

        {/* Search panel */}
        <div className="border border-ink-line bg-ink-mid/50 p-6 lg:p-8">
          <div className="relative mb-6">
            <Search
              className="absolute left-0 top-1/2 -translate-y-1/2 text-muted"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or area..."
              className="w-full border-b border-ink-line bg-transparent pb-3 pl-8 font-sans text-sm text-ivory placeholder:text-muted/70 focus:border-gold focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            <Select
              icon={<MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />}
              label="Location"
              value={loc}
              onChange={setLoc}
              options={locations}
            />
            <Select
              icon={<Building2 className="h-3.5 w-3.5" strokeWidth={1.5} />}
              label="Property Type"
              value={type}
              onChange={setType}
              options={propertyTypes}
            />
            <Select
              icon={<IndianRupee className="h-3.5 w-3.5" strokeWidth={1.5} />}
              label="Budget"
              value={budget}
              onChange={setBudget}
              options={budgetRanges}
            />
            <Select
              icon={<BedDouble className="h-3.5 w-3.5" strokeWidth={1.5} />}
              label="Bedrooms"
              value={beds}
              onChange={setBeds}
              options={bedroomOptions}
            />
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="font-sans text-[11px] uppercase tracking-widest text-muted">
              {results.length} {results.length === 1 ? 'property' : 'properties'} found
              {activeFilters > 0 && ` · ${activeFilters} filters`}
            </p>
            {activeFilters > 0 && (
              <button
                onClick={() => {
                  setLoc('');
                  setType('');
                  setBudget('');
                  setBeds('');
                }}
                className="font-sans text-[11px] uppercase tracking-widest text-gold transition-opacity hover:opacity-70"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="mt-10">
          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((l, i) => (
                <ResultCard key={l.id} listing={l} index={i} shown={shown} />
              ))}
            </div>
          ) : (
            <div className="border border-ink-line py-20 text-center">
              <p className="font-serif text-2xl font-light text-ivory/70">
                No properties match your search.
              </p>
              <p className="mt-2 font-sans text-sm text-muted">
                Try adjusting your filters or talk to our team directly.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-block border border-gold/60 px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-ink-deep"
              >
                Talk to us
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
