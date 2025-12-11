import React from 'react';

interface DetailRowProps {
  label: string;
  value: string;
  isEven?: boolean;
}

const DetailRow: React.FC<DetailRowProps> = ({ label, value, isEven = false }) => {
  return (
    <div className={`flex flex-col md:flex-row border-b border-gray-200 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
      <div className="w-full md:w-1/3 p-2 md:pl-4 text-xs md:text-sm text-gray-700 font-medium md:border-r border-gray-200">
        {label}
      </div>
      <div className="w-full md:w-2/3 p-2 md:pl-4 text-xs md:text-sm text-gray-900 font-semibold uppercase break-words whitespace-pre-wrap">
        {value ? `: ${value}` : ':'}
      </div>
    </div>
  );
};

export default DetailRow;