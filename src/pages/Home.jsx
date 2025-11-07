// src/pages/Home.jsx
import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import EventsGrid from '../components/EventsGrid';

const Home = () => {
  return (
    <div className="min-h-screen luxury-gradient">
      <Header />
      <Hero />
      <EventsGrid />
    </div>
  );
};

export default Home;