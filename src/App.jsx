import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import MarqueeDivider from './components/MarqueeDivider/MarqueeDivider';
import Mission from './components/Mission/Mission';
import WhatWeDo from './components/WhatWeDo/WhatWeDo';
import HowItWorks from './components/HowItWorks/HowItWorks';
import Vision from './components/Vision/Vision';
import WhatsNext from './components/WhatsNext/WhatsNext';
import GetInvolved from './components/GetInvolved/GetInvolved';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <MarqueeDivider />
        <Mission />
        <WhatWeDo />
        <HowItWorks />
        <Vision />
        <WhatsNext />
        <GetInvolved />
      </main>
      <Footer />
    </>
  );
}
