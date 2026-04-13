import { motion } from 'framer-motion';
import { HiStar } from 'react-icons/hi';

const testimonials = [
  {
    name: "Marcus Chen",
    role: "Professional Athlete",
    content: "The nutritional protocols alone are worth 10x the price. I've never felt more dialed in during my prep.",
    avatar: "https://i.pravatar.cc/150?u=marcus"
  },
  {
    name: "Sarah Jenkins",
    role: "Busy Professional",
    content: "I finally found a routine that fits my schedule. The step-by-step videos make it impossible to fail.",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "David Ross",
    role: "Complete Beginner",
    content: "From zero to hero in 12 weeks. The community and the curriculum are absolutely world-class.",
    avatar: "https://i.pravatar.cc/150?u=david"
  }
];

const stats = [
  { value: "10,000+", label: "Students Enrolled" },
  { value: "4.9★", label: "Average Rating" },
  { value: "95%", label: "Completion Rate" },
  { value: "12 Weeks", label: "To Transform" }
];

const TestimonialsSection = () => {
  return (
    <section id="reviews" className="py-24 bg-dark relative">
      {/* Subtle top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="container mx-auto px-6">
        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center p-6 glass rounded-2xl">
              <div className="text-3xl md:text-4xl font-black text-white italic mb-1">{stat.value}</div>
              <div className="text-xs text-slate-500 uppercase tracking-[0.15em] font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl mb-4"
          >
            Don't Just Take Our <span className="text-gradient italic">Word For It.</span>
          </motion.h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">
            Real people. Real results. Here's what our students are saying.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="p-[1px] rounded-2xl bg-gradient-to-br from-white/10 via-transparent to-white/5 hover:from-brand-primary/30 hover:to-brand-secondary/30 transition-all duration-500">
                <div className="p-8 bg-dark rounded-2xl h-full">
                  <div className="flex gap-1 text-brand-secondary text-sm mb-6">
                    {[...Array(5)].map((_, i) => <HiStar key={i} />)}
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-8 text-[0.95rem]">"{item.content}"</p>
                  <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                    <img src={item.avatar} alt={item.name} className="w-11 h-11 rounded-full border-2 border-brand-primary/20 object-cover" />
                    <div>
                      <h4 className="font-bold text-white text-sm">{item.name}</h4>
                      <p className="text-xs text-brand-primary font-medium">{item.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
