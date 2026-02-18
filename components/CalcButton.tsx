
import React from 'react';
import { ButtonType } from '../types';

interface CalcButtonProps {
  label: string;
  type: ButtonType;
  onClick: () => void;
  className?: string;
}

const CalcButton: React.FC<CalcButtonProps> = ({ label, type, onClick, className = '' }) => {
  const getBaseStyles = () => {
    switch (type) {
      case ButtonType.NUMBER:
        return 'bg-white dark:bg-zinc-800 text-gray-800 dark:text-zinc-100 hover:bg-gray-100 dark:hover:bg-zinc-700 shadow-sm';
      case ButtonType.OPERATOR:
        return 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-bold hover:bg-indigo-100 dark:hover:bg-indigo-900/50';
      case ButtonType.EQUALS:
        return 'bg-indigo-600 text-white shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 active:scale-95';
      case ButtonType.ACTION:
        return 'bg-gray-50 dark:bg-zinc-800 text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-700';
      default:
        return '';
    }
  };

  return (
    <button
      onClick={onClick}
      className={`
        ${getBaseStyles()}
        flex items-center justify-center
        h-14 sm:h-16 rounded-2xl
        text-lg font-medium
        transition-all duration-200
        active:scale-90
        ${className}
      `}
    >
      {label}
    </button>
  );
};

export default CalcButton;
