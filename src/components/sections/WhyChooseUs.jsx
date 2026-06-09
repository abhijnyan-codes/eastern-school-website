import React from 'react';
import { motion } from 'framer-motion';
import { 
  HiOutlineAcademicCap, 
  HiOutlineUserGroup, 
  HiOutlineStar, 
  HiOutlineLightBulb, 
  HiOutlineShieldCheck, 
  HiOutlineTrendingUp 
} from 'react-icons/hi';

const WhyChooseUs = () => {
  const features = [
    {
      title: "Quality Education",
      desc: "Strong academic foundations that help students achieve excellence.",
      icon: <HiOutlineAcademicCap size={28} />
    },
    {
      title: "Dedicated Faculty",
      desc: "Experienced teachers committed to student success.",
      icon: <HiOutlineUserGroup size={28} />
    },
    {
      title: "Holistic Development",
      desc: "Encouraging academic, cultural, and personal growth.",
      icon: <HiOutlineStar size={28} />
    },
    {
      title: "Student-Centered Learning",
      desc: "Supporting every student's individual learning journey.",
      icon: <HiOutlineLightBulb size={28} />
    },
    {
      title: "Discipline & Values",
      desc: "Building character, responsibility, and integrity.",
      icon: <HiOutlineShieldCheck size={28} />
    },
    {
      title: "Future-Focused Approach",
      desc: "Preparing students for higher education and future opportunities.",
      icon: <HiOutlineTrendingUp size={28} />
    }
  ];

  // Animation variants for staggered grid loading
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#2563EB] font-bold tracking-widest uppercase text-sm"
          >
            Why Choose Eastern
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-[#111827] mt-4 mb-6"
          >
            Why Parents Choose Eastern
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Providing quality education, strong values, and a supportive environment where every student can learn, grow, and succeed.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 group"
            >
              {/* Icon Container */}
              <div className="w-14 h-14 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center mb-6 group-hover:bg-[#2563EB] group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              
              {/* Text Content */}
              <h3 className="text-xl font-bold text-[#111827] mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Highlight Quote Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 bg-slate-50 border border-gray-100 rounded-3xl p-10 md:p-14 text-center relative overflow-hidden"
        >
          {/* Subtle Decorative Quotes */}
          <div className="absolute top-4 left-6 text-8xl text-gray-200/50 font-serif leading-none select-none">"</div>
          <div className="absolute bottom-[-20px] right-6 text-8xl text-gray-200/50 font-serif leading-none select-none">"</div>
          
          <h3 className="text-2xl md:text-4xl font-display font-bold text-[#111827] relative z-10 italic">
            "Transforming Ambition Into Reality"
          </h3>
          <div className="w-16 h-1 bg-[#2563EB] mx-auto mt-6 rounded-full relative z-10"></div>
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseUs;