import Nav from './components/Nav';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Customize from './components/Customize';
import ShopByOccasion from './components/ShopByOccasion';
import InstagramStrip from './components/InstagramStrip';
import Proof from './components/Proof';
import ClientDiaries from './components/ClientDiaries';
import About from './components/About';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import StickyCTA from './components/StickyCTA';

export default function App() {
  return (
    <div className="bg-paper pb-16 lg:pb-0">
      <Nav />
      <Hero />
      <TrustBar />
      <Customize />
      <ShopByOccasion />
      <InstagramStrip />
      <Proof />
      <ClientDiaries />
      <About />
      <FAQ />
      <Contact />
      <Footer />
      <ChatBot />
      <StickyCTA />
    </div>
  );
}
