
import React from 'react';

interface DisplayProps {
  value: string;
  history: string;
}

const Display: React.FC<DisplayProps> = ({ value, history }) => {
  return (
    <div className="flex flex-col items-end justify-end px-4 py-8 bg-gray-50 dark:bg-zinc-800/50 rounded-2xl min-h-[140px] text-right overflow-hidden transition-all duration-300">
      <div className="text-sm font-medium text-gray-400 dark:text-zinc-500 font-mono h-6 mb-1 truncate w-full">
        {history}
      </div>
      <div className="text-4xl sm:text-5xl font-semibold text-gray-800 dark:text-zinc-100 font-mono tracking-tighter truncate w-full">
        {value === 'NaN' ? 'Error' : value}
      </div>
    </div>
  );
};

export default Display;
