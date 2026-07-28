import { Star, Quote } from 'lucide-react';
import { testimonials, type Testimonial } from '@/data/menu';
import { useReveal } from '@/hooks/useReveal';

const keywords = [
  '5-star service from owners Yogini and Anil',
  'velvety smooth gelatos',
  'unreal hot toasties',
  'impeccable cleanliness',
  'spotlessly clean',
  'Tripadvisor Travelers\' Choice',
];

function highlight(text: string) {
  let out = text;
  for (const k of keywords) {
    out = out.split(k).join(`<mark class="rounded bg-gold-400/25 px-1 text-gold-600 dark:text-gold-300">${k}</mark>`);
  }
  return out;
}

function Card({ t }: { t: Testimonial }) {
  return (
    <figure className="relative w-[320px] sm:w-[380px] shrink-0 rounded-3xl border border-gold-400/20 bg-white dark:bg-choc-900/60 p-6 shadow-sm mx-3">
      <Quote className="absolute top-5 right-5 h-8 w-8 text-gold-400/30" />
      <div className="flex items-center gap-0.5 text-gold-400">
        {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-gold-400" />)}
      </div>
      <blockquote className="mt-3 text-sm leading-relaxed text-choc-700/80 dark:text-cream-100/80" dangerouslySetInnerHTML={{ __html: highlight(t.text) }} />
      <figcaption className="mt-4 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 font-serif font-bold text-choc-900">
          {t.name.charAt(0)}
        </div>
        <div>
          <div className="text-sm font-semibold text-choc-900 dark:text-cream-50">{t.name}</div>
          <div className="text-xs text-choc-700/60 dark:text-cream-100/60">{t.origin}</div>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const loop = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cream-100/60 to-cream-50 dark:from-choc-900 dark:to-[#1C1208]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center max-w-2xl mx-auto`}>
          <span className="section-badge">Guest Love</span>
          <h2 className="section-heading">Loved by travellers worldwide</h2>
          <p className="section-sub">
            Over 2,000 reviews and a 4.7 average on Tripadvisor. Here's what our guests say after a scoop (or three).
          </p>
        </div>
      </div>

      <div className="relative mt-12 marquee-wrap">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-cream-50 dark:from-[#1C1208] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-cream-50 dark:from-[#1C1208] to-transparent" />
        <div className="flex w-max marquee-inner animate-marquee">
          {loop.map((t, i) => <Card key={`${t.name}-${i}`} t={t} />)}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.slice(0, 3).map(t => <Card key={`grid-${t.name}`} t={t} />)}
      </div>
    </section>
  );
}
