import { Layout } from './components/Layout';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProductsSection } from './components/ProductsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

function App() {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <ProductsSection />
      <WhyChooseUsSection />
    </Layout>
  );
}

export default App;
