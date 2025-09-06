import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaArchive, 
  FaClipboardList, 
  FaFileAlt, 
  FaDatabase, 
  FaCheck, 
  FaTimes, 
  FaMapMarkerAlt, 
  FaChartLine 
} from 'react-icons/fa';

import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import RecentRequestsTable from '../components/RecentRequestsTable';
import ArchiveLocationsMap from '../components/ArchiveLocationsMap';

import { 
  recentRequestsData, 
  archiveRoomsData, 
  documentTypeData,
  monthlyArchiveData,
  recentActivitiesData,
  storageUsageData,
  documentsByYearData,
  quickStatsData
} from '../data/mockData';

const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  // Configuration des graphiques
  const documentTypeOptions = {
    chart: {
      type: 'donut',
    },
    labels: documentTypeData.map(item => item.name),
    colors: ['#1A56DB', '#7E3AF2', '#3F83F8', '#0694A2', '#0E9F6E'],
    legend: {
      position: 'bottom'
    },
    plotOptions: {
      pie: {
        donut: {
          size: '70%'
        }
      }
    }
  };

  const monthlyArchiveOptions = {
    chart: {
      type: 'area',
      height: 350,
      toolbar: {
        show: false,
      },
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    xaxis: {
      categories: monthlyArchiveData.map(item => item.month),
    },
    yaxis: {
      title: {
        text: 'Documents'
      }
    },
    colors: ['#1A56DB'],
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.2,
        stops: [0, 90, 100]
      }
    }
  };

  const documentsByYearOptions = {
    chart: {
      type: 'bar',
      height: 350,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        horizontal: false,
      }
    },
    dataLabels: {
      enabled: false
    },
    xaxis: {
      categories: documentsByYearData.map(item => item.year),
    },
    yaxis: {
      title: {
        text: 'Documents'
      }
    },
    colors: ['#1A56DB'],
    fill: {
      opacity: 1
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const getActionIcon = (iconType: string) => {
    switch (iconType) {
      case 'archive':
        return <FaArchive className="text-blue-500" />;
      case 'check':
        return <FaCheck className="text-green-500" />;
      case 'times':
        return <FaTimes className="text-red-500" />;
      case 'map':
        return <FaMapMarkerAlt className="text-yellow-500" />;
      default:
        return <FaFileAlt className="text-gray-500" />;
    }
  };

  const getStatIconAndColor = (index: number) => {
    switch (index) {
      case 0:
        return { icon: <FaArchive size={24} />, color: 'from-blue-700 to-blue-600' };
      case 1:
        return { icon: <FaClipboardList size={24} />, color: 'from-yellow-600 to-yellow-500' };
      case 2:
        return { icon: <FaFileAlt size={24} />, color: 'from-green-600 to-green-500' };
      case 3:
        return { icon: <FaDatabase size={24} />, color: 'from-purple-600 to-purple-500' };
      default:
        return { icon: <FaArchive size={24} />, color: 'from-blue-700 to-blue-600' };
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="inline-flex flex-col items-center">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          >
            <FaArchive size={48} className="text-blue-600" />
          </motion.div>
          <p className="mt-4 text-xl text-gray-700">Chargement du tableau de bord...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-6 px-4 sm:px-6 lg:px-8">
      {/* Titre et description */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <div className="sm:flex sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
            <p className="mt-2 text-sm text-gray-600">
              Bienvenue dans le système de gestion électronique des archives physiques de la commune de Marrakech
            </p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 sm:mt-0"
          >
            <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <FaFileAlt className="mr-2 -ml-1 h-4 w-4" />
              Nouveau versement
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Statistiques rapides */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6"
      >
        {quickStatsData.map((stat, index) => {
          const { icon, color } = getStatIconAndColor(index);
          return (
            <motion.div key={index} variants={itemVariants}>
              <StatCard
                icon={icon}
                title={stat.title}
                value={stat.value}
                change={stat.change}
                color={`bg-gradient-to-r ${color}`}
              />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Graphiques principaux */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6"
      >
        <motion.div variants={itemVariants}>
          <ChartCard
            title="Versements mensuels"
            subtitle="Suivi des documents archivés en 2025"
            type="area"
            series={[{
              name: 'Documents archivés',
              data: monthlyArchiveData.map(item => item.documents)
            }]}
            options={monthlyArchiveOptions}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <ChartCard
            title="Types de documents archivés"
            subtitle="Répartition par service versant"
            type="donut"
            series={documentTypeData.map(item => item.value)}
            options={documentTypeOptions}
            height={350}
          />
        </motion.div>
      </motion.div>

      {/* Tableau des demandes récentes et carte des emplacements */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6"
      >
        <motion.div variants={itemVariants}>
          <RecentRequestsTable requests={recentRequestsData} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <ArchiveLocationsMap rooms={archiveRoomsData} />
        </motion.div>
      </motion.div>

      {/* Autres graphiques et activités récentes */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6"
      >
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <ChartCard
            title="Évolution des archives par année"
            subtitle="Nombre de documents archivés"
            type="bar"
            series={[{
              name: 'Documents',
              data: documentsByYearData.map(item => item.documents)
            }]}
            options={documentsByYearOptions}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <motion.div
            className="bg-white rounded-xl shadow-md p-6 h-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Activités récentes</h3>
            </div>
            <div className="space-y-4">
              {recentActivitiesData.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-shrink-0 mr-3 mt-1">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-blue-100">
                      {getActionIcon(activity.icon)}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm">
                      <span className="font-medium text-gray-900">{activity.user}</span> {activity.action}
                    </p>
                    <div className="flex items-center mt-1">
                      <span className="text-xs text-blue-600 font-medium">{activity.department}</span>
                      <span className="mx-1 text-xs text-gray-500">•</span>
                      <span className="text-xs text-gray-500">{activity.time}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                Voir toutes les activités
              </button>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Statistiques d'utilisation de l'espace */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mb-6"
      >
        <motion.div variants={itemVariants}>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex flex-wrap items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Utilisation de l'espace d'archivage</h3>
              <span className="text-sm text-gray-500">
                {storageUsageData.current.toLocaleString()} documents sur {storageUsageData.total.toLocaleString()} de capacité
              </span>
            </div>
            <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${storageUsageData.percentage}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`h-full ${
                  storageUsageData.percentage > 90 
                    ? 'bg-red-600' 
                    : storageUsageData.percentage > 75 
                    ? 'bg-yellow-500' 
                    : 'bg-green-500'
                }`}
              />
            </div>
            <div className="flex justify-between mt-2 text-sm">
              <span className="text-gray-600">0</span>
              <span className={`font-medium ${
                storageUsageData.percentage > 90 
                  ? 'text-red-600' 
                  : storageUsageData.percentage > 75 
                  ? 'text-yellow-600' 
                  : 'text-green-600'
              }`}>
                {storageUsageData.percentage}%
              </span>
              <span className="text-gray-600">100%</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
