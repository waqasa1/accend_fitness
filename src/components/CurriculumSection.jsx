import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChevronDown, HiClock, HiPlay } from 'react-icons/hi';

const modules = [
  {
    title: "Phase 1: Foundation & Mechanics",
    duration: "3 Weeks",
    lessons: [
      { name: "The Physiology of Muscle Growth", duration: "12:45" },
      { name: "Optimizing Your Mind-Muscle Connection", duration: "15:20" },
      { name: "Mastering the Compound Lifts", duration: "45:10" },
      { name: "Mobility & Injury Prevention", duration: "18:30" }
    ]
  },
  {
    title: "Phase 2: Hypertrophy Protocols",
    duration: "5 Weeks",
    lessons: [
      { name: "Progressive Overload Strategies", duration: "18:30" },
      { name: "Volume vs Intensity: The Truth", duration: "22:15" },
      { name: "Isolation Mastery for Weak Points", duration: "25:00" },
      { name: "Advanced Supersets & Drop Sets", duration: "20:45" }
    ]
  },
  {
    title: "Phase 3: Elite Conditioning",
    duration: "4 Weeks",
    lessons: [
      { name: "Metabolic Stress & Fat Loss", duration: "20:10" },
      { name: "Periodization for Long-Term Gains", duration: "30:45" },
      { name: "Peak Week & Show Prep", duration: "35:00" }
    ]
  }
];

const CurriculumSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const totalLessons = modules.reduce((a, m) => a + m.lessons.length, 0);

  return (
    <section id="curriculum" className="py-24 bg-darker relative">
      {/* Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-secondary text-xs font-semibold tracking-[0.2em] uppercase mb-4 inline-block"
          >
            {totalLessons} Lessons · 3 Phases
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl mb-4"
          >
            The Ultimate <span className="text-gradient italic">Blueprint.</span>
          </motion.h2>
          <p className="text-slate-500 text-sm max-w-lg mx-auto">
            A comprehensive, 12-week transformation path broken down into easy-to-follow phases.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {modules.map((mod, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl overflow-hidden border border-white/5 bg-white/[0.02]"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                className="w-full p-6 flex justify-between items-center hover:bg-white/[0.03] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm ${openIndex === i ? 'bg-brand-primary text-white' : 'bg-white/5 text-slate-500'} transition-colors`}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="text-left">
                    <h3 className="text-base font-bold text-white">{mod.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{mod.lessons.length} lessons · {mod.duration}</p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-xl text-slate-600"
                >
                  <HiChevronDown />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      {mod.lessons.map((lesson, j) => (
                        <div key={j} className="py-3.5 flex justify-between items-center group cursor-pointer hover:bg-white/[0.02] px-4 -mx-4 rounded-lg transition-all border-b border-white/[0.03] last:border-0">
                          <div className="flex items-center gap-3">
                            <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-slate-600 group-hover:text-brand-primary group-hover:bg-brand-primary/10 transition-colors">
                              <HiPlay className="text-xs" />
                            </div>
                            <span className="text-sm text-slate-400 group-hover:text-white transition-colors">{lesson.name}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-600 text-xs">
                            <HiClock className="text-[10px]" />
                            <span>{lesson.duration}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CurriculumSection;
