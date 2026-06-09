import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Academics from './components/sections/Academics';
import Gallery from './components/sections/Gallery';
import Faculty from './components/sections/Faculty';
import AdmissionsCTA from './components/sections/AdmissionsCTA';
import Footer from './components/layout/Footer'; // <-- Import Footer
import Results from './pages/Results';

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <WhyChooseUs />
      <Academics />
      <Gallery />
      <Faculty />
      <AdmissionsCTA />
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen font-sans">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<Results />} />
        </Routes>
        <Footer /> {/* <-- Add Footer here so it appears on all pages */}
      </div>
    </Router>
  );
}

export default App;