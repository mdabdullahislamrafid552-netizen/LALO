import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { TrustBar } from './components/sections/TrustBar';
import { Services } from './components/sections/Services';
import { Results } from './components/sections/Results';
import { Packages } from './components/sections/Packages';
import { MobileService } from './components/sections/MobileService';
import { HowItWorks } from './components/sections/HowItWorks';
import { Gallery } from './components/sections/Gallery';
import { WhyChoose } from './components/sections/WhyChoose';
import { FAQ } from './components/sections/FAQ';
import { Booking } from './components/sections/Booking';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <Services />
        <Results />
        <Packages />
        <MobileService />
        <HowItWorks />
        <Gallery />
        <WhyChoose />
        <FAQ />
        <Booking />
      </main>

      <Footer />
    </div>
  );
}

export default App;
