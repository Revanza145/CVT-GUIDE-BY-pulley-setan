import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import TentangCvt from './components/sections/TentangCvt';
import KomponenCvt from './components/sections/KomponenCvt';
import CvtRecommendation from './components/sections/CvtRecommendation';
import TipsPerawatan from './components/sections/TipsPerawatan';
import Artikel from './components/sections/Artikel';
import About from './components/sections/About';
import HubungiKami from './components/sections/HubungiKami';
import Footer from './components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white scroll-smooth selection:bg-red-600 selection:text-white">
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <TentangCvt />
        <KomponenCvt />
        <CvtRecommendation />
        <TipsPerawatan />
        <Artikel />
        <About />
        <HubungiKami />
      </main>
      <Footer />
    </div>
  );
}
