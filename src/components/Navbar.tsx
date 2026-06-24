import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import { Menu, X, Terminal, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Reviews', href: '#testimonials' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple intersection-like activation check
      const sections = ['about', 'skills', 'projects', 'experience', 'testimonials'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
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
    <>
      <header
        id="app-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/70 dark:bg-neutral-950/75 backdrop-blur-xl border-b border-neutral-200/40 dark:border-neutral-800/40 py-3.5 shadow-sm'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            id="nav-logo"
            href="#root"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-neutral-900 dark:bg-white flex items-center justify-center text-white dark:text-neutral-950 transition-transform group-hover:scale-105 duration-300">
              <Terminal className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-lg text-neutral-900 dark:text-white tracking-tight">
              {PERSONAL_INFO.name.split(' ')[0]}
              <span className="text-blue-500">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const cleanedId = item.href.replace('#', '');
              const isActive = activeSection === cleanedId;
              return (
                <a
                  key={item.label}
                  id={`nav-item-${cleanedId}`}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, cleanedId)}
                  className={`relative font-sans text-sm font-medium transition-colors hover:text-neutral-950 dark:hover:text-white cursor-pointer py-1.5 ${
                    isActive ? 'text-neutral-950 dark:text-white' : 'text-neutral-500 dark:text-neutral-400'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <a
              id="cta-nav-button"
              href="#contact"
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="px-4 py-2 border border-neutral-900 dark:border-neutral-100 rounded-full hover:bg-neutral-900 hover:text-white dark:hover:bg-neutral-100 dark:hover:text-black text-neutral-900 dark:text-neutral-100 font-sans text-sm font-medium transition-all flex items-center gap-1.5 cursor-pointer origin-center hover:scale-[1.03] active:scale-[0.98]"
            >
              Let's Talk <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Action */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <button
              id="mobile-nav-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl border border-neutral-200/50 dark:border-neutral-800/50 bg-white/70 dark:bg-neutral-900/70 text-neutral-800 dark:text-neutral-200 cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-white dark:bg-neutral-950 pt-24 px-6 md:hidden flex flex-col justify-between pb-10"
          >
            <div className="flex flex-col gap-6">
              {NAV_ITEMS.map((item, idx) => {
                const cleanedId = item.href.replace('#', '');
                const isActive = activeSection === cleanedId;
                return (
                  <motion.a
                    key={item.label}
                    id={`mobile-nav-item-${cleanedId}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    href={item.href}
                    onClick={(e) => handleScrollTo(e, cleanedId)}
                    className={`font-display text-2xl font-bold cursor-pointer transition-colors ${
                      isActive ? 'text-blue-500' : 'text-neutral-800 dark:text-neutral-200'
                    }`}
                  >
                    {item.label}
                  </motion.a>
                );
              })}
            </div>

            <div className="flex flex-col gap-5">
              <div className="h-px bg-neutral-200 dark:bg-neutral-800 w-full" />
              <div className="text-neutral-500 dark:text-neutral-400 text-sm font-sans flex flex-col gap-1">
                <span>Currently in San Francisco, CA</span>
                <span>{PERSONAL_INFO.email}</span>
              </div>
              <a
                id="cta-mobile-nav-button"
                href="#contact"
                onClick={(e) => handleScrollTo(e, 'contact')}
                className="w-full py-3.5 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-100 rounded-xl font-medium font-sans flex items-center justify-center gap-2 cursor-pointer text-center"
              >
                Let's Work Together <ArrowRight className="w-4.5 h-4.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
