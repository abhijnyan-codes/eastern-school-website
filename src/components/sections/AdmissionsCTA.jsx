import React from 'react';
import { motion } from 'framer-motion';
import { HiCheck, HiOutlineArrowRight } from 'react-icons/hi';

const AdmissionsCTA = () => {
  const highlights = [
    "Classes VI–XII",
    "Experienced Faculty",
    "Quality Education",
    "Safe Learning Environment"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="relative w-full bg-[#0F172A] py-24 md:py-32 overflow-hidden">
      
      {/* --- Animated Background Blobs --- */}
      { }
      {/* Top Left Blob */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, 40, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-32 w-96 h-96 bg-[#2563EB] rounded-full mix-blend-screen filter blur-[128px] opacity-30 pointer-events-none"
      />
      {/* Bottom Right Blob */}
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-32 -right-32 w-[30rem] h-[30rem] bg-blue-400 rounded-full mix-blend-screen filter blur-[128px] opacity-20 pointer-events-none"
      />

      { }
      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col items-center"
        >
          {/* Small Label */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block bg-blue-900/50 border border-blue-500/30 text-blue-300 font-bold tracking-widest uppercase text-xs px-4 py-1.5 rounded-full backdrop-blur-sm">
              Admissions Open For 2026–27
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
            Begin Your Journey <br className="hidden md:block" /> With Eastern
          </motion.h2>

          {/* Description */}
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
            Join a learning community built on academic excellence, discipline, values, and holistic development. Admissions are now open for Classes VI–XII.
          </motion.p>

          { }
          {/* Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16">
            <button className="w-full sm:w-auto bg-[#2563EB] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-600 transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 group">
              Apply For Admission 
              <HiOutlineArrowRight className="transform group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto bg-transparent border border-slate-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 hover:border-slate-500 transition-all">
              Contact Us
            </button>
          </motion.div>

          { }
          {/* Highlights List */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 pt-8 border-t border-slate-700/50 w-full max-w-3xl">
            {highlights.map((highlight, i) => (
              <div key={i} className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 text-[#3B82F6] flex items-center justify-center">
                  <HiCheck size={14} />
                </div>
                {highlight}
              </div>
            ))}
          </motion.div>
          
        </motion.div>

      </div>
    </section>
  );
};

export default AdmissionsCTA;