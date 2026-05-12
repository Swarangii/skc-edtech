import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 1. Define your links here. 
  // You can use section IDs (e.g., '#about') for scrolling on the same page,
  // or full paths (e.g., '/support' or 'https://google.com') for different pages.
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Aim', path: '/aim' },
    { name: 'Support', path: '/support' }, 
    { name: 'Product', path: '/product' }
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0 font-extrabold text-2xl tracking-tighter text-blue-700"
          >
            SKC <span className="text-slate-800">Pvt. Ltd.</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center font-medium text-sm">
            {/* 2. Map through the object array instead of strings */}
            {navLinks.map((item) => (
              <a 
                key={item.name} 
                href={item.path} 
                className="text-slate-600 hover:text-blue-600 transition-colors"
              >
                {item.name}
              </a>
            ))}
            
            {/* Added an anchor tag around the button so it works as a link too */}
            <a href="/checkout">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 text-white px-5 py-2 rounded-full shadow-lg shadow-blue-600/30 font-semibold hover:bg-blue-700 transition-all"
              >
                Buy Marathon
              </motion.button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-blue-600 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-white border-b border-slate-200"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
            {/* 3. Update the mobile menu mapping as well */}
            {navLinks.map((item) => (
              <a 
                key={item.name} 
                href={item.path} 
                onClick={() => setIsMobileMenuOpen(false)} // Close menu when a link is clicked
                className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-md"
              >
                {item.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;