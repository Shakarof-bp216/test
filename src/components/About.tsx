import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Award, Coffee, Users, CheckCircle, FileText, X, Printer } from 'lucide-react';
import { PERSONAL_INFO, SKILLS, EXPERIENCES } from '../data';

export default function About() {
  const [showResume, setShowResume] = useState(false);

  // Triggering the system print dialog for a print-styled layout
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="about" className="py-20 bg-neutral-50 dark:bg-[#050505] transition-colors border-t border-neutral-200 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        
        {/* Section Headline */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="font-mono text-xs font-semibold text-blue-500 tracking-widest uppercase mb-2">ABOUT ME</span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Driven by code, design, and structure
          </h2>
          <div className="w-12 h-1 bg-blue-500 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Detailed Biography & CV download */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h3 className="text-2xl font-display font-bold text-neutral-900 dark:text-white mb-5">
              Who is Alex Thorne?
            </h3>
            <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
              {PERSONAL_INFO.bio}
            </p>
            <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">
              I focus on creating high-fidelity, maintainable code architectures. I believe that structural scalability is just as vital as pixel-perfect responsiveness. Throughout my career, I've had the pleasure of driving SaaS products, architecting telemetry dashboards, and delivering performance optimizations that boost usability.
            </p>

            {/* Quick checkmark key focus areas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full mb-10">
              {[
                "Clean Architecture & Design Patterns",
                "Advanced TypeScript Implementation",
                "High Performance Database Architectures",
                "Responsive Systems & UI Design Tokens",
                "Data Visualization (D3.js & Recharts)",
                "Robust Developer Tooling / DX"
              ].map((focusItem) => (
                <div key={focusItem} className="flex items-center gap-2.5 text-neutral-700 dark:text-neutral-300">
                  <CheckCircle className="w-4.5 h-4.5 text-blue-500 flex-shrink-0" />
                  <span className="font-sans text-sm font-medium">{focusItem}</span>
                </div>
              ))}
            </div>

            {/* Action trigger */}
            <button
              id="about-view-cv-button"
              onClick={() => setShowResume(true)}
              className="px-6 py-3.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-2xl hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-all font-sans text-sm font-bold flex items-center gap-2 cursor-pointer shadow-sm shadow-black/5 origin-center hover:scale-[1.02]"
            >
              <FileText className="w-4.5 h-4.5" />
              View & Print Resume CV
            </button>
          </div>

          {/* Graphical metrics panel (Bento-like stats block) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 w-full h-full">
            
            {/* Stat Card 1 */}
            <div className="p-8 rounded-3xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] flex flex-col justify-between text-left group hover:border-blue-500/35 transition-all duration-300 shadow-sm relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 dark:bg-blue-500/5 text-blue-500 flex items-center justify-center mb-6">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="font-display text-4xl font-extrabold text-neutral-900 dark:text-white mb-1.5 tracking-tight block">
                  {PERSONAL_INFO.experienceYears}+
                </span>
                <span className="font-sans text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  Years of Professional Experience
                </span>
              </div>
            </div>

            {/* Stat Card 2 */}
            <div className="p-8 rounded-3xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] flex flex-col justify-between text-left group hover:border-blue-500/35 transition-all duration-300 shadow-sm relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 dark:bg-blue-500/5 text-blue-500 flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="font-display text-4xl font-extrabold text-neutral-900 dark:text-white mb-1.5 tracking-tight block">
                  {PERSONAL_INFO.completedProjects}+
                </span>
                <span className="font-sans text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  Completed Production Projects
                </span>
              </div>
            </div>

            {/* Stat Card 3 */}
            <div className="p-8 rounded-3xl bg-blue-600 text-white flex flex-col justify-between text-left hover:bg-blue-500 transition-all duration-300 col-span-2 shadow-lg shadow-blue-600/15">
              <div className="flex items-center justify-between w-full mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white/15 text-white flex items-center justify-center">
                  <Coffee className="w-6 h-6" />
                </div>
                <div className="px-3 py-1 rounded-full bg-white/20 text-white font-mono text-[10px] font-bold tracking-wider uppercase">
                  Fully Charged & Ready
                </div>
              </div>
              <div>
                <span className="font-display text-4xl font-extrabold mb-1.5 tracking-tight block">
                  {PERSONAL_INFO.coffeeConsumed} Liters
                </span>
                <span className="font-sans text-xs text-blue-105 font-medium">
                  Of high-quality coffee consumed during production system deployments and scaling sprints
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Dynamic Overlay Resume Preview Modal */}
      <AnimatePresence>
        {showResume && (
          <motion.div
            id="resume-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white dark:bg-neutral-900 w-full max-w-4xl rounded-2xl shadow-2xl relative flex flex-col max-h-[90vh]"
            >
              {/* Modal Utility Bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 rounded-t-2xl">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-500" />
                  <span className="font-display font-semibold text-neutral-900 dark:text-white">Professional CV Resume</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    id="resume-modal-print-button"
                    onClick={handlePrint}
                    className="p-2 rounded-xl text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-850 transition-colors flex items-center gap-1.5 font-sans text-xs font-semibold cursor-pointer"
                  >
                    <Printer className="w-4 h-4" /> Print CV
                  </button>
                  <button
                    id="resume-modal-close-button"
                    onClick={() => setShowResume(false)}
                    className="p-2 rounded-xl text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-850 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Printable Content Frame */}
              <div className="overflow-y-auto p-6 md:p-10 flex-1 text-left dark:text-neutral-300 text-neutral-800 print:bg-white print:text-black">
                <style dangerouslySetInnerHTML={{__html: `
                  @media print {
                    body * {
                      visibility: hidden;
                    }
                    #resume-modal, #resume-modal * {
                      visibility: visible;
                    }
                    #resume-modal {
                      position: absolute;
                      left: 0;
                      top: 0;
                      width: 100%;
                      height: auto;
                      background: white;
                    }
                    /* Hide modal chrome on print */
                    #resume-modal-print-button,
                    #resume-modal-close-button,
                    .border-b {
                      display: none !important;
                    }
                  }
                `}} />

                <div className="max-w-3xl mx-auto flex flex-col gap-8">
                  {/* CV Header */}
                  <div className="border-b-2 border-neutral-900 dark:border-neutral-100 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <h1 className="text-3xl font-display font-extrabold text-neutral-900 dark:text-white print:text-black">{PERSONAL_INFO.name}</h1>
                      <p className="font-mono text-sm text-blue-500 print:text-black font-semibold uppercase">{PERSONAL_INFO.title}</p>
                    </div>
                    <div className="font-sans text-xs flex flex-col gap-1 items-start md:items-end text-neutral-500 dark:text-neutral-400 print:text-black font-medium">
                      <span>{PERSONAL_INFO.email}</span>
                      <span>{PERSONAL_INFO.phone}</span>
                      <span>{PERSONAL_INFO.location}</span>
                    </div>
                  </div>

                  {/* Intro section */}
                  <div>
                    <h3 className="font-display font-bold text-lg text-neutral-900 dark:text-white print:text-black mb-3 border-b border-neutral-200 dark:border-neutral-800 print:border-black uppercase pb-1 tracking-wider">Summary</h3>
                    <p className="font-sans text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 print:text-black">
                      {PERSONAL_INFO.bio}
                    </p>
                  </div>

                  {/* Core skills */}
                  <div>
                    <h3 className="font-display font-bold text-lg text-neutral-900 dark:text-white print:text-black mb-3 border-b border-neutral-200 dark:border-neutral-800 print:border-black uppercase pb-1 tracking-wider">Expertise</h3>
                    <div className="flex flex-wrap gap-2">
                      {SKILLS.map(sk => (
                        <span key={sk.name} className="px-3 py-1 font-mono text-xs font-semibold rounded bg-neutral-100 dark:bg-neutral-800 print:bg-neutral-100 dark:text-neutral-100 text-neutral-800 print:text-black">
                          {sk.name} ({sk.level}%)
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Experience timeline listed */}
                  <div>
                    <h3 className="font-display font-bold text-lg text-neutral-900 dark:text-white print:text-black mb-3 border-b border-neutral-200 dark:border-neutral-800 print:border-black uppercase pb-1 tracking-wider">Work Experience</h3>
                    <div className="flex flex-col gap-6">
                      {EXPERIENCES.map(exp => (
                        <div key={exp.id} className="flex flex-col gap-2">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                            <span className="font-semibold text-neutral-900 dark:text-white print:text-black flex items-center gap-1">
                              {exp.role} <span className="text-neutral-450 font-normal">at</span> <span className="text-blue-500 print:text-black">{exp.company}</span>
                            </span>
                            <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 print:text-black font-semibold">{exp.period}</span>
                          </div>
                          <p className="font-sans text-xs italic text-neutral-500 dark:text-neutral-450 print:text-black">{exp.description}</p>
                          <ul className="list-disc list-inside flex flex-col gap-1.5 mt-1.5">
                            {exp.points.map((pt, i) => (
                              <li key={i} className="font-sans text-xs text-neutral-650 dark:text-neutral-400 leading-relaxed print:text-black">
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
