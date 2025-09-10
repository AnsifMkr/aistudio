import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { fn } from 'storybook/test';
import ModelSelector from '../components/selectors/ModelSelector';
import { mockModels } from '../data/mockData';

const meta: Meta<typeof ModelSelector> = {
  title: 'Selectors/ModelSelector',
  component: ModelSelector,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A dropdown selector for choosing between different AI models with provider information.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    selectedModel: {
      control: 'text',
      description: 'The currently selected model ID',
    },
    models: {
      description: 'Array of available AI models',
    },
    loading: {
      control: 'boolean',
      description: 'Whether the selector is in a loading state',
    },
  },
  args: {
    onModelChange: fn(),
    models: mockModels,
  },
  decorators: [
    (Story) => (
      <div className="w-80 p-4">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    selectedModel: 'gpt-4',
    models: mockModels,
  },
};

export const Loading: Story = {
  args: {
    selectedModel: 'gpt-4',
    models: mockModels,
    loading: true,
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [selectedModel, setSelectedModel] = useState('gpt-4');
    
    return (
      <ModelSelector
        {...args}
        selectedModel={selectedModel}
        onModelChange={setSelectedModel}
      />
    );
  },
  args: {
    models: mockModels,
  },
};

export const LimitedModels: Story = {
  args: {
    selectedModel: 'gpt-3.5-turbo',
    models: mockModels.slice(0, 2), // Only show first 2 models
  },
};

export const SingleModel: Story = {
  args: {
    selectedModel: 'claude-3',
    models: [mockModels[2]], // Only Claude
  },
};

export const WithCustomModels: Story = {
  args: {
    selectedModel: 'custom-model',
    models: [
      ...mockModels,
      {
        id: 'custom-model',
        name: 'Custom Model',
        provider: 'Custom Provider',
        icon: '🔬',
      },
      {
        id: 'experimental-model',
        name: 'Experimental AI',
        provider: 'Research Lab',
        icon: '⚗️',
      },
    ],
  },
};