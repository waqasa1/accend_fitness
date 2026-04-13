import { motion } from 'framer-motion';
import { HiCheckCircle } from 'react-icons/hi';

const features = [
  "Complete 12-Week Transformation Plan",
  "85+ High-Definition Video Lessons",
  "Custom Nutrition & Macro Blueprint",
  "Private Community Support Access",
  "Lifetime Updates & Mobile App Access",
  "Certificate of Completion"
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 bg-dark relative overflow-hidden">
      {/* Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      {/* Decorative Gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-secondary/10 rounded-full blur-[120px]"></div>
      
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl mb-4"
          >
            Ready to <span className="text-gradient italic">Ascend?</span>
          </motion.h2>
          <p className="text-slate-400">
            One-time payment. Lifetime access. Zero excuses.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-[3rem] p-12 lg:p-16 relative border-t-4 border-brand-primary"
        >
           <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                 <h3 className="text-3xl font-bold text-white mb-6 italic">The Masterclass Pro</h3>
                 <div className="flex items-end gap-3 mb-8">
                    <span className="text-6xl font-bold text-white">$197</span>
                    <span className="text-xl text-slate-500 line-through mb-2">$497</span>
                    <span className="bg-brand-secondary/20 text-brand-secondary px-3 py-1 rounded-full text-sm font-bold mb-4 ml-2">60% OFF</span>
                 </div>
                 <div className="space-y-4 mb-10">
                    {features.map((f, i) => (
                      <div key={i} className="flex items-center gap-3 text-slate-300">
                         <HiCheckCircle className="text-brand-primary text-xl" />
                         <span>{f}</span>
                      </div>
                    ))}
                 </div>
                 <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-primary w-full text-lg py-5 cursor-pointer">Enroll Now — Get Instant Access</motion.button>
                 <p className="text-center text-slate-500 text-sm mt-6 italic">30-Day Money Back Guarantee. No questions asked.</p>
              </div>

              <div className="bg-darker/50 rounded-3xl p-8 border border-white/5">
                 <div className="text-center mb-8">
                    <h4 className="text-brand-secondary font-bold uppercase tracking-widest text-xs mb-2">Social Proof</h4>
                    <p className="text-white text-xl font-bold italic">Top Rated Program 2026</p>
                 </div>
                 <div className="space-y-6">
                    <div className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                        <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-brand-primary">A</div>
                        <div>
                            <p className="text-slate-300 text-sm">"The best investment I've made in myself. Period."</p>
                            <p className="text-white text-xs mt-1 font-bold">- Andrew T.</p>
                        </div>
                    </div>
                    <div className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                        <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-brand-secondary">J</div>
                        <div>
                            <p className="text-slate-300 text-sm">"Alex's scientific approach is a game changer."</p>
                            <p className="text-white text-xs mt-1 font-bold">- Jessica K.</p>
                        </div>
                    </div>
                 </div>
                 <div className="mt-8 pt-8 border-t border-white/5 flex justify-around opacity-50 grayscale">
                    <div className="text-white font-bold tracking-tighter italic">FORBES</div>
                    <div className="text-white font-bold tracking-tighter italic">WIRED</div>
                    <div className="text-white font-bold tracking-tighter italic">GQ</div>
                 </div>
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
