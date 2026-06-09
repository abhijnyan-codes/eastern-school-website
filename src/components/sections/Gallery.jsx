import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(6); 

  const categories = ['All', 'Academics', 'Events', 'Sports', 'Cultural', 'Campus'];

  const galleryData = [
    { id: 1, src: '/api/placeholder/800/800', category: 'Events', title: 'Annual Function', year: '2025', size: 'large' },
    { id: 2, src: '/api/placeholder/400/800', category: 'Sports', title: 'Annual Sports Meet', year: '2024', size: 'tall' },
    { id: 3, src: '/api/placeholder/400/400', category: 'Cultural', title: 'Bihu Celebration', year: '2025', size: 'small' },
    { id: 4, src: '/api/placeholder/800/400', category: 'Academics', title: 'Science Exhibition', year: '2024', size: 'wide' },
    { id: 5, src: '/api/placeholder/400/400', category: 'Campus', title: 'Library Reading Session', year: '2024', size: 'small' },
    { id: 6, src: '/api/placeholder/800/800', category: 'Events', title: 'Republic Day Celebration', year: '2025', size: 'large' },
    { id: 7, src: '/api/placeholder/400/800', category: 'Academics', title: 'Smart Classroom Learning', year: '2024', size: 'tall' },
    { id: 8, src: '/api/placeholder/800/400', category: 'Cultural', title: 'Teachers Day', year: '2024', size: 'wide' },
    { id: 9, src: '/api/placeholder/400/400', category: 'Sports', title: 'Inter-House Basketball', year: '2024', size: 'small' },
    { id: 10, src: '/api/placeholder/400/400', category: 'Campus', title: 'School Playground', year: '2024', size: 'small' },
  ];

  // Filter logic
  const filteredGallery = activeCategory === 'All' 
    ? galleryData 
    : galleryData.filter(item => item.category === activeCategory);

  const visibleGallery = filteredGallery.slice(0, visibleCount);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setVisibleCount(6); 
  };

  const handleViewLess = () => {
    setVisibleCount(6);
    // Smoothly scroll back to the gallery section header
    const gallerySection = document.getElementById('gallery');
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getSizeClasses = (size) => {
    switch (size) {
      case 'large': return 'col-span-1 md:col-span-2 row-span-2';
      case 'wide': return 'col-span-1 md:col-span-2 row-span-1';
      case 'tall': return 'col-span-1 row-span-2';
      default: return 'col-span-1 row-span-1'; // small
    }
  };

  return (
    <section id="gallery" className="py-24 bg-white overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#2563EB] font-bold tracking-widest uppercase text-sm"
          >
            Our Gallery
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-[#111827] mt-4 mb-4"
          >
            Life at Eastern
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Capturing moments of learning, achievement, culture, and community.
          </motion.p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => handleCategoryChange(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-[#111827] text-white shadow-md'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-[#111827]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry / Bento Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px] grid-flow-dense"
        >
          <AnimatePresence>
            {visibleGallery.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${getSizeClasses(item.size)}`}
              >
                {/* Image */}
                <img 
                  src={item.src} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    <span className="inline-block px-3 py-1 bg-[#2563EB] text-white text-[10px] font-bold uppercase tracking-wider rounded-full mb-2">
                      {item.category}
                    </span>
                    <h3 className="text-white font-bold text-xl leading-tight mb-1">{item.title}</h3>
                    <p className="text-gray-300 text-sm font-medium">{item.year}</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More / View Less Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          {visibleCount < filteredGallery.length && (
            <button
              onClick={() => setVisibleCount((prev) => prev + 4)}
              className="px-8 py-3 rounded-full border-2 border-gray-200 text-gray-700 font-semibold hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
            >
              View More
            </button>
          )}

          {visibleCount > 6 && (
            <button
              onClick={handleViewLess}
              className="px-8 py-3 rounded-full border-2 border-gray-200 text-gray-700 font-semibold hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
            >
              View Less
            </button>
          )}
        </motion.div>

      </div>
    </section>
  );
};

export default Gallery;