// src/components/EventsGrid.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EventCard from './EventCard';
import EventModal from './EventModal';
import { events } from '../data/event';

const EventsGrid = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filter, setFilter] = useState('all');

  const categories = ['all', ...new Set(events.map(event => event.category))];

  const filteredEvents = events.filter(event => 
    filter === 'all' || event.category === filter
  );

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const handleBookEvent = (event, userInfo) => {
    // console.log('Booking event:', event);
    // console.log('User info:', userInfo);
    // In a real app, you would send this data to your backend
    // alert(`Booking request sent for ${event.title}! You will be redirected to WhatsApp.`);
  };

  return (
    <section className="py-20 luxury-gradient">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-display font-bold text-white mb-6">
            Upcoming <span className="gold-gradient">Events</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover our curated selection of premium entertainment experiences. 
            From exclusive concerts to luxury galas, find your next unforgettable moment.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {categories.map(category => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(category)}
              className={`px-6 py-3 rounded-full font-semibold capitalize transition-all duration-300 ${
                filter === category 
                  ? 'bg-luxury-gold text-luxury-dark' 
                  : 'glass-effect text-white hover:bg-white/10'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Events Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                layout
              >
                <EventCard 
                  event={event} 
                  onClick={handleEventClick}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredEvents.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-gray-400 text-xl">
              No events found for the selected category.
            </div>
          </motion.div>
        )}
      </div>

      {/* Event Modal */}
      <EventModal
        event={selectedEvent}
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onBook={handleBookEvent}
      />
    </section>
  );
};

export default EventsGrid;