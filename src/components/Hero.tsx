import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const Hero: React.FC = () => {
  const controls = useAnimation();
  
  useEffect(() => {
    controls.start({
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    });
  }, [controls]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/20"></div>
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="container mx-auto px-6 z-10 flex flex-col items-center">
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl text-white font-bold text-center leading-tight mb-6"
            initial={{ y: 50, opacity: 0 }}
            animate={controls}
          >
            Découvrez l'alliance parfaite entre
            <span className="block mt-2">
              <span className="text-[#40E0D0]">Québec</span> et <span className="text-[#FFA500]">Martinique</span>
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-white text-center max-w-3xl mx-auto mb-10"
            initial={{ y: 50, opacity: 0 }}
            animate={controls}
            transition={{ delay: 0.2 }}
          >
            Une expérience immersive d'hébergements premium et de découvertes culturelles uniques.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
            initial={{ y: 50, opacity: 0 }}
            animate={controls}
            transition={{ delay: 0.4 }}
          >
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white font-semibold rounded-full shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              Explorer nos hébergements
            </motion.button>
            <motion.button
              className="px-8 py-4 bg-white text-[#00BFFF] font-semibold rounded-full shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              Découvrir les expériences
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{ 
              delay: 1, 
              duration: 1.5, 
              repeat: Infinity,
              repeatType: "loop" 
            }}
          >
            <svg 
              className="w-8 h-8 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M19 14l-7 7m0 0l-7-7m7 7V3" 
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
