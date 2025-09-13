import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  const menuItems = [
    { id: 1, label: 'Hébergements', href: '#hebergements' },
    { id: 2, label: 'Services', href: '#services' },
    { id: 3, label: 'Marketplace', href: '#marketplace' },
    { id: 4, label: 'À propos', href: '#apropos' },
    { id: 5, label: 'Contact', href: '#contact' },
  ];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          <span className={`text-2xl font-bold ${scrolled ? 'text-[#00BFFF]' : 'text-white'}`}>
            Vivre Ensemble
          </span>
          <span className={`text-2xl font-bold ml-2 ${scrolled ? 'text-[#FFA500]' : 'text-white'}`}>
            Québec-Martinique
          </span>
        </motion.div>
        
        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8">
          {menuItems.map((item) => (
            <motion.a
              key={item.id}
              href={item.href}
              className={`font-medium transition-colors ${
                scrolled ? 'text-gray-800 hover:text-[#00BFFF]' : 'text-white hover:text-[#FFA500]'
              }`}
              whileHover={{ scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              {item.label}
            </motion.a>
          ))}
          <motion.button
            className={`px-5 py-2 rounded-full font-medium ${
              scrolled 
                ? 'bg-gradient-to-r from-[#00BFFF] to-[#40E0D0] text-white' 
                : 'bg-white text-[#00BFFF]'
            }`}
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            Réserver
          </motion.button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 focus:outline-none ${scrolled ? 'text-gray-800' : 'text-white'}`}
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M6 18L18 6M6 6l12 12" 
                />
              ) : (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className={`absolute w-full bg-white shadow-lg md:hidden ${mobileMenuOpen ? 'block' : 'hidden'}`}
        initial={{ opacity: 0, height: 0 }}
        animate={{ 
          opacity: mobileMenuOpen ? 1 : 0, 
          height: mobileMenuOpen ? 'auto' : 0 
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="container mx-auto px-4 py-4">
          {menuItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="block py-3 text-gray-800 hover:text-[#00BFFF] font-medium border-b border-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            className="mt-4 w-full py-3 px-5 rounded-full font-medium bg-gradient-to-r from-[#00BFFF] to-[#40E0D0] text-white"
            onClick={() => setMobileMenuOpen(false)}
          >
            Réserver
          </button>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Header;
