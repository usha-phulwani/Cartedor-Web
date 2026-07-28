import { MapPin, Clock, Wifi, Sun, Accessibility, Mail, Phone, Navigation, Instagram } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const amenities = [
  { icon: Wifi, label: 'Free Wi-Fi' },
  { icon: Sun, label: 'Outdoor Sunny Terrace' },
  { icon: Accessibility, label: 'Wheelchair Accessible' },
];

function StylizedMap() {
  return (
    <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-3xl border border-gold-400/25 shadow-xl shadow-choc-900/10">
      <div className="absolute inset-0 bg-gradient-to-br from-sage-100 via-cream-100 to-rose-100 dark:from-choc-900 dark:via-choc-700 dark:to-choc-900" />
      {/* sea */}
      <div className="absolute -bottom-10 -left-10 right-0 h-1/3 rounded-t-[40%] bg-gradient-to-t from-sage-300/70 to-sage-300/10 dark:from-sage-700/40 dark:to-transparent" />
      <div className="absolute bottom-3 left-4 text-[11px] font-semibold uppercase tracking-widest text-sage-700/70 dark:text-sage-300/70">Atlantic Ocean</div>
      {/* grid */}
      <svg className="absolute inset-0 h-full w-full opacity-40 dark:opacity-25" aria-hidden>
        <defs>
          <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M 44 0 L 0 0 0 44" fill="none" stroke="currentColor" strokeWidth="1" className="text-choc-700/40 dark:text-cream-100/30" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      {/* main strip */}
      <div className="absolute top-1/2 left-0 right-0 h-3 -translate-y-1/2 bg-gold-400/50 dark:bg-gold-500/40 rounded-full" />
      <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 flex justify-between opacity-60">
        {Array.from({ length: 8 }).map((_, i) => <span key={i} className="h-0.5 w-6 bg-choc-700/40 dark:bg-cream-100/40" />)}
      </div>
      <div className="absolute top-1/2 left-4 -translate-y-8 text-[10px] font-semibold uppercase tracking-wider text-choc-700/70 dark:text-cream-100/70">Avenida de Las Playas</div>
      {/* Spar marker */}
      <div className="absolute top-[28%] left-[22%] flex flex-col items-center">
        <div className="rounded-lg bg-choc-700 dark:bg-choc-500 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-cream-50 shadow">Spar</div>
        <div className="h-2 w-2 rounded-full bg-choc-700 dark:bg-choc-500" />
      </div>
      {/* Carte D'Or marker */}
      <div className="absolute top-[52%] left-[58%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="relative">
          <span className="absolute inset-0 rounded-full bg-gold-400/60 animate-ping-ring" />
          <span className="relative grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 shadow-lg ring-4 ring-cream-50 dark:ring-choc-900">
            <MapPin className="h-6 w-6 text-choc-900" />
          </span>
        </div>
        <div className="mt-2 rounded-full bg-choc-900 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-300 shadow">You'll find us here</div>
      </div>
      <div className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full border border-choc-700/20 bg-cream-50/70 dark:bg-choc-900/70 text-[10px] font-bold text-choc-700 dark:text-cream-100">N</div>
    </div>
  );
}

export default function Location() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="location" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center max-w-2xl mx-auto`}>
          <span className="section-badge">Visit Us</span>
          <h2 className="section-heading">Find us on the strip</h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Info */}
          <div className="flex flex-col gap-5">
            {/* Address */}
            <div className="card p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-400/15 text-gold-500"><MapPin className="h-5 w-5" /></span>
                <div>
                  <h3 className="font-serif text-lg font-bold text-choc-900 dark:text-cream-50">Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-choc-700/80 dark:text-cream-100/80">
                    Avenida de Las Playas, Aptos Cabrera L-1,<br />35510 Puerto Del Carmen, Tías, Lanzarote
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-sage-100/70 dark:bg-sage-700/25 px-3 py-1 text-xs font-medium text-sage-700 dark:text-sage-300">
                    <Navigation className="h-3 w-3" />On the main strip near the Spar supermarket
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="card p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-400/15 text-gold-500"><Clock className="h-5 w-5" /></span>
                <div className="flex-1">
                  <h3 className="font-serif text-lg font-bold text-choc-900 dark:text-cream-50">Opening Hours</h3>
                  <dl className="mt-2 space-y-1.5 text-sm">
                    <div className="flex items-center justify-between">
                      <dt className="text-choc-700/80 dark:text-cream-100/80">Monday – Saturday</dt>
                      <dd className="font-semibold text-choc-900 dark:text-cream-50">9:30 AM – 10:00 PM</dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-choc-700/80 dark:text-cream-100/80">Sunday</dt>
                      <dd className="inline-flex items-center gap-1.5 rounded-full bg-sage-100/70 dark:bg-sage-700/25 px-2.5 py-0.5 text-xs font-semibold text-sage-700 dark:text-sage-300">Open in summer</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="card p-6">
              <h3 className="font-serif text-lg font-bold text-choc-900 dark:text-cream-50">Amenities</h3>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {amenities.map(a => {
                  const Icon = a.icon;
                  return (
                    <span key={a.label} className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-2 text-sm font-medium text-choc-700 dark:text-cream-100">
                      <Icon className="h-4 w-4 text-gold-500" />{a.label}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Contact */}
            <div className="grid sm:grid-cols-2 gap-4">
              <a href="mailto:gelateriascoops@gmail.com" className="card p-5 flex items-center gap-3 hover:border-gold-400 hover:shadow-md transition-all group">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-400/15 text-gold-500"><Mail className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-wider text-choc-700/60 dark:text-cream-100/60">Email</div>
                  <div className="text-sm font-semibold text-choc-900 dark:text-cream-50 truncate group-hover:text-gold-500 transition-colors">gelateriascoops@gmail.com</div>
                </div>
              </a>
              <a href="tel:+34928322270" className="card p-5 flex items-center gap-3 hover:border-gold-400 hover:shadow-md transition-all group">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-400/15 text-gold-500"><Phone className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-wider text-choc-700/60 dark:text-cream-100/60">Phone</div>
                  <div className="text-sm font-semibold text-choc-900 dark:text-cream-50 group-hover:text-gold-500 transition-colors">0034 928 322 270</div>
                </div>
              </a>
            </div>

            <a
              href="https://instagram.com/gelateracartedorlanzarote"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-gold-400/30 bg-gradient-to-r from-rose-100 to-rose-300/40 dark:from-rose-700/30 dark:to-rose-700/10 px-6 py-3.5 text-sm font-semibold text-rose-700 dark:text-rose-300 hover:-translate-y-0.5 transition-all"
            >
              <Instagram className="h-4 w-4" />
              @gelateracartedorlanzarote
            </a>
          </div>

          <StylizedMap />
        </div>
      </div>
    </section>
  );
}
