import React from 'react';
import { ChevronDown, Gem } from 'lucide-react';
import type { AIModel } from '../../types';

interface ModelSelectorProps {
  selectedModel: string;
  onModelChange: (modelId: string) => void;
  models: AIModel[];
  loading?: boolean;
}

const ModelSelector: React.FC<ModelSelectorProps> = ({ 
  selectedModel, 
  onModelChange, 
  models, 
  loading = false 
}) => {
  const currentModel = models.find(model => model.id === selectedModel);

  return (
    <div className="space-y-2">
      <label 
        htmlFor="model-selector"
        className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2"
      >
        <Gem className="w-4 h-4" />
        AI Models
      </label>
      
      <div className="relative">
        <select
          id="model-selector"
          value={selectedModel}
          onChange={(e) => onModelChange(e.target.value)}
          disabled={loading}
          className="w-full px-4 py-3 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed appearance-none cursor-pointer"
          aria-label="Select AI model"
        >
          {models.map((model) => (
            <option key={model.id} value={model.id}>
              {model.icon} {model.name} ({model.provider})
            </option>
          ))}
        </select>
        
        <ChevronDown 
          className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" 
          aria-hidden="true"
        />
      </div>
      
      {/* Model Info */}
      {currentModel && (
        <div className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 px-3 py-2 rounded-lg">
          <div className="flex items-center justify-between">
            <span>Provider: {currentModel.provider}</span>
            <span className="text-green-600 dark:text-green-400">● Available</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModelSelector;