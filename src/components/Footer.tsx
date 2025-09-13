import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: "À propos",
      links: [
        { name: "Notre histoire", href: "#" },
        { name: "Notre équipe", href: "#" },
        { name: "Notre mission", href: "#" },
        { name: "Développement durable", href: "#" }
      ]
    },
    {
      title: "Services",
      links: [
        { name: "Hébergements premium", href: "#" },
        { name: "Expériences culturelles", href: "#" },
        { name: "Services bien-être", href: "#" },
        { name: "Marketplace locale", href: "#" }
      ]
    },
    {
      title: "Destinations",
      links: [
        { name: "Québec", href: "#" },
        { name: "Martinique", href: "#" },
        { name: "Activités saisonnières", href: "#" },
        { name: "Circuits découvertes", href: "#" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "FAQ", href: "#" },
        { name: "Contactez-nous", href: "#" },
        { name: "Politique de confidentialité", href: "#" },
        { name: "Conditions générales", href: "#" }
      ]
    }
  ];

  const socialIcons = [
    { 
      name: "Facebook", 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 12.0611C22 6.50451 17.5229 2 12 2C6.47715 2 2 6.50451 2 12.0611C2 17.0828 5.65684 21.2452 10.4375 22V14.9694H7.89844V12.0611H10.4375V9.84452C10.4375 7.32296 11.9305 5.93012 14.2146 5.93012C15.3084 5.93012 16.4531 6.12663 16.4531 6.12663V8.60261H15.1922C13.95 8.60261 13.5625 9.37822 13.5625 10.1747V12.0611H16.3359L15.8926 14.9694H13.5625V22C18.3432 21.2452 22 17.0828 22 12.0611Z"/>
        </svg>
      )
    },
    {
      name: "Instagram",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C14.717 2 15.056 2.01 16.122 2.06C17.187 2.11 17.912 2.277 18.55 2.525C19.21 2.779 19.766 3.123 20.322 3.678C20.8305 4.1779 21.224 4.78259 21.475 5.45C21.722 6.087 21.89 6.813 21.94 7.878C21.987 8.944 22 9.283 22 12C22 14.717 21.99 15.056 21.94 16.122C21.89 17.187 21.722 17.912 21.475 18.55C21.2247 19.2178 20.8311 19.8226 20.322 20.322C19.822 20.8303 19.2173 21.2238 18.55 21.475C17.913 21.722 17.187 21.89 16.122 21.94C15.056 21.987 14.717 22 12 22C9.283 22 8.944 21.99 7.878 21.94C6.813 21.89 6.088 21.722 5.45 21.475C4.78233 21.2245 4.17753 20.8309 3.678 20.322C3.16941 19.8222 2.77593 19.2175 2.525 18.55C2.277 17.913 2.11 17.187 2.06 16.122C2.013 15.056 2 14.717 2 12C2 9.283 2.01 8.944 2.06 7.878C2.11 6.812 2.277 6.088 2.525 5.45C2.77524 4.78218 3.1688 4.17732 3.678 3.678C4.17767 3.16923 4.78243 2.77573 5.45 2.525C6.088 2.277 6.812 2.11 7.878 2.06C8.944 2.013 9.283 2 12 2ZM12 7C10.6739 7 9.40215 7.52678 8.46447 8.46447C7.52678 9.40215 7 10.6739 7 12C7 13.3261 7.52678 14.5979 8.46447 15.5355C9.40215 16.4732 10.6739 17 12 17C13.3261 17 14.5979 16.4732 15.5355 15.5355C16.4732 14.5979 17 13.3261 17 12C17 10.6739 16.4732 9.40215 15.5355 8.46447C14.5979 7.52678 13.3261 7 12 7ZM18.5 6.75C18.5 6.41848 18.3683 6.10054 18.1339 5.86612C17.8995 5.6317 17.5815 5.5 17.25 5.5C16.9185 5.5 16.6005 5.6317 16.3661 5.86612C16.1317 6.10054 16 6.41848 16 6.75C16 7.08152 16.1317 7.39946 16.3661 7.63388C16.6005 7.8683 16.9185 8 17.25 8C17.5815 8 17.8995 7.8683 18.1339 7.63388C18.3683 7.39946 18.5 7.08152 18.5 6.75ZM12 9C12.7956 9 13.5587 9.31607 14.1213 9.87868C14.6839 10.4413 15 11.2044 15 12C15 12.7956 14.6839 13.5587 14.1213 14.1213C13.5587 14.6839 12.7956 15 12 15C11.2044 15 10.4413 14.6839 9.87868 14.1213C9.31607 13.5587 9 12.7956 9 12C9 11.2044 9.31607 10.4413 9.87868 9.87868C10.4413 9.31607 11.2044 9 12 9Z"/>
        </svg>
      )
    },
    {
      name: "Twitter",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M19.633 7.997C19.646 8.172 19.646 8.346 19.646 8.52C19.646 13.845 15.593 19.981 8.186 19.981C5.904 19.981 3.784 19.32 2 18.172C2.324 18.209 2.636 18.222 2.973 18.222C4.856 18.222 6.589 17.586 7.974 16.501C6.203 16.464 4.719 15.304 4.207 13.708C4.456 13.745 4.706 13.77 4.968 13.77C5.329 13.77 5.692 13.72 6.029 13.621C4.182 13.242 2.799 11.61 2.799 9.639V9.596C3.336 9.893 3.959 10.067 4.619 10.092C3.534 9.367 2.823 8.113 2.823 6.693C2.823 5.93 3.022 5.228 3.371 4.613C5.354 7.076 8.335 8.723 11.677 8.896C11.615 8.599 11.577 8.29 11.577 7.980C11.577 5.743 13.393 3.927 15.63 3.927C16.798 3.927 17.85 4.424 18.599 5.229C19.523 5.057 20.41 4.717 21.196 4.253C20.911 5.19 20.291 5.93 19.478 6.403C20.265 6.315 21.027 6.089 21.726 5.789C21.196 6.542 20.538 7.211 19.779 7.743C19.784 7.861 19.784 7.979 19.783 8.097L19.633 7.997Z"/>
        </svg>
      )
    },
    {
      name: "YouTube",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.0617 6.93137C21.9422 6.47989 21.7113 6.0655 21.3906 5.72096C21.0698 5.37641 20.6693 5.11054 20.2225 4.95137C18.5 4.5 12 4.5 12 4.5C12 4.5 5.5 4.5 3.7775 4.95137C3.33068 5.11054 2.93016 5.37641 2.60941 5.72096C2.28866 6.0655 2.05782 6.47989 1.93825 6.93137C1.5 8.71387 1.5 12.0139 1.5 12.0139C1.5 12.0139 1.5 15.3139 1.93825 17.0964C2.05782 17.5479 2.28866 17.9623 2.60941 18.3068C2.93016 18.6514 3.33068 18.9172 3.7775 19.0764C5.5 19.5278 12 19.5278 12 19.5278C12 19.5278 18.5 19.5278 20.2225 19.0764C20.6693 18.9172 21.0698 18.6514 21.3906 18.3068C21.7113 17.9623 21.9422 17.5479 22.0617 17.0964C22.5 15.3139 22.5 12.0139 22.5 12.0139C22.5 12.0139 22.5 8.71387 22.0617 6.93137ZM9.91575 15.0139V9.01387L15.1342 12.0139L9.91575 15.0139Z"/>
        </svg>
      )
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  } as const;

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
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
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="text-[#40E0D0]">Vivre</span>
              <span className="text-white mx-2">Ensemble</span>
              <span className="text-[#FFA500]">QM</span>
            </h3>
            <p className="mb-6 text-gray-400">
              Une expérience immersive unique entre le Québec et la Martinique. 
              Découvrez des hébergements premium, des services de bien-être et 
              des produits locaux authentiques.
            </p>
            <div className="flex space-x-4">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-800 text-gray-300 hover:bg-gradient-to-r hover:from-[#40E0D0] hover:to-[#00BFFF] hover:text-white transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8"
          >
            {footerLinks.map((column, index) => (
              <div key={index} className="flex flex-col">
                <motion.h4 
                  className="text-white font-semibold text-lg mb-4"
                  variants={childVariants}
                >
                  {column.title}
                </motion.h4>
                <motion.ul variants={containerVariants}>
                  {column.links.map((link, linkIndex) => (
                    <motion.li key={linkIndex} className="mb-2" variants={childVariants}>
                      <a 
                        href={link.href} 
                        className="text-gray-400 hover:text-[#40E0D0] transition-colors duration-300 flex items-center"
                      >
                        <svg 
                          className="w-3 h-3 mr-2 opacity-0 transform -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        <span className="group-hover:translate-x-1 transition-transform duration-300">
                          {link.name}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="pt-8 border-t border-gray-800 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.p 
              className="text-gray-500 text-center md:text-left mb-4 md:mb-0"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              &copy; 2025 Vivre Ensemble Québec-Martinique. Tous droits réservés.
            </motion.p>
            <motion.div 
              className="flex space-x-6 text-sm text-gray-500"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              <a href="#" className="hover:text-[#40E0D0] transition-colors">Confidentialité</a>
              <a href="#" className="hover:text-[#40E0D0] transition-colors">Conditions</a>
              <a href="#" className="hover:text-[#40E0D0] transition-colors">Cookies</a>
            </motion.div>
          </div>
        </div>

        {/* Floating Newsletter */}
        <motion.div
          className="fixed bottom-6 right-6 z-20"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 3, type: "spring", stiffness: 100, damping: 15 }}
        >
          <div className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] p-1 rounded-lg shadow-2xl">
            <div className="bg-gray-900 rounded-lg p-4 flex flex-col items-start">
              <div className="flex items-center justify-between w-full">
                <h4 className="text-white font-bold mb-2">Newsletter</h4>
                <button className="text-gray-400 hover:text-white">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="text-gray-400 text-sm mb-3">Recevez nos offres et nouveautés</p>
              <div className="flex w-full">
                <input 
                  type="email" 
                  placeholder="Votre email" 
                  className="p-2 text-sm flex-grow rounded-l-md focus:outline-none bg-gray-800 text-white border-gray-700 border"
                />
                <button className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white px-3 rounded-r-md text-sm font-medium hover:opacity-90">
                  S'abonner
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
