import { motion } from 'framer-motion';

const CTASection = () => {
  return (
    <section className="py-24 px-6">
       <motion.div 
         initial={{ opacity: 0, y: 40 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         className="container mx-auto relative rounded-[4rem] overflow-hidden p-12 lg:p-24 text-center shadow-2xl shadow-brand-primary/30"
       >
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-premium"></div>
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
             <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tighter leading-[1.1]">
               Stop Dreaming.
             </h2>
             <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter italic text-white/30">
               Start Building.
             </h2>
             <p className="text-white/70 text-xl mb-12 leading-relaxed max-w-2xl mx-auto">
               The body you've always wanted is one decision away. Join the ranks of elite performers today and never look back.
             </p>
             <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-5 bg-white text-slate-900 rounded-full font-bold text-lg hover:shadow-2xl transition-all cursor-pointer"
                >
                    Enroll Now — $197
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-5 border-2 border-white/40 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all cursor-pointer"
                >
                    View Curriculum
                </motion.button>
             </div>
             <p className="mt-10 text-white/40 text-sm font-medium tracking-[0.2em] uppercase">
                Instant Access · Secured Payment · Support Included
             </p>
          </div>
       </motion.div>
    </section>
  );
};

export default CTASection;
