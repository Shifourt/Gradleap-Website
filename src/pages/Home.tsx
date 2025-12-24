import HeroSection from '../components/home/HeroSection';
import StatsSection from '../components/home/StatsSection';
import FeaturesSection from '../components/home/FeaturesSection';
import FeaturedCoursesSection from '../components/home/FeaturedCoursesSection';
import CTASection from '../components/home/CTASection';
import BentoGrid from '../components/home/BentoGrid';
import EbookSection from '../components/home/EbookSection';

const Home = () => {
  return (
    <div className="overflow-x-hidden bg-slate-50 dark:bg-slate-950">
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <FeaturedCoursesSection />
      <BentoGrid />
      <EbookSection />
      <CTASection />
    </div>
  );
};

export default Home;

