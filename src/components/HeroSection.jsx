import { motion } from 'framer-motion';
import { HiPlay } from 'react-icons/hi';
import heroBg from '../assets/hero-bg.png';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background with Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Gym Background"
          className="w-full h-full object-cover opacity-30 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/90 via-dark/40 to-dark"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-transparent to-transparent"></div>
      </div>

      {/* Animated Glow Elements */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-brand-primary/15 rounded-full blur-[150px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-brand-secondary/15 rounded-full blur-[150px] animate-pulse"></div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 py-2 px-5 rounded-full border border-brand-primary/30 bg-brand-primary/5 text-brand-primary font-semibold text-xs tracking-[0.2em] uppercase mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
            Level Up Your Fitness
          </motion.span>

          <h1 className="text-[2.8rem] md:text-[4rem] lg:text-[5rem] mb-6 leading-[0.95] tracking-[-0.03em]">
            Unleash Your <br />
            <span className="text-gradient italic font-black">Inner Beast.</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-lg mb-10 leading-[1.7]">
            Master the science of bodybuilding and elite conditioning with our step-by-step masterclass. Transform your physique — even if you've never stepped into a gym.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg"
            >
              Start Your Journey →
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary flex items-center justify-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-brand-secondary/20 flex items-center justify-center">
                <HiPlay className="text-lg text-brand-secondary" />
              </div>
              Watch Preview
            </motion.button>
          </div>

          {/* Social Proof Strip */}
          <div className="mt-14 flex items-center gap-6 pb-2">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-dark bg-slate-700 overflow-hidden ring-1 ring-white/10">
                  <img src={`https://i.pravatar.cc/80?img=${i + 10}`} alt="Student" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="border-l border-white/10 pl-6">
              <p className="text-white font-bold text-sm">10,000+ Students</p>
              <div className="flex items-center gap-1 mt-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xs">★</span>
                ))}
                <span className="text-slate-500 text-xs ml-1">4.9/5</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block relative"
        >
          <div className="p-[1px] rounded-3xl bg-gradient-to-br from-brand-primary/40 via-transparent to-brand-secondary/40">
            <div className="relative z-10 p-8 bg-dark/80 backdrop-blur-xl rounded-3xl">
              <div className="flex flex-col gap-5">
                <div className="p-6 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-brand-primary/20 transition-colors group">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-4xl font-black italic text-white mb-1">90 Days</h3>
                      <p className="text-slate-500 text-sm">Average transformation period</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary text-xl group-hover:scale-110 transition-transform">⚡</div>
                  </div>
                </div>
                <div className="p-6 bg-white/[0.03] rounded-2xl border border-white/5 border-l-2 border-l-brand-primary hover:border-brand-primary/20 transition-colors group">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-4xl font-black italic text-white mb-1">Elite</h3>
                      <p className="text-slate-500 text-sm">Customized workout protocols</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-brand-secondary/10 flex items-center justify-center text-brand-secondary text-xl group-hover:scale-110 transition-transform">🎯</div>
                  </div>
                </div>
                <div className="p-6 bg-white/[0.03] rounded-2xl border border-white/5 border-l-2 border-l-brand-secondary hover:border-brand-secondary/20 transition-colors group">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-4xl font-black italic text-white mb-1">Scientific</h3>
                      <p className="text-slate-500 text-sm">Hypertrophy-focused nutrition</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary text-xl group-hover:scale-110 transition-transform">🧬</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative Rings */}
          <div className="absolute -top-10 -right-10 w-32 h-32 border border-brand-secondary/10 rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 border border-brand-primary/10 rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
