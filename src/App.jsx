import React, { Suspense } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FutureGames from './components/FutureGames';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import GlobalBackground from './components/GlobalBackground';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <div className="min-h-screen relative">
      <CustomCursor />
      <GlobalBackground />
      <Navbar />
      <Hero />
      <About />
      <FutureGames />
      <Services />
      <Testimonials />
      <Contact />
    </div>
  );
}

export default App;
