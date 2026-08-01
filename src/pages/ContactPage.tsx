import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const faqs = [
  { q: 'Where are you located?', a: 'KG 599 Street, Kigali, Rwanda. We are open Monday to Saturday, 9am to 6pm.' },
  { q: 'Do you customize pieces?', a: 'Yes. Many of our furniture and textile pieces can be tailored in size, finish, and material. Tell us about your space.' },
  { q: 'How long does production take?', a: 'In-stock items ship in 2–4 days. Made-to-order pieces take 1–3 weeks depending on the craft.' },
  { q: 'What materials do you use?', a: 'Natural sisal, hardwood, stoneware clay, wool, brass, and vegetable-tanned leather — sourced locally and finished naturally.' },
  { q: 'How do I request a quotation?', a: 'Use the form below or email us. Share dimensions, finishes, and timing, and we will reply within 24 hours.' },
  { q: 'Do you deliver?', a: 'Yes — we ship worldwide from Kigali. Orders are carefully packed and fully tracked.' },
];

export function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
      <header className="max-w-2xl">
        <Badge variant="soft" className="mb-5">Contact</Badge>
        <h1 className="font-serif text-4xl text-ink-900 sm:text-5xl">Let's talk</h1>
        <p className="mt-4 text-pretty leading-relaxed text-ink-500">
          Questions about a piece, a custom order, or worldwide shipping? Send us a message and we
          will reply within 24 hours.
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Info */}
        <div className="animate-fade-up">
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={MapPin} title="Visit" lines={['KG 599 Street', 'Kigali, Rwanda']} />
            <InfoCard icon={Clock} title="Hours" lines={['Mon–Sat', '9am – 6pm']} />
            <InfoCard icon={Mail} title="Email" lines={['hello@ibdesign.rw', 'orders@ibdesign.rw']} />
            <InfoCard icon={Phone} title="Call" lines={['+250 788 000 000', 'WhatsApp available']} />
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-cream-200">
            <div className="relative aspect-[16/10] bg-cream-100">
              <img
                src="https://images.pexels.com/photos/7166926/pexels-photo-7166926.jpeg?auto=compress&cs=tinysrgb&h=600&w=900"
                alt="Kigali concept store interior"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-3 left-3 rounded-full bg-cream-50/90 px-3 py-1.5 text-xs font-medium text-ink-800 backdrop-blur">
                Concept store — KG 599 Street
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-8">
            <h2 className="font-serif text-xl text-ink-900">Quick answers</h2>
            <div className="mt-4 divide-y divide-cream-200 rounded-2xl border border-cream-200 bg-cream-50">
              {faqs.map((f) => (
                <details key={f.q} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-ink-900">
                    {f.q}
                    <span className="text-ink-400 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="animate-fade-up">
          <form onSubmit={handleSubmit} className="rounded-3xl border border-cream-200 bg-cream-50 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name">
                <Input required placeholder="Inès" />
              </Field>
              <Field label="Last name">
                <Input required placeholder="Kabera" />
              </Field>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Email">
                <Input type="email" required placeholder="you@email.com" />
              </Field>
              <Field label="Phone (optional)">
                <Input placeholder="+250 …" />
              </Field>
            </div>
            <div className="mt-4">
              <Field label="Subject">
                <select
                  required
                  className="w-full rounded-xl border border-cream-200 bg-cream-50 px-4 py-3 text-sm text-ink-800 transition-colors focus:border-clay-400 focus:outline-none"
                  defaultValue=""
                >
                  <option value="" disabled>Select a topic…</option>
                  <option>Custom order / quotation</option>
                  <option>Product question</option>
                  <option>Shipping & delivery</option>
                  <option>Visit the store</option>
                  <option>Other</option>
                </select>
              </Field>
            </div>
            <div className="mt-4">
              <Field label="Message">
                <Textarea required rows={5} placeholder="Tell us about your space, dimensions, finishes, or timing…" />
              </Field>
            </div>
            <Button type="submit" size="lg" className="mt-6 w-full">
              {sent ? <Check className="h-5 w-5" /> : <Send className="h-5 w-5" />}
              {sent ? 'Message sent — thank you!' : 'Send message'}
            </Button>
            <p className="mt-3 text-center text-xs text-ink-400">We reply within 24 hours, Monday to Saturday.</p>
          </form>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon: Icon, title, lines }: { icon: typeof MapPin; title: string; lines: string[] }) {
  return (
    <div className="rounded-2xl border border-cream-200 bg-cream-50 p-5">
      <div className="flex items-center gap-2.5">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-cream-100 text-clay-600">
          <Icon className="h-4.5 w-4.5" />
        </div>
        <h3 className="text-sm font-semibold text-ink-900">{title}</h3>
      </div>
      <div className="mt-3 space-y-0.5 text-sm text-ink-600">
        {lines.map((l) => <p key={l}>{l}</p>)}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500">{label}</span>
      {children}
    </label>
  );
}
