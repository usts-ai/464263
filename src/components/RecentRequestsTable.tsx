import React from 'react';
import { motion } from 'framer-motion';
import { FaEye, FaCheck, FaTimes } from 'react-icons/fa';

interface Request {
  id: string;
  title: string;
  department: string;
  requestor: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
}

interface RecentRequestsTableProps {
  requests: Request[];
}

const RecentRequestsTable: React.FC<RecentRequestsTableProps> = ({ requests }) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
            En attente
          </span>
        );
      case 'approved':
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
            Approuvé
          </span>
        );
      case 'rejected':
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
            Refusé
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-md p-6 h-full"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Demandes récentes</h3>
        <button className="text-sm text-blue-600 hover:text-blue-800 focus:outline-none">
          Voir tout
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Document
              </th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Service
              </th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Demandeur
              </th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statut
              </th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {requests.map((request, index) => (
              <motion.tr
                key={request.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ backgroundColor: '#f9fafb' }}
                className="hover:bg-gray-50"
              >
                <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-500">
                  {request.id}
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{request.title}</div>
                </td>
                <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-500">
                  {request.department}
                </td>
                <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-500">
                  {request.requestor}
                </td>
                <td className="py-3 px-4 whitespace-nowrap text-sm text-gray-500">
                  {request.date}
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  {getStatusBadge(request.status)}
                </td>
                <td className="py-3 px-4 whitespace-nowrap text-sm">
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-1 text-blue-600 hover:text-blue-800 focus:outline-none"
                      title="Voir les détails"
                    >
                      <FaEye />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-1 text-green-600 hover:text-green-800 focus:outline-none"
                      title="Approuver"
                    >
                      <FaCheck />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-1 text-red-600 hover:text-red-800 focus:outline-none"
                      title="Refuser"
                    >
                      <FaTimes />
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default RecentRequestsTable;
