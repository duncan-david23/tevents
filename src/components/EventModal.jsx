// src/components/EventModal.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin, Crown, Star, Send } from 'lucide-react';

const EventModal = ({ event, isOpen, onClose, onBook }) => {
  const [userInfo, setUserInfo] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [step, setStep] = useState(1);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      onBook(event, userInfo);
      onClose();
      setStep(1);
      setUserInfo({ name: '', phone: '', email: '' });
    }
  };

  const sendWhatsAppMessage = () => {
    const message = `Hello! I would like to book tickets for:\n\nEvent: ${event.title}\nDate: ${formatDate(event.date)}\nTime: ${event.time}\nLocation: ${event.location}\nPrice: ${formatPrice(event.price)}\n\nMy Details:\nName: ${userInfo.name}\nPhone: ${userInfo.phone}\nEmail: ${userInfo.email}\n\nPlease confirm my booking.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/233556664343?text=${encodedMessage}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="bg-luxury-charcoal rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative">
            <img 
              src={event.image} 
              alt={event.title}
              className="w-full h-64 object-cover rounded-t-2xl"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            {event.vip && (
              <div className="absolute top-4 left-4 bg-luxury-gold text-luxury-dark px-4 py-2 rounded-full flex items-center space-x-2">
                <Crown className="w-4 h-4" />
                <span className="font-semibold">VIP Event</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-8">
            {step === 1 ? (
              <>
                <h2 className="text-3xl font-display font-bold text-white mb-4">
                  {event.title}
                </h2>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {event.description}
                </p>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-luxury-gold" />
                    <div>
                      <div className="text-white font-semibold">{formatDate(event.date)}</div>
                      <div className="text-gray-400 text-sm">{event.time}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-luxury-gold" />
                    <div>
                      <div className="text-white font-semibold">Location</div>
                      <div className="text-gray-400 text-sm">{event.location}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-gray-400 text-sm">Starting from</div>
                    <div className="text-2xl font-bold text-luxury-gold">
                      {formatPrice(event.price)}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-gray-400 text-sm">Category</div>
                    <div className="text-white font-semibold">{event.category}</div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep(2)}
                  className="w-full bg-luxury-gold text-luxury-dark py-4 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2"
                >
                  <Star className="w-5 h-5" />
                  <span>Book Now</span>
                </motion.button>
              </>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-display font-bold text-white mb-6">
                  Complete Your Booking
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-white mb-2 font-semibold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={userInfo.name}
                      onChange={(e) => setUserInfo({...userInfo, name: e.target.value})}
                      className="w-full bg-luxury-light border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-luxury-gold transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2 font-semibold">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={userInfo.phone}
                      onChange={(e) => setUserInfo({...userInfo, phone: e.target.value})}
                      className="w-full bg-luxury-light border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-luxury-gold transition-colors"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2 font-semibold">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={userInfo.email}
                      onChange={(e) => setUserInfo({...userInfo, email: e.target.value})}
                      className="w-full bg-luxury-light border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-luxury-gold transition-colors"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                <div className="flex space-x-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setStep(1)}
                    className="flex-1 border-2 border-gray-600 text-white py-4 rounded-xl font-semibold"
                  >
                    Back
                  </motion.button>
                  
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={sendWhatsAppMessage}
                    className="flex-1 bg-luxury-gold text-luxury-dark py-4 rounded-xl font-semibold flex items-center justify-center space-x-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>Complete Booking</span>
                  </motion.button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EventModal;