import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Calendar, ChevronRight, Check } from 'lucide-react';
import { EXPERIENCES } from '../data';

export default function ExperienceTimeline() {
  const [expandedId, setExpandedId] = useState<string | null>('exp-1'); // Default open first node

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="py-20 bg-neutral-50 dark:bg-[#050505] transition-colors border-t border-neutral-200 dark:border-white/5 relative overflow-hidden">
      {/* Dynamic ambient backlights */}
      <div className="absolute bottom-[20%] left-[5%] w-[25rem] h-[25rem] rounded-full bg-blue-500/5 dark:bg-blue-500/1 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-5 md:px-8">
        
        {/* Section subtitle headings */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-mono text-xs font-semibold text-blue-500 tracking-widest uppercase mb-2">MY JOURNEY</span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Professional Experience Timeline
          </h2>
          <div className="w-12 h-1 bg-blue-500 rounded-full mt-4" />
          <p className="text-neutral-500 dark:text-neutral-400 text-sm font-sans max-w-lg mt-4">
            Leveraging software architecture, frontend frameworks, and cloud nodes to scale business structures. Here is where I have contributed my skills.
          </p>
        </div>

        {/* Timeline Line visual track */}
        <div className="relative border-l border-neutral-200 dark:border-neutral-800 pl-6 md:pl-10 space-y-12 text-left">
          
          {EXPERIENCES.map((exp, idx) => {
            const isExpanded = expandedId === exp.id;
            return (
              <div key={exp.id} className="relative group">
                
                {/* Timeline Pulsating Center node bullet */}
                <span className={`absolute -left-10 md:-left-14 top-1 w-8 h-8 rounded-xl flex items-center justify-center border-2 transition-all duration-300 ${
                  isExpanded
                    ? 'bg-blue-500 border-blue-500 text-white shadow-md shadow-blue-550/20 scale-110'
                    : 'bg-white dark:bg-[#0A0A0A] border-neutral-250 dark:border-white/10 text-neutral-400 group-hover:border-neutral-350 dark:group-hover:border-neutral-700'
                }`}>
                  <Briefcase className="w-3.5 h-3.5" />
                </span>

                {/* Main Card */}
                <motion.div
                  layout="position"
                  onClick={() => toggleExpand(exp.id)}
                  className={`p-6 md:p-8 rounded-3xl border bg-white dark:bg-[#0A0A0A] cursor-pointer shadow-xs hover:shadow-md transition-all duration-300 select-none ${
                    isExpanded
                      ? 'border-blue-500/35 ring-1 ring-blue-500/10'
                      : 'border-neutral-200 dark:border-white/10 hover:border-blue-500/30 dark:hover:border-blue-500/25'
                  }`}
                >
                  {/* Card Header information */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
                    <div className="flex flex-col items-start text-left">
                      <span className="font-mono text-[10px] font-semibold text-neutral-450 dark:text-neutral-500 tracking-wider uppercase">
                        {exp.companyUrl ? (
                          <a 
                            href={exp.companyUrl} 
                            target="_blank" 
                            referrerPolicy="no-referrer"
                            onClick={(e) => e.stopPropagation()}                             className="hover:text-blue-500 transition-colors"
                          >
                            {exp.company}
                          </a>
                        ) : exp.company}
                      </span>
                      <h3 className="font-display font-extrabold text-lg sm:text-xl text-neutral-900 dark:text-white mt-1">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-neutral-200/60 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 font-mono text-xs font-semibold self-start sm:self-center">
                      <Calendar className="w-3.5 h-3.5 text-blue-500" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-neutral-500 dark:text-neutral-400 text-sm font-sans mb-3.5 italic leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Expansion indicator action bar */}
                  <div className="flex items-center gap-1.5 text-xs text-blue-500 font-bold tracking-wider font-sans uppercase">
                    <span>{isExpanded ? 'Hide accomplishments' : 'See accomplishments'}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
                  </div>

                  {/* Expandable detailed accomplishments lists */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden mt-6 pt-6 border-t border-neutral-100 dark:border-neutral-800"
                      >
                        <div className="flex flex-col gap-3.5">
                          {exp.points.map((pt, i) => (
                            <div key={i} className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-350">
                              <span className="w-5 h-5 rounded-md bg-blue-500/10 text-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <Check className="w-3.5 h-3.5" />
                              </span>
                              <span className="font-sans leading-relaxed text-left">{pt}</span>
                            </div>
                          ))}
                        </div>

                        {/* Project tags chips */}
                        <div className="flex flex-wrap gap-1.5 mt-6 text-[10px] font-mono font-semibold">
                          {exp.tags.map(t => (
                            <span key={t} className="px-2.5 py-1 text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-850 rounded">
                              {t}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
