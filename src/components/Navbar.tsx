import { useEffect, useState } from 'react';
import { Menu as MenuIcon, X, Sun, Moon, IceCream2 } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact & Location', href: '#location' },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-[0_8px_30px_rgba(42,26,10,0.10)] py-2.5' : 'py-4'}`}>
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between">
        <button onClick={() => go('#home')} className="flex items-center gap-2.5 group" aria-label="Carte D'Or home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 shadow-md shadow-gold-400/30 transition-transform group-hover:scale-105">
            <IceCream2 className="h-5 w-5 text-choc-900" strokeWidth={2.2} />
          </span>
          <span className="flex flex-col leading-none text-left">
            <span className="font-serif text-lg font-bold text-choc-900 dark:text-cream-50">Carte D'Or</span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-gold-500 font-medium">Café Scoops</span>
          </span>
        </button>

        <ul className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <li key={l.href}>
              <button onClick={() => go(l.href)} className="relative px-4 py-2 text-sm font-medium text-choc-700/80 dark:text-cream-100/80 hover:text-gold-500 dark:hover:text-gold-300 transition-colors group">
                {l.label}
                <span className="absolute left-4 right-4 -bottom-0.5 h-px bg-gold-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={toggle} aria-label="Toggle dark mode" className="relative h-10 w-10 grid place-items-center rounded-full border border-gold-400/30 bg-cream-50/60 dark:bg-choc-900/60 hover:border-gold-400 transition-colors overflow-hidden">
            <Sun className={`absolute h-5 w-5 text-gold-500 transition-all duration-500 ${theme === 'dark' ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'}`} />
            <Moon className={`absolute h-5 w-5 text-gold-300 transition-all duration-500 ${theme === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'}`} />
          </button>
          <button onClick={() => setOpen(o => !o)} aria-label="Toggle menu" className="md:hidden h-10 w-10 grid place-items-center rounded-full border border-gold-400/30 bg-cream-50/60 dark:bg-choc-900/60">
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
        <ul className="glass mx-4 mt-2 rounded-2xl border border-gold-400/20 p-2 flex flex-col gap-1">
          {links.map(l => (
            <li key={l.href}>
              <button onClick={() => go(l.href)} className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-choc-700 dark:text-cream-100 hover:bg-gold-400/10 hover:text-gold-500 transition-colors">
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
