import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layout, Server, Database, Compass, 
  Atom, ShieldCheck, Wind, BarChart3, Sparkles, Cpu, Terminal, Globe, GitMerge, Zap, Layers, Cloud, PenTool, Smartphone, Palette, UserCheck 
} from 'lucide-react';
import { SKILLS, SKILL_CATEGORIES } from '../data';
import { Skill } from '../types';

// Map database strings to actual Lucide component icon factories
const categoryIconMap = {
  Layout: Layout,
  Server: Server,
  Database: Database,
  Compass: Compass,
};

const skillIconMap: Record<string, React.ComponentType<any>> = {
  React: Atom,
  Shield: ShieldCheck,
  Wind: Wind,
  BarChart: BarChart3,
  Sparkles: Sparkles,
  Cpu: Cpu,
  Terminal: Terminal,
  Globe: Globe,
  GitMerge: GitMerge,
  DbTable: Database,
  Zap: Zap,
  Layers: Layers,
  Cloud: Cloud,
  PenTool: PenTool,
  Smartphone: Smartphone,
  Palette: Palette,
  UserCheck: UserCheck
};

export default function SkillsGrid() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'backend' | 'database' | 'design'>('all');

  // Filter selection handler
  const filteredSkills = SKILLS.filter(
    (skill) => activeCategory === 'all' || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-20 bg-neutral-50 dark:bg-neutral-950 transition-colors relative overflow-hidden">
      {/* Decorative ambient bubble */}
      <div className="absolute top-[30%] right-[10%] w-[20rem] h-[20rem] rounded-full bg-blue-500/5 dark:bg-blue-500/3 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        
        {/* Header content */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-xs font-semibold text-blue-500 tracking-widest uppercase mb-2">MY CAPABILITIES</span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Tech Stack & Engineering Skills
          </h2>
          <div className="w-12 h-1 bg-blue-500 rounded-full mt-4" />
          <p className="text-neutral-500 dark:text-neutral-400 text-sm font-sans max-w-lg mt-4">
            A comprehensive overview of my tech stacks, divided by stack specialization. I write clean code that operates with maximal efficiency across every level.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-14">
          <button
            id="skills-cat-all"
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-3 rounded-2xl border font-sans text-sm font-semibold transition-all cursor-pointer ${
              activeCategory === 'all'
                ? 'border-blue-500 bg-blue-500 text-white shadow-md shadow-blue-500/10'
                : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0A0A0A] text-neutral-600 dark:text-neutral-400 hover:border-neutral-350 dark:hover:border-neutral-700'
            }`}
          >
            All Disciplines
          </button>
          
          {SKILL_CATEGORIES.map((cat) => {
            const IconComp = categoryIconMap[cat.icon as keyof typeof categoryIconMap] || Terminal;
            return (
              <button
                key={cat.id}
                id={`skills-cat-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-3 rounded-2xl border font-sans text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'border-blue-500 bg-blue-500 text-white shadow-md shadow-blue-500/10'
                    : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0A0A0A] text-neutral-600 dark:text-neutral-400 hover:border-neutral-350 dark:hover:border-neutral-700'
                }`}
              >
                <IconComp className="w-4.5 h-4.5" />
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const SkillIcon = skillIconMap[skill.iconName] || Terminal;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/10 rounded-3xl flex flex-col justify-between group shadow-sm hover:shadow-md hover:-translate-y-1 tran-all duration-300"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-blue-500/10 dark:bg-blue-500/5 text-blue-500 flex items-center justify-center transition-colors group-hover:bg-blue-500 group-hover:text-white duration-300">
                      <SkillIcon className="w-5.5 h-5.5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-blue-500">
                      {skill.level}%
                    </span>
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-neutral-900 dark:text-white text-base text-left mb-3">
                      {skill.name}
                    </h4>
                    
                    {/* Progress Indicator Track */}
                    <div className="w-full h-1 bg-neutral-100 dark:bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-blue-500 rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
