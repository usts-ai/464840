import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TestimonialProps {
  id: number;
  name: string;
  location: string;
  text: string;
  avatar: string;
  rating: number;
}

const testimonials: TestimonialProps[] = [
  {
    id: 1,
    name: "Marie Dubois",
    location: "Montréal, Québec",
    text: "Notre séjour dans la villa en Martinique a été tout simplement magique. L'expérience culturelle immersive et l'accueil chaleureux ont fait de ces vacances un moment inoubliable pour toute notre famille.",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260",
    rating: 5
  },
  {
    id: 2,
    name: "Jean-Marc Laurent",
    location: "Fort-de-France, Martinique",
    text: "La découverte du Québec à travers cette plateforme a dépassé toutes nos attentes. L'hébergement était parfait et les activités proposées nous ont permis de vraiment nous immerger dans la culture locale.",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1260",
    rating: 5
  },
  {
    id: 3,
    name: "Sophie Tremblay",
    location: "Québec, Canada",
    text: "Un concept innovant qui permet de découvrir deux cultures fascinantes. Les produits locaux sur la marketplace sont authentiques et de grande qualité. Je recommande vivement cette expérience unique.",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260",
    rating: 4
  }
];

const Testimonials: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 1000 : -1000,
        opacity: 0
      };
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        x: direction < 0 ? 1000 : -1000,
        opacity: 0
      };
    }
  } as const;

  const [direction, setDirection] = useState(0);

  const handleNext = () => {
    setDirection(1);
    nextTestimonial();
  };

  const handlePrev = () => {
    setDirection(-1);
    prevTestimonial();
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Ce que disent nos clients
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Découvrez les témoignages de nos clients qui ont vécu l'expérience Québec-Martinique.
          </p>
        </motion.div>
        
        <div className="max-w-4xl mx-auto relative">
          <div className="rounded-3xl bg-white shadow-xl overflow-hidden relative z-10">
            <div className="p-8 md:p-12">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentTestimonial}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 }
                  }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-20 h-20 mb-6 rounded-full overflow-hidden border-4 border-[#40E0D0]">
                    <img 
                      src={testimonials[currentTestimonial].avatar} 
                      alt={testimonials[currentTestimonial].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex mb-6">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${
                          i < testimonials[currentTestimonial].rating
                            ? 'text-[#FFA500]'
                            : 'text-gray-300'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                      </svg>
                    ))}
                  </div>
                  <blockquote className="text-xl md:text-2xl italic font-light text-gray-800 mb-6">
                    "{testimonials[currentTestimonial].text}"
                  </blockquote>
                  <div className="font-bold text-lg">{testimonials[currentTestimonial].name}</div>
                  <div className="text-[#00BFFF]">{testimonials[currentTestimonial].location}</div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          
          {/* Decoration elements */}
          <motion.div
            className="absolute top-10 left-0 w-24 h-24 bg-[#40E0D0] opacity-30 rounded-full"
            animate={{ 
              y: [0, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-10 right-0 w-32 h-32 bg-[#FFA500] opacity-20 rounded-full"
            animate={{ 
              y: [0, 10, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{ 
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          />
          
          {/* Navigation Buttons */}
          <div className="flex justify-center mt-10 space-x-4">
            <motion.button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white shadow-md border border-gray-100 text-gray-600 hover:bg-gray-50"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <motion.button
              onClick={handleNext}
              className="p-3 rounded-full bg-white shadow-md border border-gray-100 text-gray-600 hover:bg-gray-50"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
          
          {/* Testimonial indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button 
                key={index}
                onClick={() => {
                  setDirection(index > currentTestimonial ? 1 : -1);
                  setCurrentTestimonial(index);
                }}
                className={`w-3 h-3 rounded-full transition-colors ${
                  currentTestimonial === index ? 'bg-[#00BFFF]' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
