import { useState } from 'react';
import { Sparkles, Leaf, Wheat, Cookie, Star, Coffee, Wine, Plus } from 'lucide-react';
import { menuCategories, type MenuCategory, type LineItem, type BadgeVariant } from '@/data/menu';
import { useReveal } from '@/hooks/useReveal';

const badgeMap: Record<BadgeVariant, { label: string; cls: string; Icon: typeof Leaf }> = {
  veg:         { label: 'Veg',        cls: 'text-sage-700 bg-sage-100 dark:bg-sage-700/30 dark:text-sage-300', Icon: Leaf },
  vegan:       { label: 'Vegan',      cls: 'text-sage-700 bg-sage-100 dark:bg-sage-700/30 dark:text-sage-300', Icon: Leaf },
  nuts:        { label: 'Contains Nuts', cls: 'text-choc-700 bg-choc-100 dark:bg-choc-500/30 dark:text-choc-100', Icon: Cookie },
  signature:   { label: 'Signature',  cls: 'text-gold-600 bg-gold-400/15 dark:bg-gold-500/20 dark:text-gold-300', Icon: Sparkles },
  popular:     { label: 'Popular',     cls: 'text-rose-700 bg-rose-100 dark:bg-rose-700/30 dark:text-rose-300', Icon: Star },
  alcoholic:   { label: '18+',         cls: 'text-choc-900 bg-choc-300/40 dark:bg-choc-300/30 dark:text-choc-100', Icon: Wine },
  'available-till': { label: 'Till 16:00', cls: 'text-choc-700 bg-choc-100 dark:bg-choc-500/30 dark:text-choc-100', Icon: Coffee },
};

function Badges({ badges }: { badges?: BadgeVariant[] }) {
  if (!badges?.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {badges.map(b => {
        const { label, cls, Icon } = badgeMap[b];
        return (
          <span key={b} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cls}`}>
            <Icon className="h-3 w-3" />{label}
          </span>
        );
      })}
    </div>
  );
}

function ItemRow({ item, index }: { item: LineItem; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group flex items-start justify-between gap-4 rounded-xl px-3 py-3 hover:bg-gold-400/5 transition-colors`}
      style={{ transitionDelay: `${(index % 6) * 40}ms` }}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 flex-wrap">
          <h4 className="font-medium text-choc-900 dark:text-cream-50">{item.name}</h4>
          {item.note && <span className="text-xs text-choc-700/60 dark:text-cream-100/60">· {item.note}</span>}
        </div>
        {item.badges && item.badges.length > 0 && <div className="mt-1.5"><Badges badges={item.badges} /></div>}
      </div>
      <span className="price-pill shrink-0">{item.price}</span>
    </div>
  );
}

function SubSectionBlock({ sub, catIndex }: { sub: { heading?: string; note?: string; items: LineItem[] }; catIndex: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
      {sub.heading && (
        <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-choc-900 dark:text-cream-50 mb-2">
          {sub.heading.startsWith('★') || sub.heading.startsWith('★ ') ? <Sparkles className="h-4 w-4 text-gold-500" /> : null}
          <span>{sub.heading.replace(/^★\s*/, '')}</span>
        </h3>
      )}
      {sub.note && <p className="text-xs text-choc-700/60 dark:text-cream-100/60 mb-2">{sub.note}</p>}
      <div className="divide-y divide-gold-400/10">
        {sub.items.map((it, i) => <ItemRow key={it.name + i} item={it} index={catIndex * 10 + i} />)}
      </div>
    </div>
  );
}

function CategoryTab({ cat, active, onClick }: { cat: MenuCategory; active: boolean; onClick: () => void }) {
  const Icon = cat.icon;
  return (
    <button
      onClick={onClick}
      className={`relative inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
        active
          ? 'bg-gradient-to-r from-gold-400 to-gold-500 text-choc-900 shadow-md shadow-gold-400/30'
          : 'text-choc-700/70 dark:text-cream-100/70 hover:text-gold-500 hover:bg-gold-400/10'
      }`}
    >
      <Icon className="h-4 w-4" />
      {cat.label}
    </button>
  );
}

export default function Menu() {
  const [activeId, setActiveId] = useState(menuCategories[0].id);
  const active = menuCategories.find(c => c.id === activeId) ?? menuCategories[0];
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="menu" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center max-w-2xl mx-auto`}>
          <span className="section-badge">Our Menu</span>
          <h2 className="section-heading">Crafted fresh, every day</h2>
          <p className="section-sub">
            From slow-churned gelato and made-to-order crêpes to Canarian coffee and cold bubble teas —
            explore the full Carte D'Or menu below.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-10 -mx-4 px-4 overflow-x-auto no-scrollbar">
          <div className="flex justify-start sm:justify-center gap-2 min-w-min pb-1">
            {menuCategories.map(cat => (
              <CategoryTab key={cat.id} cat={cat} active={cat.id === activeId} onClick={() => setActiveId(cat.id)} />
            ))}
          </div>
        </div>

        {/* Callout */}
        {active.callout && (
          <div className="mt-8 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-rose-300/50 bg-rose-100/60 dark:bg-rose-700/20 px-5 py-3 text-sm font-semibold text-rose-700 dark:text-rose-300 text-center">
              <Sparkles className="h-4 w-4 shrink-0" />
              {active.callout}
            </div>
          </div>
        )}

        {/* Sections grid */}
        <div key={active.id} className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {active.sections.map((sub, i) => (
            <SubSectionBlock key={(sub.heading ?? '') + i} sub={sub} catIndex={i} />
          ))}
        </div>

        {/* Extras */}
        {active.extras && active.extras.length > 0 && (
          <div className="mt-10 rounded-3xl border border-gold-400/25 bg-gradient-to-br from-cream-100 to-cream-50 dark:from-choc-900 dark:to-choc-700 p-6">
            <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-choc-900 dark:text-cream-50">
              <Plus className="h-4 w-4 text-gold-500" /> Extras &amp; Add-ons
            </h3>
            {active.extrasNote && <p className="mt-1 text-xs text-choc-700/60 dark:text-cream-100/60">{active.extrasNote}</p>}
            <div className="mt-4 grid sm:grid-cols-2 gap-x-8 divide-y divide-gold-400/10 sm:divide-y-0">
              {active.extras.map((it, i) => <ItemRow key={it.name + i} item={it} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
