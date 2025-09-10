import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';
import ChatMessage from '../components/chat/ChatMessage';
import type { Message } from '../types';

const meta: Meta<typeof ChatMessage> = {
  title: 'ChatMessage',
  component: ChatMessage,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A chat message component that displays user and AI messages with interaction capabilities.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    message: {
      description: 'The message object containing role, content, and timestamp',
    },
    onCopy: {
      description: 'Callback function called when the copy button is clicked',
    },
  },
  args: {
    onCopy: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl p-4">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleUserMessage: Message = {
  role: 'user',
  content: 'Hello! Can you help me understand how React hooks work?',
  timestamp: Date.now() - 60000, // 1 minute ago
};

const sampleAIMessage: Message = {
  role: 'assistant',
  content: `React hooks are functions that let you use state and other React features in functional components. Here are the key points:

1. **useState**: Manages component state
2. **useEffect**: Handles side effects and lifecycle events  
3. **useContext**: Consumes context values
4. **Custom hooks**: Reusable stateful logic

Hooks must be called at the top level of your function component, never inside loops, conditions, or nested functions. This ensures that hooks are called in the same order every time the component renders.

Would you like me to show you some examples?`,
  timestamp: Date.now() - 30000, // 30 seconds ago
};

const longAIMessage: Message = {
  role: 'assistant',
  content: `Here's a comprehensive explanation of how to build a React application:

## Getting Started

First, you'll want to set up your development environment:

\`\`\`bash
npx create-react-app my-app
cd my-app
npm start
\`\`\`

## Core Concepts

### 1. Components
Components are the building blocks of React applications. They can be functional or class-based.

### 2. Props
Props are how you pass data between components.

### 3. State
State allows components to manage and update their own data.

### 4. Event Handling
React uses synthetic events to handle user interactions.

This is a longer message to demonstrate how the chat component handles multi-line content with code blocks and formatting.`,
  timestamp: Date.now() - 120000, // 2 minutes ago
};

export const UserMessage: Story = {
  args: {
    message: sampleUserMessage,
  },
};

export const AIMessage: Story = {
  args: {
    message: sampleAIMessage,
  },
};

export const LongAIMessage: Story = {
  args: {
    message: longAIMessage,
  },
};

export const ShortUserMessage: Story = {
  args: {
    message: {
      role: 'user',
      content: 'Thanks!',
      timestamp: Date.now() - 5000,
    },
  },
};

export const CodeMessage: Story = {
  args: {
    message: {
      role: 'assistant',
      content: `Here's a simple React component example:

\`\`\`jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}

export default Counter;
\`\`\`

This component demonstrates the useState hook for managing state.`,
      timestamp: Date.now() - 180000,
    },
  },
};

export const Conversation: Story = {
  render: () => (
    <div className="space-y-4">
      <ChatMessage 
        message={sampleUserMessage} 
        onCopy={fn()}
      />
      <ChatMessage 
        message={sampleAIMessage} 
        onCopy={fn()}
      />
      <ChatMessage 
        message={{
          role: 'user',
          content: 'Can you show me a practical example?',
          timestamp: Date.now() - 15000,
        }} 
        onCopy={fn()}
      />
      <ChatMessage 
        message={{
          role: 'assistant',
          content: 'Of course! Here\'s a practical example of a todo list component using React hooks.',
          timestamp: Date.now() - 5000,
        }} 
        onCopy={fn()}
      />
    </div>
  ),
};