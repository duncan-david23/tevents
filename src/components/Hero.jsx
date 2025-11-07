// src/components/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, Star, Users, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen luxury-gradient relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-luxury-gold rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: 0 
            }}
            animate={{ 
              scale: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-luxury-gold" />
              <span className="text-sm text-white">Premium Entertainment Experiences</span>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-7xl font-display font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Where <span className="gold-gradient">Luxury</span> Meets Entertainment
            </motion.h1>

            <motion.p 
              className="text-xl text-gray-300 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Experience unforgettable moments at the world's most exclusive events. 
              From VIP concerts to luxury galas, your premium entertainment journey starts here.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Link to="/events">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-luxury-gold text-luxury-dark px-8 py-4 rounded-full font-semibold text-lg flex items-center space-x-2 w-full sm:w-auto justify-center"
                >
                  <Play className="w-5 h-5" />
                  <span>Explore Events</span>
                </motion.button>
              </Link>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-luxury-gold text-luxury-gold px-8 py-4 rounded-full font-semibold text-lg flex items-center space-x-2 w-full sm:w-auto justify-center"
              >
                <Star className="w-5 h-5" />
                <span>VIP Access</span>
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="grid grid-cols-3 gap-8 pt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-luxury-gold">500+</div>
                <div className="text-gray-400">Premium Events</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-luxury-gold">50K+</div>
                <div className="text-gray-400">VIP Members</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-luxury-gold">25+</div>
                <div className="text-gray-400">Countries</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Animated Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <motion.div
              animate={{ float: true }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass-effect rounded-2xl p-6 mb-8"
            >
              <div className="w-full h-64 bg-gradient-to-br from-luxury-gold to-purple-600 rounded-xl mb-4 flex items-center justify-center">
                <Users className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">VIP Concert Night</h3>
              <p className="text-gray-300">Exclusive backstage access with premium seating</p>
            </motion.div>

            <motion.div
              animate={{ float: true }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="glass-effect rounded-2xl p-6 ml-8"
            >
              <div className="w-full h-64 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl mb-4 flex items-center justify-center">
                <Star className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Luxury Gala</h3>
              <p className="text-gray-300">Black-tie event with celebrity guests</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;