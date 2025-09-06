import React from 'react';
import { motion } from 'framer-motion';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  type: 'line' | 'area' | 'bar' | 'donut' | 'pie';
  series: ApexOptions['series'];
  options: ApexOptions;
  height?: number;
}

const ChartCard: React.FC<ChartCardProps> = ({
  title,
  subtitle,
  type,
  series,
  options,
  height = 350
}) => {
  const defaultOptions: ApexOptions = {
    chart: {
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      fontFamily: 'Inter, sans-serif',
    },
    tooltip: {
      theme: 'light',
      x: {
        show: true,
      },
    },
    ...options,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white p-6 rounded-xl shadow-md h-full"
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      </div>
      <div className="mt-2">
        <Chart
          options={defaultOptions}
          series={series}
          type={type}
          height={height}
          width="100%"
        />
      </div>
    </motion.div>
  );
};

export default ChartCard;
