import React from 'react';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import LiveDemo from './components/LiveDemo';
import MoodMapping from './components/MoodMapping';
import TechStack from './components/TechStack';
import About from './components/About';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <HowItWorks />
      <LiveDemo />
      <MoodMapping />
      <TechStack />
      <About />
      <Footer />
    </div>
  );
}

export default App;