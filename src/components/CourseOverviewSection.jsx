import { motion } from 'framer-motion';
import { HiLightningBolt, HiShieldCheck, HiCubeTransparent, HiUserGroup } from 'react-icons/hi';
import overviewImg from '../assets/course-overview.png';

const features = [
  {
    title: "Elite Programming",
    desc: "Periodized workout blocks designed for maximum hypertrophy and strength gains.",
    icon: <HiLightningBolt />,
    color: "from-brand-primary/20"
  },
  {
    title: "Nutrition Mastery",
    desc: "Personalized macro calculators and meal planning for your specific body type.",
    icon: <HiShieldCheck />,
    color: "from-brand-secondary/20"
  },
  {
    title: "Form Breakdown",
    desc: "Detailed video analysis of every major lift to ensure safety and 100% muscle activation.",
    icon: <HiCubeTransparent />,
    color: "from-brand-primary/20"
  },
  {
    title: "Inner Circle",
    desc: "Access to our private community of high-performers for accountability and support.",
    icon: <HiUserGroup />,
    color: "from-brand-secondary/20"
  }
];

const CourseOverviewSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-[150px] -z-10"></div>

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-5xl mb-8 leading-tight"
            >
              Everything You Need to <br />
              <span className="text-gradient italic">Exceed Your Limits.</span>
            </motion.h2>
            <p className="text-slate-400 text-lg mb-12 leading-relaxed">
              Forget the generic gym plans. We provide a comprehensive ecosystem designed to take you from a curious beginner to an elite performer in record time.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="text-3xl text-brand-secondary mt-1">{feature.icon}</div>
                  <div>
                    <h4 className="font-bold text-white mb-2">{feature.title}</h4>
                    <p className="text-sm text-slate-400">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square glass rounded-[4rem] overflow-hidden p-2">
              <div className="w-full h-full relative rounded-[3.5rem] overflow-hidden">
                <img
                  src={overviewImg}
                  alt="Course Overview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent"></div>
                <div className="absolute bottom-10 left-10 right-10">
                  <h3 className="text-3xl font-bold text-white mb-2 italic">Scientific Precision.</h3>
                  <p className="text-slate-200 text-sm">Every rep, every meal, backed by data.</p>
                </div>
              </div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -top-6 -left-6 p-6 glass rounded-2xl animate-float">
              <div className="text-brand-secondary text-2xl font-bold italic">100%</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest">Scientific Approach</div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CourseOverviewSection;
