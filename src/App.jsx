import { Header } from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import ProductCarousel from './components/ProductCarousel/ProductCarousel';
import AboutSection from './components/AboutSection/AboutSection';
import ProductionSection from './components/ProductionSection/ProductionSection';
import ReviewsSection from './components/ReviewsSection/ReviewsSection';
import Footer from './components/Footer/Footer';
import InfoSections from './components/InfoSections';
import { SwiperSection } from './components/SwiperSection/SwiperSection';

function App() {
  return (
    <>
      <Header />
      <HeroSection />
      <SwiperSection />
      <AboutSection />
      <ProductionSection />
      {/* <InfoSections /> */}
      <ProductCarousel />
      <ReviewsSection />
      <Footer />
    </>
  );
}

export default App;
