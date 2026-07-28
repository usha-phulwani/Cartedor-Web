import { IceCream2, MapPin, Clock, Instagram, Mail, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact & Location', href: '#location' },
];

export default function Footer() {
  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative border-t border-gold-400/20 bg-cream-100/60 dark:bg-choc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 shadow-md"><IceCream2 className="h-5 w-5 text-choc-900" /></span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-lg font-bold text-choc-900 dark:text-cream-50">Carte D'Or</span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-gold-500 font-medium">Café Scoops</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-choc-700/70 dark:text-cream-100/70 leading-relaxed max-w-xs">
              Gelateria on the Puerto Del Carmen strip since 2022. Ice cream, desserts, coffee & more —
              made with love by Yogini & Anil.
            </p>
            <a href="https://instagram.com/gelateracartedorlanzarote" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-rose-700 dark:text-rose-300 hover:text-gold-500 transition-colors">
              <Instagram className="h-4 w-4" />@gelateracartedorlanzarote
            </a>
          </div>

          <div>
            <h4 className="font-serif text-base font-bold text-choc-900 dark:text-cream-50">Explore</h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map(l => (
                <li key={l.href}>
                  <button onClick={() => go(l.href)} className="text-sm text-choc-700/70 dark:text-cream-100/70 hover:text-gold-500 transition-colors">{l.label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-bold text-choc-900 dark:text-cream-50">Visit</h4>
            <div className="mt-4 space-y-3 text-sm text-choc-700/80 dark:text-cream-100/80">
              <p className="flex items-start gap-2"><MapPin className="h-4 w-4 shrink-0 text-gold-500 mt-0.5" /><span>Avenida de Las Playas, Aptos Cabrera L-1, 35510 Puerto Del Carmen, Lanzarote</span></p>
              <p className="flex items-start gap-2"><Clock className="h-4 w-4 shrink-0 text-gold-500 mt-0.5" /><span>Mon–Sat: 9:30 AM – 10:00 PM · Sun: Open in summer</span></p>
              <a href="mailto:gelateriascoops@gmail.com" className="flex items-start gap-2 hover:text-gold-500 transition-colors"><Mail className="h-4 w-4 shrink-0 text-gold-500 mt-0.5" /><span>gelateriascoops@gmail.com</span></a>
              <a href="tel:+34928322270" className="flex items-start gap-2 hover:text-gold-500 transition-colors"><Phone className="h-4 w-4 shrink-0 text-gold-500 mt-0.5" /><span>0034 928 322 270</span></a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gold-400/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-choc-700/60 dark:text-cream-100/60">
          <p>© {new Date().getFullYear()} Gelateria Carte D'Or Café Scoops. All rights reserved.</p>
          <p>Puerto Del Carmen · Lanzarote · Canary Islands</p>
        </div>
      </div>
    </footer>
  );
}
