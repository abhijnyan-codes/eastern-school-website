import React from 'react';
import { motion } from 'framer-motion';
import { 
  HiOutlineUserGroup, 
  HiOutlineBookOpen, 
  HiOutlineHeart, 
  HiOutlineAcademicCap 
} from 'react-icons/hi';

const Faculty = () => {
  const stats = [
    { label: "Faculty Members", value: "20+", icon: <HiOutlineUserGroup size={24} /> },
    { label: "Subject Specialists", value: "10+", icon: <HiOutlineBookOpen size={24} /> },
    { label: "Student Support", value: "100%", icon: <HiOutlineHeart size={24} /> },
    { label: "Classes Offered", value: "VI–XII", icon: <HiOutlineAcademicCap size={24} /> },
  ];

  const teachers = [
    { name: "Mr. Rajesh Dutta", subject: "Mathematics", qual: "M.Sc, B.Ed", exp: "12 Years Experience", img: "/api/placeholder/400/500" },
    { name: "Ms. Sunita Das", subject: "English Literature", qual: "M.A, B.Ed", exp: "8 Years Experience", img: "/api/placeholder/400/500" },
    { name: "Mr. Anil Barman", subject: "Physics", qual: "M.Sc", exp: "10 Years Experience", img: "/api/placeholder/400/500" },
    { name: "Mrs. Kavita Roy", subject: "Chemistry", qual: "M.Sc, B.Ed", exp: "15 Years Experience", img: "/api/placeholder/400/500" },
    { name: "Mr. Vikram Singh", subject: "Computer Science", qual: "MCA", exp: "7 Years Experience", img: "/api/placeholder/400/500" },
    { name: "Ms. Pooja Sharma", subject: "Biology", qual: "M.Sc", exp: "5 Years Experience", img: "/api/placeholder/400/500" },
    { name: "Mr. Rakesh Bora", subject: "History", qual: "M.A", exp: "9 Years Experience", img: "/api/placeholder/400/500" },
    { name: "Mrs. Anita Phukan", subject: "Geography", qual: "M.A, B.Ed", exp: "11 Years Experience", img: "/api/placeholder/400/500" },
  ];

  return (
    <section id="faculty" className="py-24 bg-white border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#2563EB] font-bold tracking-widest uppercase text-sm"
          >
            Our Faculty
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-[#111827] mt-4 mb-4"
          >
            Meet the People Behind Eastern
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Dedicated educators committed to nurturing academic excellence, discipline, and student success.
          </motion.p>
        </div>

        {/* Stats Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border border-gray-100 text-center">
              <div className="text-[#2563EB] mb-3">{stat.icon}</div>
              <div className="text-2xl font-bold text-[#111827] mb-1">{stat.value}</div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Featured Principal Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-blue-50/50 border border-blue-100 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 mb-20 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-500 group"
        >
          {/* Larger Photo */}
          <div className="w-56 h-56 md:w-64 md:h-64 flex-shrink-0 rounded-2xl overflow-hidden shadow-md bg-white">
            <img 
              src="/api/placeholder/600/600" 
              alt="Principal" 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          
          {/* Principal Details */}
          <div className="text-center md:text-left flex-1">
            <h3 className="text-3xl font-display font-bold text-[#111827]">Dr. Arup Kumar Sharma</h3>
            <div className="inline-block bg-[#2563EB] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mt-2 mb-6">
              Principal
            </div>
            <p className="text-xl text-gray-700 italic leading-relaxed font-medium">
              "Education is not only about academic success but also about building character, confidence, and values."
            </p>
          </div>
        </motion.div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((teacher, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
            >
              {/* Image & Hover Overlay */}
              <div className="relative w-full h-64 rounded-xl overflow-hidden mb-5">
                <img 
                  src={teacher.img} 
                  alt={teacher.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Fade-in Information */}
                <div className="absolute inset-0 bg-[#111827]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-4 backdrop-blur-sm">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="block text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Qualification</span>
                    <span className="block text-white font-medium mb-4">{teacher.qual}</span>
                    
                    <span className="block text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Experience</span>
                    <span className="block text-white font-medium">{teacher.exp}</span>
                  </div>
                </div>
              </div>

              {/* Name & Subject */}
              <div className="text-center px-2 pb-2">
                <h4 className="text-lg font-bold text-[#111827] mb-1">{teacher.name}</h4>
                <p className="text-sm font-semibold text-[#2563EB]">{teacher.subject}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Faculty;