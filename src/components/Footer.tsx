import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-blue-900 text-white mt-8 pt-8 pb-4 lg:ml-64"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <span className="bg-blue-800 p-2 rounded-lg mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </span>
              GED Marrakech
            </h3>
            <p className="text-blue-200 mb-4">
              Système de gestion électronique des archives physiques pour la commune de Marrakech. Une solution complète pour l'archivage, la gestion et la communication des documents administratifs.
            </p>
            <div className="flex space-x-4 mt-6">
              <motion.a 
                href="#" 
                whileHover={{ y: -3, color: '#60a5fa' }}
                className="text-gray-300 hover:text-white transition duration-300"
              >
                <FaFacebook size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ y: -3, color: '#60a5fa' }}
                className="text-gray-300 hover:text-white transition duration-300"
              >
                <FaTwitter size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ y: -3, color: '#60a5fa' }}
                className="text-gray-300 hover:text-white transition duration-300"
              >
                <FaInstagram size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ y: -3, color: '#60a5fa' }}
                className="text-gray-300 hover:text-white transition duration-300"
              >
                <FaLinkedin size={20} />
              </motion.a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              {[
                { name: 'Tableau de bord', href: '/' },
                { name: 'Archives', href: '/archives' },
                { name: 'Versements', href: '/versements' },
                { name: 'Emplacements', href: '/emplacements' },
                { name: 'Statistiques', href: '/stats' },
              ].map((link, index) => (
                <li key={index}>
                  <motion.a 
                    href={link.href}
                    className="text-blue-200 hover:text-white flex items-center"
                    whileHover={{ x: 5 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 text-blue-300" />
                <span>Hôtel de Ville, Avenue Mohammed VI, Marrakech, Maroc</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="mr-3 text-blue-300" />
                <span>+212 5 24 XX XX XX</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-3 text-blue-300" />
                <span>archives@ville-marrakech.ma</span>
              </li>
            </ul>
            <motion.form 
              className="mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <input 
                type="email" 
                placeholder="Votre email" 
                className="w-full px-3 py-2 bg-blue-800 text-white placeholder-blue-300 border border-blue-700 rounded-md mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-md transition duration-300"
              >
                S'abonner à la newsletter
              </motion.button>
            </motion.form>
          </motion.div>
        </div>
        
        <div className="pt-4 border-t border-blue-800 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-blue-300">
            © {currentYear} GED Marrakech. Tous droits réservés.
          </div>
          <div className="flex space-x-4 mt-3 md:mt-0 text-sm text-blue-300">
            <motion.a 
              href="#" 
              className="hover:text-white"
              whileHover={{ color: '#fff' }}
            >
              Conditions d'utilisation
            </motion.a>
            <motion.a 
              href="#" 
              className="hover:text-white"
              whileHover={{ color: '#fff' }}
            >
              Politique de confidentialité
            </motion.a>
            <motion.a 
              href="#" 
              className="hover:text-white"
              whileHover={{ color: '#fff' }}
            >
              Aide
            </motion.a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
