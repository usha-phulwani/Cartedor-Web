import React, { useState } from 'react';
import { Sparkles, ArrowRight, Heart, GlassWater, Check } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useReveal } from '@/hooks/useReveal';

export default function FeaturedDrinks() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [orderedItem, setOrderedItem] = useState<string | null>(null);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOrder = (title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setOrderedItem(title);
    setTimeout(() => {
      setOrderedItem(null);
    }, 2800);
  };

  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="featured" className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-cream-50 via-cream-100/60 to-cream-50">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 -left-20 h-80 w-80 rounded-full bg-gold-300/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 h-80 w-80 rounded-full bg-rose-300/20 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center max-w-2xl mx-auto`}>
          <span className="section-badge">
            <Sparkles className="h-3.5 w-3.5 text-gold-500" />
            {t.featured.badge}
          </span>
          <h2 className="section-heading mt-3">{t.featured.title}</h2>
          <p className="section-sub">{t.featured.subtitle}</p>
        </div>

        {/* Floating Toast Notification when user selects an item */}
        {orderedItem && (
          <div className="fixed bottom-6 right-6 z-50 animate-bounce">
            <div className="rounded-2xl border border-gold-400/30 bg-choc-900 text-cream-50 px-5 py-3 shadow-2xl flex items-center gap-3">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-gold-400 text-choc-900 font-bold">
                <Check className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gold-300 uppercase tracking-wider">Added to wishlist</p>
                <p className="text-sm font-medium">{orderedItem}</p>
              </div>
            </div>
          </div>
        )}

        {/* Featured Drinks Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {t.featured.items.map((drink) => {
            const isFav = !!favorites[drink.id];
            return (
              <div
                key={drink.id}
                className="group relative rounded-3xl border border-gold-400/25 bg-white p-4 shadow-sm hover:shadow-xl hover:border-gold-400/60 transition-all duration-500 flex flex-col justify-between overflow-hidden cursor-pointer"
                onClick={() => scrollToMenu()}
              >
                <div>
                  {/* Image Container with Smooth Zoom Effect */}
                  <div className="relative aspect-[4/3] sm:aspect-square w-full overflow-hidden rounded-2xl bg-cream-100">
                    <img
                      src={drink.image}
                      alt={drink.title}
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
                    <div className="absolute inset-0 bg-gradient-to-t from-choc-900/60 via-choc-900/10 to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-300" />

                    {/* Price Tag Pill */}
                    <div className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-xs sm:text-sm font-bold text-choc-900 shadow-md border border-gold-400/20">
                      {drink.price}
                    </div>

                    {/* Favorite Button */}
                    <button
                      onClick={(e) => toggleFavorite(drink.id, e)}
                      aria-label="Save to favorites"
                      className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 backdrop-blur-md text-choc-700 hover:text-rose-500 shadow-md transition-transform active:scale-90"
                    >
                      <Heart className={`h-4 w-4 transition-colors ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>

                    {/* Tag Badges Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                      {drink.tags.map(tag => (
                        <span key={tag} className="rounded-md bg-choc-900/80 backdrop-blur-sm px-2 py-0.5 text-[10px] font-semibold text-gold-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Text Content & Description */}
                  <div className="mt-4 px-1">
                    <h3 className="font-serif text-xl font-bold text-choc-900 group-hover:text-gold-600 transition-colors">
                      {drink.title}
                    </h3>
                    
                    {/* Micro-interaction: description reveals or highlights clearly on hover */}
                    <p className="mt-2 text-xs sm:text-sm text-choc-700/80 leading-relaxed transition-all duration-300 group-hover:text-choc-900">
                      {drink.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Action Line */}
                <div className="mt-5 pt-3 border-t border-gold-400/15 flex items-center justify-between px-1">
                  <span className="text-xs font-semibold text-gold-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    <GlassWater className="h-3.5 w-3.5" />
                    Served Cold Over Ice
                  </span>
                  
                  <button
                    onClick={(e) => handleOrder(drink.title, e)}
                    className="inline-flex items-center gap-1 rounded-full bg-gold-400/15 hover:bg-gold-400 px-3 py-1.5 text-xs font-semibold text-choc-900 hover:text-choc-900 transition-colors"
                  >
                    Select
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* View Full Menu Call to Action */}
        <div className="mt-12 text-center">
          <button
            onClick={scrollToMenu}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-white px-7 py-3 text-sm font-semibold text-choc-900 shadow-sm hover:border-gold-400 hover:bg-gold-400/10 hover:shadow-md transition-all group"
          >
            {t.featured.viewAll}
            <ArrowRight className="h-4 w-4 text-gold-500 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
