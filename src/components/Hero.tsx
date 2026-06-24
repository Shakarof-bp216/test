import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Twitter, Globe, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Hero() {
  const handleScrollTo = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center pt-24 md:pt-32 pb-16 overflow-hidden bg-neutral-50 dark:bg-neutral-950 transition-colors"
    >
      {/* Decorative Blur Spheres (Glassmorphism ambient lights) */}
      <div className="absolute top-[20%] left-[10%] w-[25rem] h-[25rem] rounded-full bg-blue-500/10 dark:bg-blue-500/5 blur-3xl" />
      <div className="absolute bottom-[15%] right-[5%] w-[30rem] h-[30rem] rounded-full bg-sky-500/10 dark:bg-sky-500/5 blur-3xl" />
      
      {/* Subtle Dot Matrix pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40 dark:opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Presentation */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-600 dark:text-blue-400 font-mono text-xs font-bold tracking-wider uppercase mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></span>
              <span>Available for high-impact roles</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-neutral-900 dark:text-white leading-none mb-6"
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 dark:from-blue-500 dark:via-blue-400 dark:to-sky-305">{PERSONAL_INFO.name}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-xl md:text-2xl font-display font-semibold text-neutral-700 dark:text-neutral-200 tracking-tight mb-4"
            >
              {PERSONAL_INFO.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-lg font-sans text-neutral-500 dark:text-neutral-400 max-w-xl leading-relaxed mb-8"
            >
              {PERSONAL_INFO.tagline} {PERSONAL_INFO.bio.slice(0, 155)}...
            </motion.p>

            {/* CTA Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-8"
            >
              <button
                id="hero-cta-projects"
                onClick={() => handleScrollTo('projects')}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-sans font-bold rounded-2xl shadow-lg shadow-blue-500/10 transition-all flex items-center justify-center gap-2 group cursor-pointer origin-center hover:scale-[1.03] active:scale-[0.98]"
              >
                View Selected Projects
                <ArrowRight className="w-4.5 h-4.5 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-cta-contact"
                onClick={() => handleScrollTo('contact')}
                className="px-8 py-4 border border-neutral-200 dark:border-white/10 bg-white/50 dark:bg-[#0A0A0A] backdrop-blur-md hover:bg-neutral-150 dark:hover:bg-neutral-900 text-neutral-800 dark:text-neutral-200 font-sans font-bold rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer origin-center hover:scale-[1.03] active:scale-[0.98]"
              >
                Contact Me
              </button>
            </motion.div>

            {/* Social connections */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex items-center gap-5 text-neutral-400 dark:text-neutral-500 font-mono text-xs"
            >
              <span>CONNECT:</span>
              <div className="flex items-center gap-4">
                <a
                  id="hero-social-github"
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="hover:text-blue-500 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  id="hero-social-linkedin"
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="hover:text-blue-500 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  id="hero-social-twitter"
                  href={PERSONAL_INFO.twitter}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="hover:text-blue-500 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Visual Profile Photo with Glass Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96"
            >
              {/* Spinning backdrop design ring */}
              <div className="absolute -inset-4 rounded-[2.5rem] border border-dashed border-blue-500/20 dark:border-white/5 animate-[spin_85s_linear_infinite]" />
              
              {/* Outer decorative square container framing */}
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-blue-500 to-sky-400 opacity-10 dark:opacity-25 blur-xl -z-10" />

              {/* Masked avatar wrap */}
              <div className="w-full h-full rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] shadow-xl relative aspect-square">
                <img
                  id="hero-avatar"
                  src={PERSONAL_INFO.avatar}
                  alt={PERSONAL_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 hover:scale-105 transition-all duration-750 ease-out"
                />
                
                {/* Embedded dynamic badge */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/90 dark:bg-[#0A0A0A]/90 backdrop-blur-md border border-neutral-200/50 dark:border-white/10 flex items-center justify-between text-neutral-800 dark:text-neutral-200">
                  <div className="flex flex-col text-left">
                    <span className="font-mono text-[9px] text-blue-500 tracking-widest uppercase font-bold">Location</span>
                    <span className="font-sans text-xs font-semibold">{PERSONAL_INFO.location}</span>
                  </div>
                  <Globe className="w-4 h-4 text-blue-500 animate-[spin_6s_linear_infinite]" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
