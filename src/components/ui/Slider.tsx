import React from 'react';
import type { SliderProps } from '../../types';

const Slider: React.FC<SliderProps> = ({ 
  label, 
  value, 
  onChange, 
  min = 0, 
  max = 100, 
  step = 1, 
  className = '',
  disabled = false
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(e.target.value);
    onChange(newValue);
  };

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex justify-between items-center">
        <label 
          className="text-sm font-medium text-gray-700 dark:text-gray-300"
          htmlFor={`slider-${label.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {label}
        </label>
        <span 
          className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded min-w-[3rem] text-center"
          aria-live="polite"
        >
          {value}
        </span>
      </div>
      
      <div className="relative">
        <input
          id={`slider-${label.toLowerCase().replace(/\s+/g, '-')}`}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          disabled={disabled}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 slider disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
          aria-label={`${label}: ${value}`}
        />
        
        {/* Progress indicator */}
        <div 
          className="absolute top-0 left-0 h-2 bg-blue-600 dark:bg-blue-500 rounded-lg pointer-events-none"
          style={{ width: `${percentage}%` }}
          aria-hidden="true"
        />
      </div>
      
      <div className="flex justify-between text-xs text-gray-400 dark:text-gray-500">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
};

export default Slider;