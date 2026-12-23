import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useReveal } from '@/hooks/useReveal';

interface TestimonialItem {
  name: string;
  origin: string;
  rating: number;
  text: string;
}

function Card({ t }: { t: TestimonialItem }) {
  return (
    <figure className="relative w-[300px] sm:w-[380px] shrink-0 rounded-3xl border border-gold-400/20 bg-white/90 p-6 shadow-sm mx-3 flex flex-col justify-between">
      <div>
        <Quote className="absolute top-5 right-5 h-8 w-8 text-gold-400/30" />
        <div className="flex items-center gap-0.5 text-gold-500">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
          ))}
        </div>
        <blockquote className="mt-3 text-sm leading-relaxed text-choc-900/90 font-medium">
          "{t.text}"
        </blockquote>
      </div>

      <figcaption className="mt-5 pt-3 border-t border-gold-400/15 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 font-serif font-bold text-choc-900 shadow-xs">
          {t.name.charAt(0)}
        </div>
        <div>
          <div className="text-sm font-bold text-choc-900">{t.name}</div>
          <div className="text-xs font-semibold text-gold-700">{t.origin}</div>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();
  const reviewsList = t.testimonials.reviews;
  const loop = [...reviewsList, ...reviewsList];

  return (
    <section id="testimonials" className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-cream-50 to-cream-100/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center max-w-2xl mx-auto`}>
          <span className="section-badge">{t.testimonials.badge}</span>
          <h2 className="section-heading">{t.testimonials.title}</h2>
          <p className="section-sub">{t.testimonials.subtitle}</p>
        </div>
      </div>

      {/* Scrolling Marquee */}
      <div className="relative mt-12 marquee-wrap">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-cream-50 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-cream-50 to-transparent" />
        <div className="flex w-max marquee-inner animate-marquee">
          {loop.map((item, i) => (
            <Card key={`${item.name}-${i}`} t={item} />
          ))}
        </div>
      </div>

      {/* Grid View */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviewsList.slice(0, 3).map((item, i) => (
          <div key={`grid-${item.name}-${i}`} className="w-full">
            <Card t={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
