import React from 'react';
import { motion } from 'framer-motion';

interface HebergementProps {
  id: number;
  title: string;
  location: string;
  price: string;
  image: string;
  rating: number;
  type: string;
}

const hebergements: HebergementProps[] = [
  {
    id: 1,
    title: "Villa Vue sur Mer",
    location: "Fort-de-France, Martinique",
    price: "385€ / nuit",
    image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1260",
    rating: 4.9,
    type: "Villa"
  },
  {
    id: 2,
    title: "Chalet Montagnard",
    location: "Mont-Tremblant, Québec",
    price: "295€ / nuit",
    image: "https://images.pexels.com/photos/803975/pexels-photo-803975.jpeg?auto=compress&cs=tinysrgb&w=1260",
    rating: 4.8,
    type: "Chalet"
  },
  {
    id: 3,
    title: "Suite Panoramique",
    location: "Trois-Rivières, Québec",
    price: "210€ / nuit",
    image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1260",
    rating: 4.7,
    type: "Suite"
  },
  {
    id: 4,
    title: "Bungalow Tropical",
    location: "Le Diamant, Martinique",
    price: "240€ / nuit",
    image: "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1260",
    rating: 4.9,
    type: "Bungalow"
  }
];

const HebergementCard: React.FC<HebergementProps> = ({
  title,
  location,
  price,
  image,
  rating,
  type
}) => {
  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden shadow-xl h-full"
      whileHover={{ 
        y: -10,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
      }}
      transition={{ 
        type: "spring", 
        stiffness: 300,
        damping: 15
      }}
    >
      <div className="h-64 overflow-hidden">
        <motion.img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white rounded-full text-sm font-medium text-[#00BFFF]">
            {type}
          </span>
        </div>
      </div>
      <div className="p-6 bg-white">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{title}</h3>
        <div className="flex items-center mb-3">
          <svg className="w-4 h-4 text-[#FFA500]" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
          </svg>
          <span className="ml-1 text-sm font-medium text-gray-600">{rating}</span>
          <span className="mx-2 text-gray-300">•</span>
          <span className="text-sm text-gray-500">{location}</span>
        </div>
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold text-[#00BFFF]">{price}</div>
          <motion.button 
            className="px-4 py-2 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white font-medium rounded-full text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Réserver
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const Hebergements: React.FC = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 15,
        stiffness: 100
      }
    }
  } as const;

  return (
    <section id="hebergements" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Nos hébergements d'exception
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Découvrez une sélection premium d'hébergements entre le charme québécois et la beauté martiniquaise, soigneusement choisis pour une expérience inoubliable.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {hebergements.map((hebergement) => (
            <motion.div key={hebergement.id} variants={itemVariants}>
              <HebergementCard {...hebergement} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.button 
            className="px-8 py-3 bg-white border-2 border-[#00BFFF] text-[#00BFFF] font-semibold rounded-full hover:bg-gray-50 shadow-md"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Voir tous nos hébergements
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hebergements;
