import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaInfoCircle, FaLayerGroup } from 'react-icons/fa';

interface Room {
  id: string;
  name: string;
  capacity: string;
  usagePercentage: number;
  totalItems: number;
}

interface ArchiveLocationsMapProps {
  rooms: Room[];
}

const ArchiveLocationsMap: React.FC<ArchiveLocationsMapProps> = ({ rooms }) => {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);

  const handleRoomClick = (room: Room) => {
    setSelectedRoom(room);
    setIsTooltipVisible(true);
  };

  const getUsageColor = (percentage: number) => {
    if (percentage < 50) return 'bg-green-500';
    if (percentage < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-md p-6 h-full"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Plan des salles d'archives</h3>
        <div className="flex items-center space-x-3">
          <button className="text-sm flex items-center space-x-1 text-blue-600 hover:text-blue-800 focus:outline-none">
            <FaLayerGroup size={14} />
            <span>Changer d'étage</span>
          </button>
        </div>
      </div>

      <div className="relative mt-4 border border-gray-200 rounded-lg overflow-hidden" style={{ height: '300px' }}>
        {/* Map Background */}
        <div className="absolute inset-0 bg-blue-50 p-4">
          {/* This would be a real SVG or Canvas map in a production app */}
          <div className="grid grid-cols-3 gap-4 h-full">
            {rooms.map((room) => (
              <motion.div
                key={room.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleRoomClick(room)}
                className={`relative border-2 border-gray-300 rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer ${
                  selectedRoom?.id === room.id ? 'border-blue-500' : ''
                }`}
              >
                <div className={`absolute top-2 right-2 w-3 h-3 rounded-full ${getUsageColor(room.usagePercentage)}`}></div>
                <FaMapMarkerAlt className="text-blue-600 mb-2" size={24} />
                <h4 className="font-medium text-gray-800">{room.name}</h4>
                <p className="text-xs text-gray-500">{room.usagePercentage}% occupé</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Room Info Tooltip */}
        {isTooltipVisible && selectedRoom && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 bg-white p-4 rounded-lg shadow-lg max-w-xs"
          >
            <div className="flex justify-between items-start">
              <h4 className="font-bold text-gray-800">{selectedRoom.name}</h4>
              <button 
                onClick={() => setIsTooltipVisible(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            <div className="mt-2 space-y-1 text-sm">
              <p>
                <span className="font-medium">Capacité:</span> {selectedRoom.capacity}
              </p>
              <p>
                <span className="font-medium">Documents:</span> {selectedRoom.totalItems}
              </p>
              <div className="mt-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs">Utilisation</span>
                  <span className="text-xs font-medium">{selectedRoom.usagePercentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getUsageColor(selectedRoom.usagePercentage)}`}
                    style={{ width: `${selectedRoom.usagePercentage}%` }}
                  ></div>
                </div>
              </div>
              <button className="mt-3 text-sm text-blue-600 hover:text-blue-800 flex items-center">
                <FaInfoCircle className="mr-1" size={14} />
                Détails complets
              </button>
            </div>
          </motion.div>
        )}
      </div>

      <div className="flex justify-between mt-4 text-xs text-gray-600">
        <div className="flex items-center space-x-2">
          <span className="inline-block w-3 h-3 rounded-full bg-green-500"></span>
          <span>&lt; 50% utilisé</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="inline-block w-3 h-3 rounded-full bg-yellow-500"></span>
          <span>50-80% utilisé</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="inline-block w-3 h-3 rounded-full bg-red-500"></span>
          <span>&gt; 80% utilisé</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ArchiveLocationsMap;
