import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import Testimonials from '@/components/Testimonials';
import Location from '@/components/Location';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream-50 dark:bg-[#1C1208] text-choc-900 dark:text-cream-50">
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
