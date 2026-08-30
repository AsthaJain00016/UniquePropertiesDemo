import { useState } from 'react';
import { ArrowUpRight, X, MapPin, Check, BedDouble, Maximize } from 'lucide-react';
import { projects, type Project, contact } from '@/data/projects';
import { useReveal } from '@/hooks/useReveal';

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  const { ref, shown } = useReveal<HTMLButtonElement>();

  return (
    <button
      ref={ref}
      onClick={() => onOpen(project)}
      className="group relative block w-full overflow-hidden text-left"
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 900ms ease ${index * 120}ms, transform 900ms ease ${index * 120}ms`,
      }}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.name} — ${project.location}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1600ms] ease-smooth group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/90 via-ink-deep/20 to-transparent" />

        {/* status tag */}
        <span className="absolute left-5 top-5 border border-gold/50 bg-ink-deep/40 px-3 py-1.5 font-sans text-[10px] uppercase tracking-widest text-gold backdrop-blur-sm">
          {project.status}
        </span>

        {/* content */}
        <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
          <p className="font-sans text-[11px] uppercase tracking-widest text-gold">
            {project.type}
          </p>
          <h3 className="mt-2 font-serif text-2xl font-light text-ivory lg:text-3xl">
            {project.name}
          </h3>
          <div className="mt-2 flex items-center gap-1.5 text-muted">
            <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="font-sans text-sm">{project.location}</span>
          </div>

          <div className="mt-5 flex items-end justify-between border-t border-ivory/15 pt-5">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-widest text-muted">
                Starting from
              </p>
              <p className="mt-1 font-serif text-xl text-ivory">{project.price}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-widest text-gold transition-all duration-500 group-hover:gap-3">
              View Project
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-ink-deep/95 backdrop-blur-sm">
      <div className="mx-auto max-w-editorial px-6 py-8 lg:px-10 lg:py-12">
        {/* Top bar */}
        <div className="mb-8 flex items-center justify-between">
          <p className="eyebrow">Project Brochure</p>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-widest text-muted transition-colors hover:text-gold"
          >
            Close
            <X className="h-5 w-5" strokeWidth={1.3} />
          </button>
        </div>

        {/* Title */}
        <div className="mb-8 border-b border-ink-line pb-8">
          <p className="font-sans text-[11px] uppercase tracking-widest text-gold">
            {project.type}
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light text-ivory lg:text-6xl">
            {project.name}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted">
            <span className="inline-flex items-center gap-1.5 font-sans text-sm">
              <MapPin className="h-4 w-4" strokeWidth={1.5} /> {project.location}
            </span>
            <span className="inline-flex items-center gap-1.5 font-sans text-sm">
              <BedDouble className="h-4 w-4" strokeWidth={1.5} /> {project.beds}
            </span>
            <span className="inline-flex items-center gap-1.5 font-sans text-sm">
              <Maximize className="h-4 w-4" strokeWidth={1.5} /> {project.area}
            </span>
          </div>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={project.gallery[activeImg]}
                alt={`${project.name} view ${activeImg + 1}`}
                className="h-full w-full object-cover transition-opacity duration-700"
              />
            </div>
          </div>
          <div className="flex gap-4 lg:flex-col">
            {project.gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`relative h-20 flex-1 overflow-hidden border transition-all duration-500 lg:h-auto ${
                  activeImg === i ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Quick facts */}
        <div className="mt-10 grid grid-cols-2 gap-px border border-ink-line bg-ink-line sm:grid-cols-4">
          {[
            { l: 'Location', v: project.location },
            { l: 'Starting Price', v: project.price },
            { l: 'Type', v: project.type },
            { l: 'Configurations', v: project.beds },
          ].map((f) => (
            <div key={f.l} className="bg-ink-deep p-6">
              <p className="font-sans text-[10px] uppercase tracking-widest text-muted">
                {f.l}
              </p>
              <p className="mt-2 font-serif text-lg text-ivory">{f.v}</p>
            </div>
          ))}
        </div>

        {/* Body content */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Overview */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow mb-4">Overview</h3>
            <p className="font-serif text-2xl font-light leading-relaxed text-ivory">
              {project.overview}
            </p>

            {/* Configurations */}
            <h3 className="eyebrow mt-10 mb-4">Configurations</h3>
            <ul className="space-y-3">
              {project.configs.map((c) => (
                <li
                  key={c}
                  className="flex items-center gap-3 border-b border-ink-line pb-3 font-sans text-ivory/80"
                >
                  <Check className="h-4 w-4 text-gold" strokeWidth={1.5} />
                  {c}
                </li>
              ))}
            </ul>

            {/* Amenities */}
            <h3 className="eyebrow mt-10 mb-4">Amenities</h3>
            <div className="grid grid-cols-1 gap-px border border-ink-line bg-ink-line sm:grid-cols-2">
              {project.amenities.map((a) => (
                <div key={a} className="flex items-center gap-3 bg-ink-deep px-5 py-4">
                  <span className="h-1.5 w-1.5 bg-gold" />
                  <span className="font-sans text-sm text-ivory/80">{a}</span>
                </div>
              ))}
            </div>

            {/* Specifications */}
            <h3 className="eyebrow mt-10 mb-4">Specifications</h3>
            <div className="border-t border-ink-line">
              {project.specifications.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col gap-1 border-b border-ink-line py-4 sm:flex-row sm:justify-between"
                >
                  <span className="font-sans text-[11px] uppercase tracking-widest text-muted">
                    {s.label}
                  </span>
                  <span className="font-sans text-sm text-ivory sm:text-right">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar — location advantages + CTAs */}
          <div>
            <h3 className="eyebrow mb-4">Location Advantages</h3>
            <div className="border-t border-ink-line">
              {project.locationAdvantages.map((la) => (
                <div
                  key={la.label}
                  className="flex items-center justify-between border-b border-ink-line py-4"
                >
                  <span className="font-sans text-sm text-ivory/80">{la.label}</span>
                  <span className="font-sans text-sm text-gold">{la.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 bg-gold px-6 py-4 font-sans text-[11px] font-semibold uppercase tracking-widest text-ink-deep transition-all duration-500 hover:bg-gold-soft"
              >
                Book a Site Visit
              </a>
              <a
                href={`https://wa.me/${contact.phoneRaw}?text=I'd like to request details for ${project.name}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-ivory/25 px-6 py-4 font-sans text-[11px] font-semibold uppercase tracking-widest text-ivory transition-all duration-500 hover:border-gold hover:text-gold"
              >
                Request Project Details
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const { ref, shown } = useReveal<HTMLDivElement>();

  return (
    <section id="projects" className="bg-ink-mid py-24 lg:py-36">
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
          <p className="eyebrow mb-5">Selected Projects</p>
          <h2 className="heading-serif text-4xl text-ivory sm:text-5xl lg:text-6xl">
            Explore spaces that combine thoughtful design, location and long-term value.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={setSelected} />
          ))}
        </div>
      </div>

      {selected && (
        <ProjectDetail project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
