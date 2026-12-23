import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles, Flame, Heart, ArrowRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { useLanguage } from '@/hooks/useLanguage';

export default function WaffleCraftVideo() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const videoT = t.video || {
    badge: 'Made Fresh To Order',
    heading: 'Watch Our Golden Waffles Come to Life',
    sub: 'Steaming hot batter baked on the iron, topped with fresh strawberries, handcrafted vanilla gelato, and rich warm chocolate drizzle.',
    badgeMadeFresh: 'Made Fresh To Order',
    badgeFreshStrawberries: '🍓 Fresh Strawberries & Gelato',
    pauseVideo: 'Pause video',
    playVideo: 'Play video',
    unmuteVideo: 'Unmute video',
    muteVideo: 'Mute video',
    caption: 'Belgian Waffle with Fresh Strawberries, Artisan Vanilla Gelato & Warm Chocolate Sauce',
    customerFavorite: 'Customer Favorite',
    hotOffIron: 'Hot Off The Iron',
    cardDesc: 'Every waffle, crepe, and pancake is baked fresh right when you order. Pair it with your choice of gelato scoops, Belgian chocolate, caramel or zesty lemon sauce.',
    highlights: [
      { title: 'Belgian Waffles', desc: 'Crispy edges, fluffy center, warm chocolate & strawberries' },
      { title: 'French Crepes', desc: 'Folded with gelato, berries, lemon sugar or Nutella' },
      { title: 'Fluffy Pancakes', desc: 'Stacked high with maple syrup, whipped cream & gelato' },
    ],
    orderButton: 'Order Waffles & Sweet Crepes',
  };

  return (
    <section id="waffle-video" className="relative py-14 sm:py-20 bg-cream-50 overflow-hidden border-t border-gold-400/20">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 -left-20 h-80 w-80 rounded-full bg-gold-300/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-20 h-80 w-80 rounded-full bg-rose-300/20 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center max-w-2xl mx-auto mb-10`}>
          <span className="section-badge">
            <Flame className="h-3.5 w-3.5 text-gold-600" />
            {videoT.badge}
          </span>
          <h2 className="section-heading mt-2">
            {videoT.heading}
          </h2>
          <p className="section-sub text-sm sm:text-base">
            {videoT.sub}
          </p>
        </div>

        {/* Video Player & Info Card Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Main Video Box */}
          <div className="lg:col-span-8 relative rounded-3xl overflow-hidden border border-gold-400/30 bg-choc-900 shadow-2xl group">
            <div className="relative aspect-video w-full overflow-hidden bg-choc-900">
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                controls 
                preload="metadata"
                poster="/resources/images/waffle_strawberry.jpg"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              >
                {/* Local Video Resource from public/resources */}
                <source src="/resources/Waffle_with_strawberries.mp4" type="video/mp4" />
                Your browser does not support HTML5 video playback.
              </video>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-choc-900/80 via-transparent to-choc-900/20 pointer-events-none" />

              {/* Video Floating Badges */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none z-10">
                <span className="rounded-full bg-choc-900/85 backdrop-blur-md px-3 py-1 text-xs font-bold text-gold-300 border border-gold-400/30 shadow-md flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-gold-400" />
                  {videoT.badgeMadeFresh}
                </span>
                <span className="hidden sm:inline-flex rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-choc-900 shadow-md">
                  {videoT.badgeFreshStrawberries}
                </span>
              </div>

              {/* Video Player Floating Controls */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10">
                <button
                  onClick={togglePlay}
                  aria-label={isPlaying ? videoT.pauseVideo : videoT.playVideo}
                  className="grid h-10 w-10 place-items-center rounded-full bg-choc-900/80 backdrop-blur-md text-cream-50 hover:bg-gold-400 hover:text-choc-900 transition-all shadow-lg border border-white/20"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
                </button>

                <button
                  onClick={toggleMute}
                  aria-label={isMuted ? videoT.unmuteVideo : videoT.muteVideo}
                  className="grid h-10 w-10 place-items-center rounded-full bg-choc-900/80 backdrop-blur-md text-cream-50 hover:bg-gold-400 hover:text-choc-900 transition-all shadow-lg border border-white/20"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-4 left-4 right-20 pointer-events-none z-10">
                <p className="text-xs sm:text-sm font-semibold text-cream-100 drop-shadow-md">
                  {videoT.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Side Highlights Card */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-5 h-full">
            <div className="card p-6 border-gold-400/30 bg-white/90 shadow-md">
              <div className="flex items-center gap-2 text-gold-600 font-bold text-xs uppercase tracking-wider">
                <Heart className="h-4 w-4 fill-gold-400 text-gold-500" />
                {videoT.customerFavorite}
              </div>
              <h3 className="font-serif text-2xl font-bold text-choc-900 mt-2">
                {videoT.hotOffIron}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-choc-700/80 leading-relaxed font-medium">
                {videoT.cardDesc}
              </p>

              <div className="mt-5 space-y-3 pt-4 border-t border-gold-400/15">
                {videoT.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-400/20 text-gold-700 text-xs font-bold">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-choc-900">{item.title}</h4>
                      <p className="text-[11px] text-choc-700/70">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={scrollToMenu}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-3 text-xs sm:text-sm font-bold text-choc-900 shadow-md hover:shadow-lg transition-all group"
              >
                <span>{videoT.orderButton}</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
