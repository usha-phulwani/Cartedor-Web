import { MapPin, Clock, Wifi, Sun, Accessibility, Mail, Phone, Navigation, Instagram } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useReveal } from '@/hooks/useReveal';

function StylizedMap({ mapLabel, oceanLabel, streetLabel }: { mapLabel: string; oceanLabel: string; streetLabel: string }) {
  return (
    <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-3xl border border-gold-400/25 shadow-xl shadow-choc-900/10">
      <div className="absolute inset-0 bg-gradient-to-br from-sage-100 via-cream-100 to-rose-100" />
      {/* sea */}
      <div className="absolute -bottom-10 -left-10 right-0 h-1/3 rounded-t-[40%] bg-gradient-to-t from-sage-300/70 to-sage-300/10" />
      <div className="absolute bottom-3 left-4 text-[11px] font-bold uppercase tracking-widest text-sage-800/80">{oceanLabel}</div>
      {/* grid */}
      <svg className="absolute inset-0 h-full w-full opacity-40" aria-hidden>
        <defs>
          <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M 44 0 L 0 0 0 44" fill="none" stroke="currentColor" strokeWidth="1" className="text-choc-700/30" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      {/* main strip */}
      <div className="absolute top-1/2 left-0 right-0 h-3.5 -translate-y-1/2 bg-gold-400/60 rounded-full" />
      <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 flex justify-between opacity-60">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="h-0.5 w-6 bg-choc-900/40" />
        ))}
      </div>
      <div className="absolute top-1/2 left-4 -translate-y-8 text-[10px] font-bold uppercase tracking-wider text-choc-900">{streetLabel}</div>
      
      {/* Spar landmark marker */}
      <div className="absolute top-[28%] left-[22%] flex flex-col items-center">
        <div className="rounded-lg bg-choc-800 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-cream-50 shadow-sm">Spar Supermarket</div>
        <div className="h-2 w-2 rounded-full bg-choc-800" />
      </div>

      {/* Carte D'Or marker */}
      <div className="absolute top-[52%] left-[58%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="relative">
          <span className="absolute inset-0 rounded-full bg-gold-400/60 animate-ping-ring" />
          <span className="relative grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 shadow-lg ring-4 ring-cream-50">
            <MapPin className="h-6 w-6 text-choc-900" />
          </span>
        </div>
        <div className="mt-2 rounded-full bg-choc-900 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-300 shadow-md">
          {mapLabel}
        </div>
      </div>
      <div className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full border border-choc-700/20 bg-white/90 text-[10px] font-bold text-choc-900 shadow-xs">N</div>
    </div>
  );
}

export default function Location() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();

  const amenityIcons = [Wifi, Sun, Accessibility];

  return (
    <section id="location" className="relative py-20 sm:py-28 bg-cream-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center max-w-2xl mx-auto`}>
          <span className="section-badge">{t.location.badge}</span>
          <h2 className="section-heading">{t.location.title}</h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Information Column */}
          <div className="flex flex-col gap-5">
            {/* Address */}
            <div className="card p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-400/15 text-gold-600">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-bold text-choc-900">{t.location.addressTitle}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-choc-700/90 whitespace-pre-line font-medium">
                    {t.location.addressText}
                  </p>
                  <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-800">
                    <Navigation className="h-3 w-3 text-sage-600" />
                    {t.location.stripNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="card p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-400/15 text-gold-600">
                  <Clock className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <h3 className="font-serif text-lg font-bold text-choc-900">{t.location.hoursTitle}</h3>
                  <div className="mt-2 space-y-1.5 text-sm">
                    <div className="flex items-center justify-between border-b border-gold-400/10 pb-1">
                      <span className="text-choc-700/80 font-medium">{t.location.monSatHours}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-choc-700/80 font-medium">{t.location.sunHours}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-sage-100 px-2.5 py-0.5 text-xs font-bold text-sage-700">Summer Open</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="card p-6">
              <h3 className="font-serif text-lg font-bold text-choc-900">{t.location.amenitiesTitle}</h3>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {t.location.amenities.map((a, idx) => {
                  const Icon = amenityIcons[idx] || Wifi;
                  return (
                    <span key={a.label} className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-2 text-sm font-semibold text-choc-900">
                      <Icon className="h-4 w-4 text-gold-600" />
                      {a.label}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href={`mailto:${t.location.email}`}
                className="card p-5 flex items-center gap-3 hover:border-gold-400 hover:shadow-md transition-all group"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-400/15 text-gold-600">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-gold-700">Email</div>
                  <div className="text-xs sm:text-sm font-bold text-choc-900 truncate group-hover:text-gold-600 transition-colors">
                    {t.location.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${t.location.phone.replace(/\s+/g, '')}`}
                className="card p-5 flex items-center gap-3 hover:border-gold-400 hover:shadow-md transition-all group"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-400/15 text-gold-600">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-gold-700">Phone</div>
                  <div className="text-xs sm:text-sm font-bold text-choc-900 group-hover:text-gold-600 transition-colors">
                    {t.location.phone}
                  </div>
                </div>
              </a>
            </div>

            <a
              href="https://instagram.com/gelateriacartedorlanzarote"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-rose-300/50 bg-gradient-to-r from-rose-100 to-rose-200/50 px-6 py-3.5 text-sm font-bold text-rose-800 hover:-translate-y-0.5 transition-all shadow-xs"
            >
              <Instagram className="h-4 w-4 text-rose-600" />
              @gelateriacartedorlanzarote
            </a>
          </div>

          <StylizedMap
            mapLabel={t.location.mapLabel}
            oceanLabel={t.location.oceanLabel}
            streetLabel={t.location.streetLabel}
          />
        </div>
      </div>
    </section>
  );
}
