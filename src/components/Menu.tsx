import { useState, useMemo } from 'react';
import { Sparkles, Leaf, Cookie, Star, Coffee, Wine, Plus, Search, Croissant, CakeSlice, Sandwich, GlassWater } from 'lucide-react';
import { type BadgeVariant } from '@/data/menu';
import { useLanguage } from '@/hooks/useLanguage';
import { useReveal } from '@/hooks/useReveal';

const categoryIcons: Record<string, typeof Croissant> = {
  irresistibles: Croissant,
  cakes: CakeSlice,
  sandwiches: Sandwich,
  coffee: Coffee,
  cold: GlassWater,
  bar: Wine,
};

const badgeMap: Record<BadgeVariant, { defaultLabel: string; cls: string; Icon: typeof Leaf }> = {
  veg:         { defaultLabel: 'Veg',          cls: 'text-sage-700 bg-sage-100/90', Icon: Leaf },
  vegan:       { defaultLabel: 'Vegan',        cls: 'text-sage-700 bg-sage-100/90', Icon: Leaf },
  nuts:        { defaultLabel: 'Contains Nuts',cls: 'text-choc-900 bg-choc-100/80', Icon: Cookie },
  signature:   { defaultLabel: 'Signature',    cls: 'text-gold-700 bg-gold-400/20 font-bold', Icon: Sparkles },
  popular:     { defaultLabel: 'Popular',      cls: 'text-rose-700 bg-rose-100/90 font-semibold', Icon: Star },
  alcoholic:   { defaultLabel: '18+',          cls: 'text-choc-900 bg-choc-200/80', Icon: Wine },
  'available-till': { defaultLabel: 'Till 16:00', cls: 'text-choc-700 bg-choc-100/80', Icon: Coffee },
};

function Badges({ badges }: { badges?: BadgeVariant[] }) {
  const { t } = useLanguage();
  if (!badges?.length) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {badges.map(b => {
        const { defaultLabel, cls, Icon } = badgeMap[b] || badgeMap.popular;
        let translatedLabel = defaultLabel;
        if (b === 'signature') translatedLabel = t.menu.badges.signature;
        if (b === 'popular') translatedLabel = t.menu.badges.popular;
        if (b === 'vegan') translatedLabel = t.menu.badges.vegan;
        if (b === 'veg') translatedLabel = t.menu.badges.veg;
        if (b === 'nuts') translatedLabel = t.menu.badges.nuts;
        if (b === 'alcoholic') translatedLabel = t.menu.badges.alcoholic;

        return (
          <span key={b} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-wider ${cls}`}>
            <Icon className="h-3 w-3" />{translatedLabel}
          </span>
        );
      })}
    </div>
  );
}

function ItemRow({ item, index }: { item: { name: string; price: string; note?: string; badges?: BadgeVariant[] }; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group flex items-start justify-between gap-4 rounded-xl px-3 py-3 hover:bg-gold-400/10 transition-colors`}
      style={{ transitionDelay: `${(index % 6) * 35}ms` }}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 flex-wrap">
          <h4 className="font-semibold text-choc-900 text-sm sm:text-base group-hover:text-gold-600 transition-colors">{item.name}</h4>
          {item.note && <span className="text-xs text-choc-700/70">· {item.note}</span>}
        </div>
        {item.badges && item.badges.length > 0 && <div className="mt-1.5"><Badges badges={item.badges} /></div>}
      </div>
      <span className="price-pill shrink-0 font-bold">{item.price}</span>
    </div>
  );
}

export default function Menu() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState('irresistibles');
  const [searchQuery, setSearchQuery] = useState('');
  const { ref, visible } = useReveal<HTMLDivElement>();

  const categoryKeys = ['irresistibles', 'cakes', 'sandwiches', 'coffee', 'cold', 'bar'];

  // Retrieve current translated category
  const activeCategory = t.menu.categories[activeId] || t.menu.categories.irresistibles;

  // Search filtering logic
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return activeCategory.sections;
    const q = searchQuery.toLowerCase();

    return activeCategory.sections
      .map(sec => ({
        ...sec,
        items: sec.items.filter(it => it.name.toLowerCase().includes(q) || (it.note && it.note.toLowerCase().includes(q))),
      }))
      .filter(sec => sec.items.length > 0);
  }, [searchQuery, activeCategory]);

  return (
    <section id="menu" className="relative py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center max-w-2xl mx-auto`}>
          <span className="section-badge">{t.menu.badge}</span>
          <h2 className="section-heading">{t.menu.title}</h2>
          <p className="section-sub">{t.menu.subtitle}</p>
        </div>

        {/* Search Input Bar */}
        <div className="mt-8 max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-choc-700/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={t.menu.searchPlaceholder}
              className="w-full rounded-full border border-gold-400/30 bg-cream-50 pl-11 pr-4 py-2.5 text-sm text-choc-900 placeholder-choc-700/50 focus:border-gold-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400/20 transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-choc-700/60 hover:text-choc-900"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 -mx-4 px-4 overflow-x-auto no-scrollbar">
          <div className="flex justify-start sm:justify-center gap-2 min-w-min pb-2">
            {categoryKeys.map(catKey => {
              const catData = t.menu.categories[catKey];
              if (!catData) return null;
              const Icon = categoryIcons[catKey] || Sparkles;
              const isActive = catKey === activeId;

              return (
                <button
                  key={catKey}
                  onClick={() => {
                    setActiveId(catKey);
                    setSearchQuery('');
                  }}
                  className={`relative inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-gold-400 to-gold-500 text-choc-900 shadow-md shadow-gold-400/30 ring-2 ring-gold-400/20'
                      : 'text-choc-700/80 hover:text-gold-600 hover:bg-gold-400/10 bg-cream-50 border border-gold-400/20'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{catData.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Callout Notice */}
        {activeCategory.callout && (
          <div className="mt-8 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-rose-300/50 bg-rose-100/70 px-5 py-3 text-sm font-semibold text-rose-800 text-center shadow-xs">
              <Sparkles className="h-4 w-4 shrink-0 text-rose-600" />
              <span>{activeCategory.callout}</span>
            </div>
          </div>
        )}

        {/* Menu Items Sections Grid */}
        <div key={activeId} className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {filteredSections.map((sub, i) => (
            <div key={(sub.heading || '') + i} className="rounded-2xl border border-gold-400/20 bg-cream-50/50 p-5 shadow-xs">
              {sub.heading && (
                <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-choc-900 mb-3 border-b border-gold-400/15 pb-2">
                  <Sparkles className="h-4 w-4 text-gold-500" />
                  <span>{sub.heading}</span>
                </h3>
              )}
              {sub.note && <p className="text-xs font-medium text-choc-700/70 mb-3">{sub.note}</p>}
              <div className="divide-y divide-gold-400/10">
                {sub.items.map((it, idx) => (
                  <ItemRow key={it.name + idx} item={it} index={i * 10 + idx} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Extras & Add-ons */}
        {activeCategory.extras && activeCategory.extras.length > 0 && (
          <div className="mt-10 rounded-3xl border border-gold-400/25 bg-gradient-to-br from-cream-100/80 to-cream-50 p-6 shadow-sm">
            <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-choc-900">
              <Plus className="h-4 w-4 text-gold-600" />
              <span>{t.menu.extrasTitle}</span>
            </h3>
            {activeCategory.extrasNote && (
              <p className="mt-1 text-xs font-semibold text-gold-700">{activeCategory.extrasNote}</p>
            )}
            <div className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-2">
              {activeCategory.extras.map((it, i) => (
                <div key={it.name + i} className="flex justify-between items-center py-2 px-3 rounded-lg hover:bg-gold-400/10">
                  <span className="text-xs sm:text-sm font-medium text-choc-900">{it.name}</span>
                  <span className="price-pill text-xs">{it.price}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
