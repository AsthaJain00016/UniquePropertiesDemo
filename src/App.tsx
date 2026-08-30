import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import PropertySearch from '@/components/PropertySearch';
import WhyUs from '@/components/WhyUs';
import Locations from '@/components/Locations';
import Testimonials from '@/components/Testimonials';
import InstagramFeed from '@/components/InstagramFeed';
import FinalCTA from '@/components/FinalCTA';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ink-deep text-ivory">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <PropertySearch />
        <WhyUs />
        <Locations />
        <Testimonials />
        <InstagramFeed />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
