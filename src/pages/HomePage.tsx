import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Hebergements from '../components/Hebergements';
import Services from '../components/Services';
import Marketplace from '../components/Marketplace';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="relative">
      <Header />
      <Hero />
      <Hebergements />
      <Services />
      <Marketplace />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default HomePage;
