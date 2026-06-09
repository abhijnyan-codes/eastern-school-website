import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HiOutlineLocationMarker, 
  HiOutlinePhone, 
  HiOutlineMail, 
  HiOutlineClock,
  HiOutlineArrowRight
} from 'react-icons/hi';

const Footer = () => {
  const currentYear = new Date().getFullYear(); 

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/#about' },
    { name: 'Academics', path: '/#academics' },
    { name: 'Faculty', path: '/#faculty' },
    { name: 'Admissions', path: '/#admissions' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <footer className="bg-[#111827] text-white pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand & About */}
          <div className="space-y-6">
            {/* Stronger Logo Area */}
            <div className="flex flex-col">
              <span className="text-4xl font-display font-extrabold text-white leading-none tracking-tight">
                EASTERN
              </span>
              <span className="text-base font-bold text-[#3B82F6] leading-tight mt-1">
                Senior Secondary School
              </span>
            </div>

            <p className="text-blue-400 font-serif italic text-sm">
              "Transforming Ambition Into Reality"
            </p>
            <p className="text-gray-400 text-sm leading-relaxed pr-4">
              Providing quality education, discipline, and values to help students build a brighter future.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-[#2563EB] hover:text-white transition-all duration-300">
                {/* Facebook */}
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-[#2563EB] hover:text-white transition-all duration-300">
                {/* Instagram */}
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-[#2563EB] hover:text-white transition-all duration-300">
                {/* YouTube */}
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-[#2563EB] hover:translate-x-1 inline-block transition-all duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <HiOutlineLocationMarker className="text-[#2563EB] text-xl flex-shrink-0 mt-0.5" />
                <span>Narayanpur, Lakhimpur, <br />Assam, India</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <HiOutlinePhone className="text-[#2563EB] text-xl flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <HiOutlineMail className="text-[#2563EB] text-xl flex-shrink-0" />
                <span>admissions@easternschool.edu.in</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <HiOutlineClock className="text-[#2563EB] text-xl flex-shrink-0 mt-0.5" />
                <span>Mon–Sat: 8:00 AM – 3:00 PM <br /> Sunday: Closed</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Admissions CTA */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Admissions Open {currentYear}–{currentYear + 1}</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Join Eastern Senior Secondary School and become part of a learning community dedicated to excellence and growth.
            </p>
            <button className="bg-[#2563EB] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto shadow-md shadow-blue-600/20 group">
              Apply Now <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>

        {/* Bottom Footer Bar - Centered */}
        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {currentYear} Eastern Senior Secondary School. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;