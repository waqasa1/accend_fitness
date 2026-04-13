import { motion } from 'framer-motion';
import instructorImg from '../assets/instructor.png';

const InstructorSection = () => {
  return (
    <section id="instructor" className="py-24 relative">
       {/* Divider */}
       <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
       <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="relative"
             >
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border-4 border-brand-primary/20 p-2 shadow-2xl shadow-brand-primary/10">
                   <img 
                     src={instructorImg} 
                     alt="Instructor" 
                     className="w-full h-full object-cover rounded-[2.5rem]" 
                   />
                </div>
                {/* Float badges */}
                <div className="absolute top-10 -right-8 glass p-6 rounded-2xl animate-float">
                    <div className="text-3xl font-bold italic text-white">15+</div>
                    <div className="text-xs text-slate-400 uppercase tracking-widest">Years Experience</div>
                </div>
                <div className="absolute bottom-10 -left-8 glass p-6 rounded-2xl animate-float" style={{ animationDelay: '1s' }}>
                    <div className="text-3xl font-bold italic text-white">IFBB</div>
                    <div className="text-xs text-slate-400 uppercase tracking-widest">Master Certified</div>
                </div>
             </motion.div>

             <div>
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-4 inline-block"
                >
                    Meet Your Coach
                </motion.span>
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-6xl mb-8 leading-[0.95]"
                >
                    Alex <span className="text-gradient">Fletcher.</span> <br />
                    <span className="italic text-slate-700 text-4xl md:text-5xl">The Architect of Iron.</span>
                </motion.h2>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                    With over 15 years in the trenches of professional bodybuilding and high-performance coaching, Alex has helped over 10,000 students bridge the gap between effort and results.
                </p>
                <div className="grid grid-cols-2 gap-8 mb-12">
                   <div>
                       <h4 className="text-white font-bold mb-2 uppercase tracking-wide">Science First</h4>
                       <p className="text-slate-500 text-sm">Every protocol is backed by modern hypertrophy research.</p>
                   </div>
                   <div>
                       <h4 className="text-white font-bold mb-2 uppercase tracking-wide">No-B.S. Ethos</h4>
                       <p className="text-slate-500 text-sm">Real talk, real results. No magic pills or over-hyped supplements.</p>
                   </div>
                </div>
                <button className="btn-primary">Learn more about Alex</button>
             </div>
          </div>
       </div>
    </section>
  );
};

export default InstructorSection;
