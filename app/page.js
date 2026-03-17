import Navbar from '@/components/home/Navbar';
import HeroSlider from '@/components/home/HeroSlider';
import DestinationsList from '@/components/home/DestinationsList';
import AboutSection from '@/components/home/AboutSection';
import PopularTours from '@/components/home/PopularTours';
import FeatureSection from '@/components/home/FeatureSection'; 
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import GallerySlider from '@/components/home/GallerySlider'; 
import BlogSection from '@/components/home/BlogSection'; 
import Footer from '@/components/home/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSlider />
      <DestinationsList />
      <AboutSection />
      <PopularTours />
      <FeatureSection />
      <Testimonials />
      <GallerySlider /> 
      <WhyChooseUs />
      <BlogSection />
      <Footer />
    </main>
  );
}