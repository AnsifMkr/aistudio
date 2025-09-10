import React, { useState } from 'react';
import { Sparkles, ChevronDown, FileText } from 'lucide-react';
import type { PromptTemplate } from '../../types';
import Button from '../ui/Button';

interface TemplateSelectorProps {
  templates: PromptTemplate[];
  onTemplateSelect: (prompt: string) => void;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({ 
  templates, 
  onTemplateSelect 
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAll, setShowAll] = useState(false);

 
  const categories = ['all', ...new Set(templates.map(t => t.category).filter(Boolean))];
  
  // Filter templates by category
  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(t => t.category === selectedCategory);

  // Show only first 4 templates unless "show all" is clicked
  const displayedTemplates = showAll 
    ? filteredTemplates 
    : filteredTemplates.slice(0, 4);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Quick Templates
        </label>
        
        {/* Category Filter */}
        <div className="relative">
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setShowAll(false); // Reset show all when category changes
            }}
            className="text-xs px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:ring-1 focus:ring-blue-500 appearance-none cursor-pointer pr-6"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All' : cat}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-1 top-1/2 transform -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
        </div>
      </div>
      
      {/* Templates Grid */}
      <div className="grid grid-cols-1 gap-2">
        {displayedTemplates.map((template) => (
          <Button
            key={template.id}
            variant="outline"
            size="sm"
            onClick={() => onTemplateSelect(template.prompt)}
            className="text-left justify-start h-auto py-2 px-3 group hover:border-blue-300 dark:hover:border-blue-600"
            aria-label={`Use template: ${template.name}`}
          >
            <div className="flex items-start gap-2 w-full">
              <FileText className="w-3 h-3 mt-0.5 flex-shrink-0 text-gray-400 group-hover:text-blue-500" />
              <div className="flex-1 min-w-0">
                <div className="font-medium text-xs text-gray-900 dark:text-gray-100 truncate">
                  {template.name}
                </div>
                {template.category && (
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {template.category}
                  </div>
                )}
              </div>
            </div>
          </Button>
        ))}
      </div>
      
      {/* Show More/Less Button */}
      {filteredTemplates.length > 4 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowAll(!showAll)}
          className="w-full text-xs"
        >
          {showAll ? 'Show Less' : `Show All (${filteredTemplates.length - 4} more)`}
        </Button>
      )}
      
      {/* Empty State */}
      {filteredTemplates.length === 0 && (
        <div className="text-center py-4 text-sm text-gray-500 dark:text-gray-400">
          No templates found for "{selectedCategory}" category.
        </div>
      )}
    </div>
  );
};

export default TemplateSelector;