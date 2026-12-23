import { IceCream2, MapPin, Clock, Instagram, Mail, Phone } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export default function Footer() {
  const { t } = useLanguage();

  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.featured, href: '#featured' },
    { label: t.nav.menu, href: '#menu' },
    { label: t.nav.testimonials, href: '#testimonials' },
    { label: t.nav.location, href: '#location' },
  ];

  return (
    <footer className="relative border-t border-gold-400/25 bg-cream-100/90 text-choc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 shadow-md">
                <IceCream2 className="h-5 w-5 text-choc-900" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-lg font-bold text-choc-900">Carte D'Or</span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-gold-600 font-semibold">Café Scoops</span>
              </span>
            </div>

            <p className="mt-4 text-sm text-choc-700/90 leading-relaxed max-w-xs font-medium">
              {t.footer.description}
            </p>

            <a
              href="https://instagram.com/gelateriacartedorlanzarote"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-rose-700 hover:text-gold-600 transition-colors"
            >
              <Instagram className="h-4 w-4" />
              @gelateriacartedorlanzarote
            </a>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-serif text-base font-bold text-choc-900">{t.footer.exploreTitle}</h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map(l => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className="text-sm font-medium text-choc-700 hover:text-gold-600 transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit Information */}
          <div>
            <h4 className="font-serif text-base font-bold text-choc-900">{t.footer.visitTitle}</h4>
            <div className="mt-4 space-y-3 text-sm text-choc-800 font-medium">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-gold-600 mt-0.5" />
                <span>Avenida de Las Playas, Aptos Cabrera L-1, 35510 Puerto Del Carmen, Lanzarote</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="h-4 w-4 shrink-0 text-gold-600 mt-0.5" />
                <span>Mon–Sat: 9:30 AM – 10:00 PM · Sun: Open in summer</span>
              </p>
              <a
                href={`mailto:${t.location.email}`}
                className="flex items-center gap-2 hover:text-gold-600 transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-gold-600" />
                <span>{t.location.email}</span>
              </a>
              <a
                href={`tel:${t.location.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 hover:text-gold-600 transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold-600" />
                <span>{t.location.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="mt-12 pt-6 border-t border-gold-400/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-choc-700/70">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <p>{t.footer.locationNote}</p>
        </div>
      </div>
    </footer>
  );
}
