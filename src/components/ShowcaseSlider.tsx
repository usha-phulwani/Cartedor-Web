import React, { useState } from 'react';
import { Heart, Check, ChevronRight, GlassWater } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useReveal } from '@/hooks/useReveal';
import { SHOWCASE_ITEMS } from '@/data/showcase';

export default function ShowcaseSlider() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [addedItem, setAddedItem] = useState<string | null>(null);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelect = (title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setAddedItem(title);
    setTimeout(() => {
      setAddedItem(null);
    }, 2800);
  };

  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const showcaseItems = t.showcase?.items || SHOWCASE_ITEMS;
  // Double array for continuous seamless infinite loop
  const loopItems = [...showcaseItems, ...showcaseItems];

  return (
    <section id="showcase-slider" className="relative py-16 sm:py-24 bg-gradient-to-b from-cream-100/80 via-cream-50 to-cream-100/80 overflow-hidden border-y border-gold-400/20">
      {/* Background Ambiance Glows */}
      <div className="absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-purple-300/20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-24 h-72 w-72 rounded-full bg-gold-300/20 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center max-w-3xl mx-auto`}>
                    
          <h2 className="section-heading mt-2">
            {t.showcase.heading}
          </h2>
          
        </div>
      </div>

      {/* Floating Notification */}
      {addedItem && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div className="rounded-2xl border border-gold-400/30 bg-choc-900 text-cream-50 px-5 py-3 shadow-2xl flex items-center gap-3">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-gold-400 text-choc-900 font-bold">
              <Check className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gold-300 uppercase tracking-wider">{t.showcase.wishlistAdded}</p>
              <p className="text-sm font-medium">{addedItem}</p>
            </div>
          </div>
        </div>
      )}

      {/* Single Continuous Horizontal Slider (Right to Left Marquee) */}
      <div className="relative mt-10 marquee-wrap">
        {/* Soft edge gradients */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-20 w-12 sm:w-28 bg-gradient-to-r from-cream-100 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-20 w-12 sm:w-28 bg-gradient-to-l from-cream-100 to-transparent" />

        <div
          className="flex w-max marquee-inner animate-marquee"
          style={{ animationDuration: '45s' }}
        >
          {loopItems.map((item, idx) => {
            const isFav = !!favorites[`${item.id}-${idx}`];
            return (
              <div
                key={`${item.id}-${idx}`}
                onClick={scrollToMenu}
                className="group relative w-[280px] sm:w-[320px] shrink-0 mx-3.5 rounded-3xl border border-gold-400/25 bg-white p-4 shadow-sm hover:shadow-2xl hover:border-gold-400/60 transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Image Container with Zoom */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-cream-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="eager"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        target.onerror = null;
                        if (!target.src.includes('waffle_strawberry')) {
                          target.src = '/resources/images/waffle-strawberry.png';
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-choc-900/60 via-transparent to-transparent opacity-30 group-hover:opacity-10 transition-opacity" />

                    {/* Badge Pill */}
                    <span className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold shadow-md ${item.badgeBg || 'bg-gold-400 text-choc-900'}`}>
                      {item.badge}
                    </span>

                    {/* Price Pill */}
                    <span className="absolute bottom-3 right-3 rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-xs font-bold text-choc-900 shadow-md border border-gold-400/20">
                      {item.price}
                    </span>

                    {/* Favorite Heart Button */}
                    <button
                      onClick={(e) => toggleFavorite(`${item.id}-${idx}`, e)}
                      aria-label="Save item"
                      className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 backdrop-blur-md text-choc-700 hover:text-rose-500 shadow-sm transition-transform active:scale-90"
                    >
                      <Heart className={`h-4 w-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="mt-3.5 px-0.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gold-600">{item.category}</span>
                    <h3 className="font-serif text-base font-bold text-choc-900 group-hover:text-gold-600 transition-colors line-clamp-1 mt-0.5">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-choc-700/80 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Card Action Line */}
                <div className="mt-4 pt-2.5 border-t border-gold-400/15 flex items-center justify-between px-0.5 text-xs">
                  <span className="font-semibold text-gold-700 inline-flex items-center gap-1 text-[11px]">
                    <GlassWater className="h-3 w-3 text-gold-500" />
                    {t.showcase.freshlyPrepared}
                  </span>
                  <button
                    onClick={(e) => handleSelect(item.title, e)}
                    className="inline-flex items-center gap-1 rounded-full bg-gold-400/15 group-hover:bg-gold-400 px-3 py-1 text-xs font-bold text-choc-900 transition-colors"
                  >
                    {t.showcase.select}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA to view menu */}
      <div className="mt-8 text-center">
        <button
          onClick={scrollToMenu}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-choc-900 hover:text-gold-600 transition-colors"
        >
          <span>{t.featured.viewAll}</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
