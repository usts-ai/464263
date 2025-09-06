import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBell, FaSearch, FaQuestion, FaSun, FaMoon } from 'react-icons/fa';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const [scrolled, setScrolled] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Nouveau versement reçu du service urbanisme", time: "Il y a 10 min" },
    { id: 2, text: "Demande de consultation #457 approuvée", time: "Il y a 30 min" },
    { id: 3, text: "Rappel: Inventaire de la salle B prévu demain", time: "Il y a 1h" },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    // Dans un projet réel, on implémenterait le basculement du thème ici
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`fixed top-0 right-0 left-0 lg:left-64 z-20 px-4 py-2 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md dark:bg-gray-800' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between h-16">
        <div className="flex-1 lg:max-w-2xl">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              className="bg-gray-100 border-none pl-10 pr-4 py-2 w-full rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all"
              placeholder="Rechercher des documents, versements..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative p-2 text-gray-600 hover:text-blue-600 focus:outline-none"
            onClick={toggleDarkMode}
          >
            {isDarkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 text-gray-600 hover:text-blue-600 focus:outline-none"
          >
            <FaQuestion size={20} />
          </motion.button>

          <motion.div className="relative">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-2 text-gray-600 hover:text-blue-600 focus:outline-none"
              onClick={toggleNotifications}
            >
              <FaBell size={20} />
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                {notifications.length}
              </span>
            </motion.button>

            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg py-2 z-50 border border-gray-200"
              >
                <h3 className="px-4 py-2 font-medium text-gray-700 border-b border-gray-200">
                  Notifications
                </h3>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <motion.div
                      key={notification.id}
                      whileHover={{ backgroundColor: '#f3f4f6' }}
                      className="px-4 py-3 border-b border-gray-100 cursor-pointer"
                    >
                      <p className="text-sm text-gray-800">{notification.text}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="px-4 py-2 text-center">
                  <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                    Voir toutes les notifications
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>

          <div className="flex items-center ml-2">
            <div className="flex-shrink-0">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center text-blue-900 font-bold"
              >
                AM
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
