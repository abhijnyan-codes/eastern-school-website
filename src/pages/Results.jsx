import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { HiCheckCircle, HiOutlineChevronDown } from "react-icons/hi";
import { Link } from 'react-router-dom'; 
import { HiOutlineArrowLeft } from 'react-icons/hi';

// --- Animated Counter Component ---
const CountUp = ({ end, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    } else {
      setCount(0);
    }
  }, [end, isInView]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const Results = () => {
  const [activeTab, setActiveTab] = useState("HSLC");
  const [expandedYear, setExpandedYear] = useState("2025");

  // --- Placeholder Data ---
  const stats = [
    { label: "Pass Percentage", value: 100, suffix: "%" },
    { label: "Students Above 90%", value: 20, suffix: "+" },
    { label: "Distinctions", value: 50, suffix: "+" },
    { label: "Highest Score", value: 95, suffix: "%" },
  ];

  const highlights = [
    "100% Pass Percentage",
    "Consistent Board Results",
    "Students Scoring Above 90%",
    "Dedicated Faculty Support",
    "Focus on Academic Excellence"
  ];

  const toppersData = {
    HSLC: [
      { name: "Ananya Das", percentage: "96.8", year: "2025", position: "1st", img: "/api/placeholder/150/150" },
      { name: "Rahul Gogoi", percentage: "95.4", year: "2025", position: "2nd", img: "/api/placeholder/150/150" },
      { name: "Priya Sharma", percentage: "94.2", year: "2025", position: "3rd", img: "/api/placeholder/150/150" },
      { name: "Bikash Borah", percentage: "93.8", year: "2025", position: "4th", img: "/api/placeholder/150/150" },
    ],
    "HS Science": [
      { name: "Sneha Kalita", percentage: "95.2", year: "2025", position: "1st", img: "/api/placeholder/150/150" },
      { name: "Rohan Phukan", percentage: "94.1", year: "2025", position: "2nd", img: "/api/placeholder/150/150" },
      { name: "Kritika Roy", percentage: "92.5", year: "2025", position: "3rd", img: "/api/placeholder/150/150" },
    ],
    "HS Arts": [
      { name: "Pallavi Baruah", percentage: "94.8", year: "2025", position: "1st", img: "/api/placeholder/150/150" },
      { name: "Arunav Dutta", percentage: "93.0", year: "2025", position: "2nd", img: "/api/placeholder/150/150" },
      { name: "Manash Das", percentage: "91.5", year: "2025", position: "3rd", img: "/api/placeholder/150/150" },
    ]
  };

  const timelineData = [
    { year: "2025", details: "Secured 100% pass rate. 24 students scored above 90% in aggregate across all streams." },
    { year: "2024", details: "HSLC highest score 95.8%. Science stream saw 15 distinctions, Arts stream secured 12." },
    { year: "2023", details: "State top 10 rank holder in HSLC. Overall pass percentage of 99.2%." },
    { year: "2022", details: "Record-breaking results post-pandemic with 18 students crossing the 90% threshold." },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      
      {/* ─── HERO SECTION ─── */}
      <section className="relative pt-32 pb-24 bg-slate-50 overflow-hidden border-b border-gray-100">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#111827 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          
          {/* Back Button */}
          <Link to="/#academics" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#2563EB] font-semibold text-sm mb-8 transition-colors">
            <HiOutlineArrowLeft /> Back to Academics
          </Link>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-[#2563EB] font-bold tracking-widest uppercase text-sm">Academic Achievements</span>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-[#111827] mt-4 mb-6">Celebrating Student Success</h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Recognizing the hard work, dedication, and outstanding achievements of our students in HSLC and Higher Secondary examinations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── STATS SECTION ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6"
              >
                <div className="text-5xl font-display font-bold text-[#2563EB] mb-2">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TOP PERFORMERS TABS & GRID ─── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-[#111827] mb-8">Meet Our Top Performers</h2>
            
            {/* Tab Navigation */}
            <div className="inline-flex bg-white p-1 rounded-xl shadow-sm border border-gray-100">
              {Object.keys(toppersData).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${
                    activeTab === tab 
                      ? "bg-[#2563EB] text-white shadow-md" 
                      : "text-gray-500 hover:text-[#111827] hover:bg-gray-50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {toppersData[activeTab].map((student, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 relative group"
                >
                  {/* Position Badge */}
                  <div className="absolute top-4 right-4 bg-[#111827] text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                    {student.position}
                  </div>
                  
                  <div className="flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden mb-5 border-4 border-slate-50 group-hover:border-blue-50 transition-colors">
                      <img src={student.img} alt={student.name} className="w-full h-full object-cover" />
                    </div>
                    
                    {/* Percentage Prominent */}
                    <div className="text-4xl font-display font-bold text-[#2563EB] mb-1">
                      {student.percentage}%
                    </div>
                    
                    <h3 className="text-lg font-bold text-[#111827]">{student.name}</h3>
                    <p className="text-sm text-gray-500 font-medium">{activeTab} Topper {student.year}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* ─── HIGHLIGHTS STRIP ─── */}
      <section className="py-12 bg-[#2563EB] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {highlights.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-2"
              >
                <HiCheckCircle className="text-blue-200 text-xl" />
                <span className="font-semibold text-sm tracking-wide">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HALL OF ACHIEVEMENT (TIMELINE) ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#2563EB] font-bold tracking-widest uppercase text-sm">Our Legacy</span>
            <h2 className="text-4xl font-display font-bold text-[#111827] mt-3">Hall of Achievement</h2>
          </div>

          <div className="space-y-4">
            {timelineData.map((data, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`border rounded-2xl transition-all duration-300 ${expandedYear === data.year ? 'border-[#2563EB] shadow-md bg-blue-50/30' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <button 
                  onClick={() => setExpandedYear(expandedYear === data.year ? null : data.year)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-2xl font-display font-bold text-[#111827]">{data.year} Results</span>
                  <HiOutlineChevronDown className={`text-xl transition-transform duration-300 ${expandedYear === data.year ? 'rotate-180 text-[#2563EB]' : 'text-gray-400'}`} />
                </button>
                
                <AnimatePresence>
                  {expandedYear === data.year && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0 text-gray-600 leading-relaxed">
                        {data.details}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA SECTION ─── */}
      <section className="py-24 bg-slate-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#111827] mb-8">Join Our Growing Legacy of Academic Excellence</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-[#2563EB] text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-600/20">
              Apply for Admission →
            </button>
            <button className="w-full sm:w-auto bg-white text-[#111827] border border-gray-200 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Results;