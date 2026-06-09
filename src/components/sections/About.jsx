import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi';

const About = () => {
  const stats = [
    { value: "2019", label: "Since" },
    { value: "VI–XII", label: "Classes" },
    { value: "20+", label: "Faculty" },
    { value: "500+", label: "Students" }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* ── Left Side: Image Composition ── */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative max-w-md mx-auto lg:mx-0 w-full"
          >
            {/* Gray Background Block */}
            <div className="absolute top-[10%] left-[15%] w-[85%] h-[90%] bg-zinc-100 rounded-sm z-0"></div>
            
            {/* Main Image */}
            <div className="relative z-10 w-[85%] rounded-sm overflow-hidden shadow-2xl aspect-[4/5]">
              <img 
                src="/images/prayer.jpg" 
                alt="Students studying at Eastern Senior Secondary School" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Experience Badge - Scaled down and moved to bottom-left */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-4 -left-2 sm:-left-6 bg-[#2563EB] text-white p-4 sm:p-5 rounded-sm shadow-xl z-20"
            >
              <p className="font-display text-3xl sm:text-4xl font-bold text-white mb-0.5">2019</p>
              <p className="font-sans text-xs text-blue-100 font-medium uppercase tracking-wider">Year Established</p>
            </motion.div>
          </motion.div>

          {/* ── Right Side: Text Content ── */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center mt-12 lg:mt-0"
          >
            <span className="text-zinc-500 font-sans font-bold tracking-[0.2em] uppercase text-xs sm:text-sm mb-4 block">
              About Eastern
            </span>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-zinc-900 font-bold leading-tight mb-6">
              Quality Education Rooted in Values
            </h2>
            
            <p className="text-base sm:text-lg text-zinc-600 mb-10 font-sans font-light leading-relaxed">
              Since 2019, Eastern Senior Secondary School has been committed to providing quality education to students from Narayanpur and surrounding communities. Through academic excellence, discipline, and strong values, we strive to help every student reach their full potential and prepare for future success.
            </p>

            {/* ── Clean Stats Grid ── */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 mb-12">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 mb-1">
                    {stat.value}
                  </span>
                  <span className="font-sans text-sm text-zinc-500 font-medium uppercase tracking-widest">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div>
              <a href="#about" className="inline-flex items-center gap-2 bg-zinc-900 text-[#F9F6EE] px-8 py-3.5 rounded-sm font-sans font-semibold text-sm hover:bg-zinc-800 transition-colors tracking-widest uppercase shadow-md w-max">
                About Eastern <HiOutlineArrowRight className="w-4 h-4" />
              </a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;