import Header from '../components/Header';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import DripTest from '../components/DripTest';
import TrendingCollections from '../components/TrendingCollections';
import BuildYourEra from '../components/BuildYourEra';
import LifestyleBanner from '../components/LifestyleBanner';
import NewsSection from '../components/NewsSection';
import InstagramSection from '../components/InstagramSection';
import Footer from '../components/Footer';

const HomePage = () => {
    return (
        <div className="bg-brand-white min-h-screen">
            <Header />
            <Hero />

            <div className="relative z-10">
                <ProductGrid />
                <DripTest />
                <TrendingCollections />
                <BuildYourEra />
                <LifestyleBanner />
                <NewsSection />
                <InstagramSection />
            </div>

            <Footer />
        </div>
    );
};

export default HomePage;
