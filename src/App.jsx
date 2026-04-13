import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TestimonialsSection from './components/TestimonialsSection';
import CourseOverviewSection from './components/CourseOverviewSection';
import CurriculumSection from './components/CurriculumSection';
import InstructorSection from './components/InstructorSection';
import PricingSection from './components/PricingSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-dark overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <TestimonialsSection />
      <CourseOverviewSection />
      <CurriculumSection />
      <InstructorSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;
