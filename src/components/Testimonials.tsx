import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-sliding loop
  useEffect(() => {
    const handle = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % TESTIMONIALS.length);
    }, 7000); // Transition every 7 seconds
    return () => clearInterval(handle);
  }, []);

  const handlePrev = () => {
    setActiveIndex(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex(prev => (prev + 1) % TESTIMONIALS.length);
  };

  const activeReview = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-[#050505] transition-colors border-t border-neutral-200 dark:border-white/5 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        
        {/* Section title header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-xs font-semibold text-blue-500 tracking-widest uppercase mb-2">RECOMMENDATIONS</span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Colleague & Client Reviews
          </h2>
          <div className="w-12 h-1 bg-blue-500 rounded-full mt-4" />
          <p className="text-neutral-500 dark:text-neutral-400 text-sm font-sans max-w-lg mt-4">
            Hear from engineering directors, designers, and founders who have collaborated with me to bring systems to life.
          </p>
        </div>

        {/* Carousel stage */}
        <div className="relative min-h-64 flex flex-col justify-between items-center text-center">
          {/* Giant decorative styling quotes marks */}
          <div className="absolute top-0 opacity-10 dark:opacity-5 text-blue-500 pointer-events-none">
            <Quote className="w-32 h-32 rotate-180" />
          </div>

          <div className="w-full z-10 px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.id}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center"
              >
                {/* Peer Quote paragraph */}
                <p className="text-lg md:text-xl font-display italic font-medium text-neutral-800 dark:text-neutral-100 leading-relaxed max-w-2xl mb-8 selection:bg-blue-500/20">
                  "{activeReview.content}"
                </p>

                {/* Rating Stars */}
                <div className="flex items-center gap-1.5 mb-6 text-amber-500">
                  {Array.from({ length: activeReview.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>

                {/* Person details with profile initials bubble */}
                <div className="flex items-center gap-3.5 text-left">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 font-display text-sm font-bold text-white flex items-center justify-center shadow-lg shadow-blue-600/10">
                    {activeReview.avatar}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-bold text-neutral-900 dark:text-white text-base">
                      {activeReview.name}
                    </span>
                    <span className="font-sans text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                      {activeReview.role} at <span className="font-semibold text-blue-500 uppercase tracking-wide text-[10px]">{activeReview.company}</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Buttons Actions */}
          <div className="flex items-center gap-4.5 mt-10 z-10">
            <button
              id="review-prev-slide"
              onClick={handlePrev}
              className="p-3 border border-neutral-200 dark:border-white/10 bg-white/70 dark:bg-[#0A0A0A]/70 text-neutral-700 dark:text-neutral-300 rounded-2xl hover:bg-neutral-100 dark:hover:bg-neutral-800 scale-100 active:scale-95 transition-all cursor-pointer shadow-xs"
              aria-label="Previous Review"
            >
              <ArrowLeft className="w-4.5 h-4.5" />
            </button>

            {/* Slider Dots indicators */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  id={`review-indicator-${i}`}
                  onClick={() => setActiveIndex(i)}
                  className={`h-2 rounded-full cursor-pointer transition-all ${
                    activeIndex === i ? 'w-6 bg-blue-500' : 'w-2 bg-neutral-200 dark:bg-neutral-800'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              id="review-next-slide"
              onClick={handleNext}
              className="p-3 border border-neutral-200 dark:border-white/10 bg-white/70 dark:bg-[#0A0A0A]/70 text-neutral-700 dark:text-neutral-300 rounded-2xl hover:bg-neutral-100 dark:hover:bg-neutral-800 scale-100 active:scale-95 transition-all cursor-pointer shadow-xs"
              aria-label="Next Review"
            >
              <ArrowRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
