import { LanguageProvider } from '@/context/LanguageContext';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WaffleCraftVideo from '@/components/WaffleCraftVideo';
import ShowcaseSlider from '@/components/ShowcaseSlider';
import FeaturedDrinks from '@/components/FeaturedDrinks';
import Menu from '@/components/Menu';
import Testimonials from '@/components/Testimonials';
import Location from '@/components/Location';
import ReviewVideoSlideshow from '@/components/ReviewVideoSlideshow';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-cream-50 text-choc-900 selection:bg-gold-400 selection:text-choc-900">
        {/* 1. Sticky Navbar */}
        <Navbar />

        <main>
          {/* 2. Hero Section */}
          <Hero />

          {/* 3. Waffle Crafting Video Feature */}
          <WaffleCraftVideo />

          {/* 4. Continuous Showcase Slider (Right to Left Marquee Carousel) */}
          <ShowcaseSlider />

          {/* 5. Featured Drinks & Treats Grid */}
          <FeaturedDrinks />

          {/* 6. Full Tabbed Menu */}
          <Menu />

          {/* 7. Testimonials */}
          <Testimonials />
          {/* 8. Continuous Stacking Review Photos Reel */}
          <ReviewVideoSlideshow />

          {/* 9. Location & Contact */}
          <Location />

          
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </LanguageProvider>
  );
}
