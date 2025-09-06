import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  change?: {
    value: string;
    positive: boolean;
  };
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, change, color }) => {
  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-xl shadow-md p-6 ${color} h-full`}
    >
      <div className="flex items-center justify-between">
        <div className="text-white p-3 rounded-lg">
          {icon}
        </div>
        {change && (
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
            change.positive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {change.positive ? '+' : ''}{change.value}
          </div>
        )}
      </div>
      <h3 className="mt-4 text-gray-600 font-medium text-sm">{title}</h3>
      <p className="mt-1 text-2xl font-bold text-gray-800">{value}</p>
    </motion.div>
  );
};

export default StatCard;
