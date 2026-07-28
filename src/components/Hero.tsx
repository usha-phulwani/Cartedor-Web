import { Star, ChevronDown, ArrowRight, Award } from 'lucide-react';

export default function Hero() {
  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-cream-100 via-cream-50 to-cream-100 dark:from-choc-900 dark:via-[#1C1208] dark:to-choc-900" />
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-sage-300/40 blur-3xl dark:bg-sage-700/20" />
        <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-rose-300/40 blur-3xl dark:bg-rose-700/20" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-gold-300/30 blur-3xl dark:bg-gold-500/10" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 w-full grid lg:grid-cols-2 gap-10 lg:gap-8 items-center">
        <div className="text-center lg:text-left">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-choc-700 dark:text-gold-300 animate-fade-up">
              <Award className="h-4 w-4 text-gold-500" />
              Tripadvisor Travelers' Choice
              <span className="flex items-center gap-0.5 text-gold-500">
                <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
                <span className="font-semibold">4.7</span>
              </span>
            </span>
          </div>

          <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-choc-900 dark:text-cream-50 animate-fade-up" style={{ animationDelay: '0.08s', opacity: 0 }}>
            The Best <span className="italic text-gold-500">Ice Cream</span>,
            <br className="hidden sm:block" /> Desserts &amp; Coffee in
            <br className="hidden sm:block" /> Puerto Del Carmen
          </h1>

          <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-choc-700/70 dark:text-cream-100/70 leading-relaxed animate-fade-up" style={{ animationDelay: '0.16s', opacity: 0 }}>
            Enjoy good vibes, great coffee, and delicious ice cream on the main tourist strip.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 justify-center lg:justify-start animate-fade-up" style={{ animationDelay: '0.24s', opacity: 0 }}>
            <button onClick={() => go('#menu')} className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-7 py-3.5 text-sm font-semibold text-choc-900 shadow-lg shadow-gold-400/30 hover:shadow-xl hover:shadow-gold-400/40 hover:-translate-y-0.5 transition-all">
              Explore Our Menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button onClick={() => go('#location')} className="inline-flex items-center gap-2 rounded-full border border-choc-700/20 dark:border-cream-100/20 px-7 py-3.5 text-sm font-semibold text-choc-700 dark:text-cream-100 hover:border-gold-400 hover:text-gold-500 transition-colors">
              Find Us
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 animate-fade-up" style={{ animationDelay: '0.32s', opacity: 0 }}>
            {[
              { v: 'Since 2022', l: 'On the strip' },
              { v: '4.7', l: 'Tripadvisor' },
              { v: '6', l: 'Menu sections' },
            ].map(s => (
              <div key={s.l} className="text-center lg:text-left">
                <div className="font-serif text-xl sm:text-2xl font-bold text-gold-500">{s.v}</div>
                <div className="text-xs uppercase tracking-wider text-choc-700/60 dark:text-cream-100/60">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative hidden lg:block animate-fade-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
          <div className="relative aspect-square max-w-lg mx-auto">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-gold-400/40 animate-spin-slow" />
            <div className="absolute inset-6 rounded-full border border-gold-400/20" />
            <div className="absolute inset-10 rounded-full overflow-hidden shadow-2xl shadow-choc-900/20 ring-4 ring-gold-400/30">
              <img src="https://images.pexels.com/photos/13625369/pexels-photo-13625369.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Gelato scoops" className="h-full w-full object-cover" loading="eager" />
            </div>
            <div className="absolute -top-2 right-6 rounded-2xl glass border border-gold-400/30 px-4 py-3 shadow-lg animate-float">
              <div className="text-2xl">🍦</div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-choc-700 dark:text-cream-100">Fresh Daily</div>
            </div>
            <div className="absolute bottom-4 -left-4 rounded-2xl glass border border-gold-400/30 px-4 py-3 shadow-lg animate-float" style={{ animationDelay: '1.5s' }}>
              <div className="text-2xl">☕</div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-choc-700 dark:text-cream-100">Barraquito</div>
            </div>
            <div className="absolute top-1/2 -right-6 rounded-2xl glass border border-gold-400/30 px-4 py-3 shadow-lg animate-float" style={{ animationDelay: '0.8s' }}>
              <div className="text-2xl">🧇</div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-choc-700 dark:text-cream-100">Made to order</div>
            </div>
          </div>
        </div>
      </div>

      <button onClick={() => go('#menu')} aria-label="Scroll to menu" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-choc-700/50 dark:text-cream-100/50 hover:text-gold-500 transition-colors animate-bounce">
        <ChevronDown className="h-6 w-6" />
      </button>
    </section>
  );
}
