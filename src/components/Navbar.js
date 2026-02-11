import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'text-blue-200 font-bold' : 'hover:text-blue-200';
  };

  return (
    <nav className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white shadow-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/">
          <motion.div
            className="text-xl font-bold flex items-center group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
              <span className="text-white text-xl">🏥</span>
            </div>
            <div>
              <div className="text-white font-bold text-lg">Star Medical Store</div>
              <div className="text-blue-200 text-xs">Healthcare You Trust</div>
            </div>
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          <Link to="/" className={`${isActive('/')} transition-colors`}>Home</Link>
          <Link to="/about" className={`${isActive('/about')} transition-colors`}>About</Link>
          <Link to="/services" className={`${isActive('/services')} transition-colors`}>Products</Link>
          <Link to="/contact" className={`${isActive('/contact')} transition-colors`}>Contact</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={toggleMenu}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          className="md:hidden bg-gradient-to-r from-blue-700 to-indigo-800"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="container mx-auto px-4 py-3 flex flex-col space-y-3">
            <Link to="/" className={`${isActive('/')} transition-colors py-2`} onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/about" className={`${isActive('/about')} transition-colors py-2`} onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/services" className={`${isActive('/services')} transition-colors py-2`} onClick={() => setIsOpen(false)}>Products</Link>
            <Link to="/contact" className={`${isActive('/contact')} transition-colors py-2`} onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;