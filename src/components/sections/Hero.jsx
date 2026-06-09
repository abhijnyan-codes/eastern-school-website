import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi';

const Hero = () => {
   const bgImages = [

    "/images/school-building.jpg", 

    "/images/photo1.jpg", 

    "/images/photo2.jpg",

    "/images/photo3.jpg"

  ];

  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [bgImages.length]);

  return (
    <section className="relative w-full h-[calc(100vh-80px)] mt-20 overflow-hidden flex flex-col">
      
      {/* ── Rotating Background Images ── */}
      <div className="absolute inset-0 z-0 bg-black">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={currentBg}
            src={bgImages[currentBg]}
            alt="Eastern Senior Secondary Campus"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* ── SOFTER Gradient Overlay ── */}
        {/* Changed from solid zinc to black/70 so the whole photo shows through beautifully */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent z-10"></div>
      </div>

      {/* ── Ultra Minimal Text ── */}
      <div className="relative z-20 flex-grow flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-xl text-left">
          
          <motion.h1 
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            /* Added a strong drop-shadow to keep text readable against the brighter background */
            className="text-4xl sm:text-5xl md:text-6xl font-display text-[#F9F6EE] font-bold leading-[1.1] mb-6 tracking-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.7)]"
          >
            Welcome to Eastern Senior Secondary School.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
            className="text-lg sm:text-xl text-white/95 mb-8 font-sans font-light leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
          >
            Empowering students from Narayanpur and beyond with quality education, deep-rooted values, and the discipline to succeed.
          </motion.p>
          
          <motion.button 
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
            className="flex items-center gap-2 bg-[#F9F6EE] text-blue-900 px-8 py-3.5 rounded-sm font-sans font-semibold text-sm hover:bg-white transition-colors tracking-widest uppercase shadow-xl"
          >
            Admissions Open <HiOutlineArrowRight className="w-5 h-5" />
          </motion.button>
          
        </div>
      </div>

    </section>
  );
};

export default Hero;