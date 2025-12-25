import '@/i18n';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { StatsSection } from '@/components/StatsSection';
import { CategoriesSection } from '@/components/CategoriesSection';
import { FeaturedBooks } from '@/components/FeaturedBooks';
import { SpecialCollections } from '@/components/SpecialCollections';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <FeaturedBooks />
        <CategoriesSection />
        <SpecialCollections />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
