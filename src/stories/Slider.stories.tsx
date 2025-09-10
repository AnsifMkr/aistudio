import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { fn } from 'storybook/test';
import Slider from '../components/ui/Slider';

const meta: Meta<typeof Slider> = {
  title: 'UI/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A customizable slider component for adjusting numerical values with visual feedback.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'The label displayed above the slider',
    },
    value: {
      control: 'number',
      description: 'The current value of the slider',
    },
    min: {
      control: 'number',
      description: 'The minimum value',
    },
    max: {
      control: 'number',
      description: 'The maximum value',
    },
    step: {
      control: 'number',
      description: 'The step increment',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the slider is disabled',
    },
  },
  args: {
    onChange: fn(),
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
    label: 'Default Slider',
    value: 50,
    min: 0,
    max: 100,
    step: 1,
  },
};

export const Temperature: Story = {
  args: {
    label: 'Temperature',
    value: 0.7,
    min: 0,
    max: 2,
    step: 0.1,
  },
};

export const MaxTokens: Story = {
  args: {
    label: 'Max Tokens',
    value: 1000,
    min: 1,
    max: 4000,
    step: 100,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Slider',
    value: 25,
    min: 0,
    max: 100,
    step: 1,
    disabled: true,
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value || 0.7);
    
    return (
      <Slider
        {...args}
        value={value}
        onChange={setValue}
      />
    );
  },
  args: {
    label: 'Interactive Slider',
    value: 0.7,
    min: 0,
    max: 2,
    step: 0.1,
  },
};

export const MultipleSliders: Story = {
  render: () => {
    const [temp, setTemp] = useState(0.7);
    const [tokens, setTokens] = useState(1000);
    const [topP, setTopP] = useState(1);
    
    return (
      <div className="space-y-6">
        <Slider
          label="Temperature"
          value={temp}
          onChange={setTemp}
          min={0}
          max={2}
          step={0.1}
        />
        <Slider
          label="Max Tokens"
          value={tokens}
          onChange={setTokens}
          min={1}
          max={4000}
          step={100}
        />
        <Slider
          label="Top P"
          value={topP}
          onChange={setTopP}
          min={0}
          max={1}
          step={0.05}
        />
      </div>
    );
  },
};