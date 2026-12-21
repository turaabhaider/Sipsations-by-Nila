import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DrinksSection } from './components/DrinksSection';
import { CommunitySection } from './components/CommunitySection';
import { BartendingSection } from './components/BartendingSection';
import { AboutSection } from './components/AboutSection';
import { EventsGallerySection } from './components/EventsGallerySection';
import { ContactSection } from './components/ContactSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#252B28]">
      <Navbar />
      <main>
        <Hero />
        <DrinksSection />
        <CommunitySection />
        <BartendingSection />
        <AboutSection />
        <EventsGallerySection />
        <ContactSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;