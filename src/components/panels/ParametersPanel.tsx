import React, { useState } from 'react';
import { Sliders, RotateCcw, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import type { AIParameters } from '../../types';
import { parameterLimits, defaultParameters } from '../../data/mockData';
import Slider from '../ui/Slider';
import Button from '../ui/Button';

interface ParametersPanelProps {
  parameters: AIParameters;
  onParameterChange: (param: keyof AIParameters, value: number) => void;
}

interface ParameterInfo {
  name: string;
  description: string;
  tip: string;
}

const parameterInfo: Record<keyof AIParameters, ParameterInfo> = {
  temperature: {
    name: 'Temperature',
    description: 'Controls randomness in responses',
    tip: 'Lower values (0.1-0.3) make responses more focused and deterministic. Higher values (0.8-1.5) make them more creative and varied.'
  },
  maxTokens: {
    name: 'Max Tokens',
    description: 'Maximum length of the response',
    tip: 'Limits the length of generated text. One token is roughly 4 characters or 0.75 words for English text.'
  },
  topP: {
    name: 'Top P',
    description: 'Controls diversity via nucleus sampling',
    tip: 'Alternative to temperature. 0.1 means only tokens comprising top 10% probability mass are considered.'
  },
  frequencyPenalty: {
    name: 'Frequency Penalty',
    description: 'Reduces repetition of words',
    tip: 'Positive values penalize new tokens based on their frequency in the text so far, reducing repetition.'
  }
};

const ParametersPanel: React.FC<ParametersPanelProps> = ({ 
  parameters, 
  onParameterChange 
}) => {
  const [showTooltip, setShowTooltip] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);

  const resetToDefaults = () => {
    Object.entries(defaultParameters).forEach(([key, value]) => {
      onParameterChange(key as keyof AIParameters, value);
    });
  };

  const hasChanges = Object.entries(parameters).some(
    ([key, value]) => value !== defaultParameters[key as keyof AIParameters]
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          aria-expanded={!collapsed}
          aria-controls="parameters-content"
        >
          <Sliders className="w-4 h-4" />
          Parameters
          {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
        
        {hasChanges && !collapsed && (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetToDefaults}
            className="text-xs"
            aria-label="Reset parameters to default values"
          >
            <RotateCcw className="w-3 h-3 mr-1" />
            Reset
          </Button>
        )}
      </div>

      {/* Parameters Content */}
      {!collapsed && (
        <div id="parameters-content" className="space-y-4">
          {(Object.entries(parameters) as [keyof AIParameters, number][]).map(([param, value]) => {
            const limits = parameterLimits[param];
            const info = parameterInfo[param];
            
            return (
              <div key={param} className="space-y-2">
                <div className="flex items-center gap-2">
                  <Slider
                    label={info.name}
                    value={value}
                    onChange={(newValue) => onParameterChange(param, newValue)}
                    min={limits.min}
                    max={limits.max}
                    step={limits.step}
                    className="flex-1"
                  />
                  
                  {/* Tooltip Button */}
                  <button
                    onClick={() => setShowTooltip(showTooltip === param ? null : param)}
                    className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    aria-label={`Show help for ${info.name}`}
                    aria-expanded={showTooltip === param}
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Tooltip Content */}
                {showTooltip === param && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 text-xs animate-fade-in">
                    <div className="font-medium text-blue-900 dark:text-blue-100 mb-1">
                      {info.description}
                    </div>
                    <div className="text-blue-700 dark:text-blue-300">
                      {info.tip}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          
          {/* Preset Buttons */}
          <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
            <div className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
              Quick Presets
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onParameterChange('temperature', 0.3);
                  onParameterChange('topP', 0.8);
                }}
                className="text-xs"
              >
                🎯 Focused
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onParameterChange('temperature', 1.2);
                  onParameterChange('topP', 0.9);
                }}
                className="text-xs"
              >
                🎨 Creative
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParametersPanel;