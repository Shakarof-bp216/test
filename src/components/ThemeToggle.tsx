import { useTheme } from '../context/ThemeContext';
import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      id="theme-toggle"
      onClick={toggleTheme}
      className="relative p-2.5 rounded-full border border-neutral-200/50 dark:border-neutral-800/50 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-md shadow-sm transition-colors text-neutral-800 dark:text-neutral-200 cursor-pointer overflow-hidden group hover:border-neutral-300 dark:hover:border-neutral-700"
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{ y: theme === 'dark' ? 0 : 30, opacity: theme === 'dark' ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="flex items-center justify-center"
      >
        <Moon className="w-5 h-5 text-blue-500" />
      </motion.div>

      <motion.div
        initial={false}
        animate={{ y: theme === 'light' ? 0 : -30, opacity: theme === 'light' ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <Sun className="w-5 h-5 text-amber-500" />
      </motion.div>
    </button>
  );
}
