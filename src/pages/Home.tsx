import HeroSection from '../components/home/HeroSection';
import FeaturesSection from '../components/home/FeaturesSection';
import FeaturedCoursesSection from '../components/home/FeaturedCoursesSection';
import CareerServices from '../components/home/CareerServices';
import EbookSection from '../components/home/EbookSection';
import ContactSection from '../components/home/ContactSection';

const Home = () => {
  return (
    <div className="overflow-x-hidden bg-slate-50 dark:bg-slate-950">
      <HeroSection />
      <FeaturesSection />
      <FeaturedCoursesSection />
      <CareerServices />
      <EbookSection />
      <ContactSection />
    </div>
  );
};

export default Home;

