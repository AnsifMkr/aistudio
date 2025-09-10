import React from 'react';
import type { AIModel, PromptTemplate, AIParameters } from '../../types';
import ModelSelector from '../selectors/ModelSelector';
import TemplateSelector from '../selectors/TemplateSelector';
import ParametersPanel from '../panels/ParametersPanel';

interface SidebarProps {
  isOpen: boolean;
  selectedModel: string;
  onModelChange: (modelId: string) => void;
  models: AIModel[];
  templates: PromptTemplate[];
  onTemplateSelect: (prompt: string) => void;
  parameters: AIParameters;
  onParameterChange: (param: keyof AIParameters, value: number) => void;
  loading?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  selectedModel,
  onModelChange,
  models,
  templates,
  onTemplateSelect,
  parameters,
  onParameterChange,
  loading = false
}) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-80 lg:flex-col lg:fixed lg:inset-y-0 lg:pt-16 lg:bg-gray-50 lg:dark:bg-gray-800 lg:border-r lg:border-gray-200 lg:dark:border-gray-700">
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-6">
            <ModelSelector
              selectedModel={selectedModel}
              onModelChange={onModelChange}
              models={models}
              loading={loading}
            />
            
            <TemplateSelector
              templates={templates}
              onTemplateSelect={onTemplateSelect}
            />
            
            <ParametersPanel
              parameters={parameters}
              onParameterChange={onParameterChange}
            />
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-black transition-opacity duration-300 ${
            isOpen ? 'opacity-50' : 'opacity-0'
          }`}
          aria-hidden="true"
        />
        
        {/* Sidebar Panel */}
        <div className="relative flex">
          <div 
            className={`flex flex-col w-80 max-w-xs bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out ${
              isOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
            style={{ paddingTop: '64px' }} // Account for fixed header
          >
            <div className="flex-1 overflow-y-auto">
              <div className="p-4 space-y-6">
                <ModelSelector
                  selectedModel={selectedModel}
                  onModelChange={onModelChange}
                  models={models}
                  loading={loading}
                />
                
                <TemplateSelector
                  templates={templates}
                  onTemplateSelect={onTemplateSelect}
                />
                
                <ParametersPanel
                  parameters={parameters}
                  onParameterChange={onParameterChange}
                />
              </div>
            </div>
            
            {/* Mobile Footer */}
            <div className="border-t border-gray-200 dark:border-gray-700 p-4">
              <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                AI Interface Prototype
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;