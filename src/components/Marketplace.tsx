import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ProductProps {
  id: number;
  name: string;
  price: string;
  image: string;
  origin: string;
  category: string;
}

const products: ProductProps[] = [
  {
    id: 1,
    name: "Sirop d'érable pur",
    price: "14,90 €",
    image: "https://images.pexels.com/photos/8280028/pexels-photo-8280028.jpeg?auto=compress&cs=tinysrgb&w=1260",
    origin: "Québec",
    category: "Alimentation"
  },
  {
    id: 2,
    name: "Rhum ambré traditionnel",
    price: "29,50 €",
    image: "https://images.pexels.com/photos/5947112/pexels-photo-5947112.jpeg?auto=compress&cs=tinysrgb&w=1260",
    origin: "Martinique",
    category: "Boissons"
  },
  {
    id: 3,
    name: "Panier artisanal tressé",
    price: "34,00 €",
    image: "https://images.pexels.com/photos/4210342/pexels-photo-4210342.jpeg?auto=compress&cs=tinysrgb&w=1260",
    origin: "Martinique",
    category: "Artisanat"
  },
  {
    id: 4,
    name: "Bonnet en laine d'alpaga",
    price: "24,95 €",
    image: "https://images.pexels.com/photos/6192591/pexels-photo-6192591.jpeg?auto=compress&cs=tinysrgb&w=1260",
    origin: "Québec",
    category: "Vêtements"
  }
];

const categories = ["Tous", "Alimentation", "Boissons", "Artisanat", "Vêtements"];

const Marketplace: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("Tous");
  
  const filteredProducts = activeCategory === "Tous" 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <section id="marketplace" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Découvrez notre marketplace
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explorez et achetez des produits authentiques et artisanaux directement depuis le Québec et la Martinique.
          </p>
        </motion.div>

        {/* Filter Categories */}
        <div className="flex justify-center flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category
                ? 'bg-gradient-to-r from-[#FFA500] to-[#DEB887] text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          layout
        >
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    product.origin === "Québec" 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'bg-orange-100 text-orange-800'
                  }`}>
                    {product.origin}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-1">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{product.category}</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-[#FFA500]">{product.price}</span>
                  <motion.button
                    className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200"
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <motion.button 
            className="px-8 py-3 bg-gradient-to-r from-[#FFA500] to-[#DEB887] text-white font-semibold rounded-full shadow-md"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(255, 165, 0, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Explorer tous les produits locaux
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Marketplace;
