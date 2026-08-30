import { useState } from 'react';
import { Phone, Mail, Instagram, MapPin, MessageCircle, Send, Check } from 'lucide-react';
import {
  contact,
  locations,
  propertyTypes,
  budgetRanges,
} from '@/data/projects';
import { useReveal } from '@/hooks/useReveal';

interface FormState {
  name: string;
  phone: string;
  email: string;
  location: string;
  type: string;
  budget: string;
  message: string;
}

const initialForm: FormState = {
  name: '',
  phone: '',
  email: '',
  location: '',
  type: '',
  budget: '',
  message: '',
};

export default function Contact() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.phone.trim()) e.phone = 'Please enter your phone number';
    else if (!/^[+]?[\d\s-]{8,15}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number';
    if (!form.email.trim()) e.email = 'Please enter your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email';
    if (!form.message.trim()) e.message = 'Please tell us what you are looking for';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Unique Properties, I'd like to enquire about a property.\nName: ${form.name || '—'}\nLocation: ${form.location || 'Any'}\nType: ${form.type || 'Any'}\nBudget: ${form.budget || 'Any'}`
  );

  return (
    <section id="contact" className="bg-ink-deep py-24 lg:py-36">
      <div className="mx-auto max-w-editorial px-6 lg:px-10">
        <div
          ref={ref}
          className="mb-14 max-w-2xl"
          style={{
            opacity: shown ? 1 : 0,
            transform: shown ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 900ms ease, transform 900ms ease',
          }}
        >
          <p className="eyebrow mb-5">Get In Touch</p>
          <h2 className="heading-serif text-4xl text-ivory sm:text-5xl lg:text-6xl">
            Start Your Property Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">
          {/* Contact info */}
          <div className="lg:col-span-1">
            <p className="font-sans text-base leading-relaxed text-muted">
              Share a few details about what you're looking for. Our team will reach out
              to understand your goals and suggest the right opportunities.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4 border-t border-ink-line pt-6">
                <MapPin className="mt-0.5 h-5 w-5 text-gold" strokeWidth={1.3} />
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-widest text-muted">
                    Location
                  </p>
                  <p className="mt-1 font-sans text-sm text-ivory">{contact.city}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 border-t border-ink-line pt-6">
                <Phone className="mt-0.5 h-5 w-5 text-gold" strokeWidth={1.3} />
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-widest text-muted">
                    Phone
                  </p>
                  <a
                    href={`tel:${contact.phoneRaw}`}
                    className="mt-1 block font-sans text-sm text-ivory transition-colors hover:text-gold"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4 border-t border-ink-line pt-6">
                <Mail className="mt-0.5 h-5 w-5 text-gold" strokeWidth={1.3} />
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-widest text-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 block font-sans text-sm text-ivory transition-colors hover:text-gold"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4 border-t border-ink-line pt-6">
                <Instagram className="mt-0.5 h-5 w-5 text-gold" strokeWidth={1.3} />
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-widest text-muted">
                    Instagram
                  </p>
                  <a
                    href={contact.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block font-sans text-sm text-ivory transition-colors hover:text-gold"
                  >
                    {contact.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${contact.phoneRaw}?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex w-full items-center justify-center gap-2 border border-gold/50 px-6 py-4 font-sans text-[11px] font-semibold uppercase tracking-widest text-gold transition-all duration-500 hover:bg-gold hover:text-ink-deep"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              Quick Enquiry on WhatsApp
            </a>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="flex h-full min-h-[400px] flex-col items-center justify-center border border-ink-line bg-ink-mid/40 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold">
                  <Check className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 font-serif text-3xl font-light text-ivory">
                  Thank you, {form.name.split(' ')[0]}.
                </h3>
                <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-muted">
                  Your enquiry has been received. Our team will reach out shortly to
                  understand what you're looking for.
                </p>
                <button
                  onClick={() => {
                    setForm(initialForm);
                    setSubmitted(false);
                  }}
                  className="mt-8 font-sans text-[11px] uppercase tracking-widest text-gold transition-opacity hover:opacity-70"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field
                    label="Name"
                    value={form.name}
                    onChange={(v) => update('name', v)}
                    error={errors.name}
                    placeholder="Your full name"
                  />
                  <Field
                    label="Phone Number"
                    type="tel"
                    value={form.phone}
                    onChange={(v) => update('phone', v)}
                    error={errors.phone}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(v) => update('email', v)}
                  error={errors.email}
                  placeholder="you@example.com"
                />
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <SelectField
                    label="Preferred Location"
                    value={form.location}
                    onChange={(v) => update('location', v)}
                    options={locations as readonly string[]}
                  />
                  <SelectField
                    label="Property Type"
                    value={form.type}
                    onChange={(v) => update('type', v)}
                    options={propertyTypes as readonly string[]}
                  />
                  <SelectField
                    label="Budget"
                    value={form.budget}
                    onChange={(v) => update('budget', v)}
                    options={budgetRanges as readonly string[]}
                  />
                </div>
                <div>
                  <label className="mb-2 block font-sans text-[10px] uppercase tracking-widest text-muted">
                    Message
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    rows={4}
                    placeholder="Tell us what you're looking for..."
                    className={`w-full resize-none border-b bg-transparent pb-3 font-sans text-sm text-ivory placeholder:text-muted/60 focus:outline-none ${
                      errors.message ? 'border-red-400/60' : 'border-ink-line focus:border-gold'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-2 font-sans text-xs text-red-400/80">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 bg-gold px-8 py-4 font-sans text-[11px] font-semibold uppercase tracking-widest text-ink-deep transition-all duration-500 ease-smooth hover:bg-gold-soft"
                >
                  Submit Enquiry
                  <Send
                    className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block font-sans text-[10px] uppercase tracking-widest text-muted">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full border-b bg-transparent pb-3 font-sans text-sm text-ivory placeholder:text-muted/60 focus:outline-none ${
          error ? 'border-red-400/60' : 'border-ink-line focus:border-gold'
        }`}
      />
      {error && <p className="mt-2 font-sans text-xs text-red-400/80">{error}</p>}
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
}) {
  return (
    <div>
      <label className="mb-2 block font-sans text-[10px] uppercase tracking-widest text-muted">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full cursor-pointer border-b border-ink-line bg-transparent pb-3 font-sans text-sm text-ivory focus:border-gold focus:outline-none [&>option]:bg-ink-deep [&>option]:text-ivory"
      >
        <option value="">Select...</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
