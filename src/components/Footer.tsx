import { PERSONAL_INFO } from '../data';
import { Github, Linkedin, Twitter, Terminal, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollTo = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop = element.offsetTop - 85;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer id="app-footer" className="bg-neutral-50 dark:bg-[#050505] border-t border-neutral-200 dark:border-white/5 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-8 text-left">
          
          {/* Logo & title info */}
          <div className="flex flex-col items-start gap-3 max-w-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Terminal className="w-4.5 h-4.5" />
              </div>
              <span className="font-display font-bold text-base text-neutral-900 dark:text-white tracking-tight">
                {PERSONAL_INFO.name.split(' ')[0]} Portfolio
              </span>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-sans leading-relaxed">
              Design-driven fullstack development engineering modular systems that solve production bottlenecks with pixel-perfect responsiveness.
            </p>
          </div>

          {/* Quick links directory */}
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <button
              onClick={() => handleScrollTo('about')}
              className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => handleScrollTo('skills')}
              className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              Skills
            </button>
            <button
              onClick={() => handleScrollTo('projects')}
              className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              Projects
            </button>
            <button
              onClick={() => handleScrollTo('experience')}
              className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              Experience
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>

          {/* Scroll back to top bubble */}
          <button
            onClick={handleScrollToTop}
            className="p-3 self-start md:self-center bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/10 rounded-2xl hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-650 dark:text-neutral-350 shadow-sm cursor-pointer scale-100 active:scale-95 transition-all flex items-center gap-1.5 font-sans text-xs font-bold"
            aria-label="Scroll back to top"
          >
            <span>Top</span> <ArrowUp className="w-3.5 h-3.5 text-blue-500" />
          </button>
        </div>

        {/* Dividing base list */}
        <div className="h-px bg-neutral-200/55 dark:bg-white/5 w-full mb-8" />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 text-left text-xs font-mono text-neutral-450 dark:text-neutral-550">
          <div>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-5">
            <a 
              href={PERSONAL_INFO.github} 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="hover:text-blue-500 transition-colors"
              aria-label="GitHub Page"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href={PERSONAL_INFO.linkedin} 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="hover:text-blue-500 transition-colors"
              aria-label="LinkedIn Page"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a 
              href={PERSONAL_INFO.twitter} 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="hover:text-blue-500 transition-colors"
              aria-label="Twitter Page"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
