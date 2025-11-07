// src/pages/Events.jsx
import React from 'react';
import Header from '../components/Header';
import EventsGrid from '../components/EventsGrid';

const Events = () => {
  return (
    <div className="min-h-screen luxury-gradient">
      <Header />
      <EventsGrid />
    </div>
  );
};

export default Events;