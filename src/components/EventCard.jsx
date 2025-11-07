// src/components/EventCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Crown, Star } from 'lucide-react';

const EventCard = ({ event, onClick }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'GHC'
    }).format(price);
  };

  return (
    <motion.div
      whileHover={{ 
        scale: 1.03,
        y: -10,
        transition: { duration: 0.3 }
      }}
      whileTap={{ scale: 0.98 }}
      className="glass-effect rounded-2xl overflow-hidden cursor-pointer group"
      onClick={() => onClick(event)}
    >
      {/* Event Image */}
      <div className="relative overflow-hidden h-48">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* VIP Badge */}
        {event.vip && (
          <div className="absolute top-4 left-4 bg-luxury-gold text-luxury-dark px-3 py-1 rounded-full flex items-center space-x-1">
            <Crown className="w-3 h-3" />
            <span className="text-xs font-semibold">VIP</span>
          </div>
        )}

        {/* Featured Badge */}
        {event.featured && (
          <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full flex items-center space-x-1">
            <Star className="w-3 h-3" />
            <span className="text-xs font-semibold">Featured</span>
          </div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
      </div>

      {/* Event Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-semibold text-white group-hover:text-luxury-gold transition-colors duration-300 flex-1 pr-4">
            {event.title}
          </h3>
          <div className="text-luxury-gold font-bold text-lg">
            {formatPrice(event.price)}
          </div>
        </div>

        <p className="text-gray-300 text-sm mb-4 line-clamp-2">
          {event.description}
        </p>

        {/* Event Details */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-gray-400">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{event.location}</span>
          </div>
        </div>

        {/* Category Tag */}
        <div className="mt-4">
          <span className="inline-block bg-white/10 text-white px-3 py-1 rounded-full text-xs">
            {event.category}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;