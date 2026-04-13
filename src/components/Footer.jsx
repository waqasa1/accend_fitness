import { HiGlobeAlt, HiMail, HiChatAlt2 } from 'react-icons/hi';
import { FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-16 bg-darker border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
             <div className="text-2xl font-bold tracking-tighter flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-gradient-premium rounded-lg flex items-center justify-center text-white italic">
                    AF
                </div>
                <span className="text-white">ASCEND <span className="text-brand-secondary italic text-sm">FITNESS</span></span>
             </div>
             <p className="text-slate-500 text-sm leading-relaxed mb-6">
                The world's leading transformation platform for high-performers seeking elite physical and mental conditioning.
             </p>
             <div className="flex gap-4 text-slate-400">
                <a href="#" className="hover:text-brand-secondary transition-colors text-xl"><FaTwitter /></a>
                <a href="#" className="hover:text-brand-secondary transition-colors text-xl"><FaInstagram /></a>
                <a href="#" className="hover:text-brand-secondary transition-colors text-xl"><FaYoutube /></a>
             </div>
          </div>

          <div>
             <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Program</h4>
             <ul className="space-y-4 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Curriculum</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Instructor</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Reviews</a></li>
             </ul>
          </div>

          <div>
             <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Support</h4>
             <ul className="space-y-4 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
             </ul>
          </div>

          <div>
             <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contact</h4>
             <ul className="space-y-4 text-slate-500 text-sm">
                <li className="flex items-center gap-3"><HiMail className="text-brand-primary" /> support@ascendfitness.com</li>
                <li className="flex items-center gap-3"><HiChatAlt2 className="text-brand-secondary" /> 24/7 Community Support</li>
                <li className="flex items-center gap-3"><HiGlobeAlt className="text-brand-primary" /> Worldwide Access</li>
             </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600 text-xs uppercase tracking-widest">
           <p>© 2026 Ascend Fitness Masterclass. All Rights Reserved.</p>
           <p>Handcrafted by Antigravity AI.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
