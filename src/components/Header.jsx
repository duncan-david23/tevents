// src/components/Header.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Crown, Calendar, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass-effect"
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              className="p-2 bg-luxury-gold rounded-full"
            >
              <Crown className="w-6 h-6 text-luxury-dark" />
            </motion.div>
            <span className="text-xl font-display font-bold gold-gradient">
              Tiger Events House
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`transition-all duration-300 hover:text-luxury-gold ${
                location.pathname === '/' ? 'text-luxury-gold font-semibold' : 'text-white'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/events" 
              className={`transition-all duration-300 hover:text-luxury-gold ${
                location.pathname === '/events' ? 'text-luxury-gold font-semibold' : 'text-white'
              }`}
            >
              Events
            </Link>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-luxury-gold text-luxury-dark px-6 py-2 rounded-full font-semibold flex items-center space-x-2"
              
            >
              <Calendar className="w-4 h-4" />
              <Link to='/events'>
                  <span>Book Now</span>
              </Link>
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pb-4 space-y-4"
          >
            <Link 
              to="/" 
              className="block py-2 text-white hover:text-luxury-gold"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/events" 
              className="block py-2 text-white hover:text-luxury-gold"
              onClick={() => setIsMenuOpen(false)}
            >
              Events
            </Link>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;