import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaHome, 
  FaArchive, 
  FaUsers, 
  FaClipboardList, 
  FaFileAlt,
  FaMapMarkerAlt,
  FaChartBar,
  FaCog,
  FaBars,
  FaTimes
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
  const menuItems = [
    { icon: <FaHome size={20} />, title: 'Tableau de bord', path: '/' },
    { icon: <FaArchive size={20} />, title: 'Archives', path: '/archives' },
    { icon: <FaUsers size={20} />, title: 'Utilisateurs', path: '/users' },
    { icon: <FaClipboardList size={20} />, title: 'Versements', path: '/versements' },
    { icon: <FaFileAlt size={20} />, title: 'Demandes', path: '/demandes' },
    { icon: <FaMapMarkerAlt size={20} />, title: 'Emplacements', path: '/emplacements' },
    { icon: <FaChartBar size={20} />, title: 'Statistiques', path: '/stats' },
    { icon: <FaCog size={20} />, title: 'Paramètres', path: '/settings' },
  ];

  const sidebarVariants = {
    open: {
      x: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 30
      }
    },
    closed: {
      x: '-100%',
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 30
      }
    }
  };

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={toggleSidebar}
          className="bg-blue-900 text-white p-2 rounded-md shadow-md focus:outline-none"
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={toggleSidebar}
        ></div>
      )}

      <motion.div
        className="fixed top-0 left-0 h-full bg-gradient-to-b from-blue-900 to-blue-800 text-white w-64 shadow-2xl z-40 lg:z-10"
        variants={sidebarVariants}
        animate={isOpen ? 'open' : 'closed'}
        initial={false}
      >
        <div className="p-5">
          <div className="flex items-center justify-center mb-8 mt-4">
            <div className="flex items-center">
              <FaArchive size={28} className="mr-2 text-blue-300" />
              <h1 className="text-xl font-bold">GED Marrakech</h1>
            </div>
          </div>

          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                className="rounded-md overflow-hidden"
              >
                <Link 
                  to={item.path}
                  className="flex items-center space-x-3 px-4 py-3 rounded-md transition duration-200"
                  onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                >
                  <span className="text-blue-300">{item.icon}</span>
                  <span>{item.title}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-5 left-0 right-0 px-5">
          <div className="bg-blue-800 p-3 rounded-md">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center text-blue-900 font-bold">
                AM
              </div>
              <div>
                <p className="text-sm font-medium">Admin Marrakech</p>
                <p className="text-xs text-blue-300">Administrateur</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;
