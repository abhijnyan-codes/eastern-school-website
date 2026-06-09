import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Handle scroll effect for Navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to section if there's a hash in the URL (e.g., /#academics)
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/#about' },
    { name: 'Academics', path: '/#academics' },
    { name: 'Results', path: '/results' },
  ];

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-white/95 backdrop-blur-md py-4 border-gray-100 shadow-sm' : 'bg-white py-5 border-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="flex flex-col">
          <span className="text-2xl font-display font-bold text-[#111827] leading-none">Eastern</span>
          <span className="text-[10px] font-bold text-[#2563EB] tracking-widest uppercase mt-1">Senior Secondary</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <Link 
              key={index} 
              to={link.path}
              className="text-sm font-semibold text-gray-600 hover:text-[#2563EB] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <button className="bg-[#2563EB] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors shadow-md shadow-blue-600/20">
            Admissions
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-2xl text-[#111827]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-lg py-4 px-6 flex flex-col gap-4">
          {navLinks.map((link, index) => (
            <Link 
              key={index} 
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-semibold text-gray-800 py-2 border-b border-gray-50"
            >
              {link.name}
            </Link>
          ))}
          <button className="bg-[#2563EB] text-white px-6 py-3 rounded-lg text-sm font-semibold mt-2">
            Admissions
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;