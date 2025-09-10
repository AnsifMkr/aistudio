import type { AIModel, PromptTemplate, AIParameters } from '../types';

export const mockModels: AIModel[] = [
  { 
    id: 'gpt-4', 
    name: 'GPT-4', 
    provider: 'OpenAI', 
    icon: '🧠' 
  },
  { 
    id: 'gpt-3.5-turbo', 
    name: 'GPT-3.5 Turbo', 
    provider: 'OpenAI', 
    icon: '⚡' 
  },
  { 
    id: 'claude-3', 
    name: 'Claude 3', 
    provider: 'Anthropic', 
    icon: '🎭' 
  },
  { 
    id: 'gemini-pro', 
    name: 'Gemini Pro', 
    provider: 'Google', 
    icon: '💎' 
  },
  { 
    id: 'llama-2', 
    name: 'Llama 2', 
    provider: 'Meta', 
    icon: '🦙' 
  },
];

export const mockTemplates: PromptTemplate[] = [
  { 
    id: '1', 
    name: 'Creative Writing', 
    prompt: 'Write a creative story about a character who discovers they have an unusual superpower. Include vivid descriptions and compelling dialogue.',
    category: 'Creative'
  },
  { 
    id: '2', 
    name: 'Code Review', 
    prompt: 'Please review the following code and provide suggestions for improvement, including best practices, potential bugs, and optimization opportunities:\n\n[Paste your code here]',
    category: 'Development'
  },
  { 
    id: '3', 
    name: 'Summarization', 
    prompt: 'Summarize the following text in 3 key points, highlighting the most important information:\n\n[Paste your text here]',
    category: 'Analysis'
  },
  { 
    id: '4', 
    name: 'Translation', 
    prompt: 'Translate the following text to [target language], maintaining the original tone and context:\n\n[Paste your text here]',
    category: 'Language'
  },
  { 
    id: '5', 
    name: 'Business Email', 
    prompt: 'Write a professional business email regarding [topic]. The tone should be formal yet friendly, and include all necessary details.',
    category: 'Business'
  },
  { 
    id: '6', 
    name: 'Explain Concept', 
    prompt: 'Explain the concept of [topic] in simple terms, using analogies and examples that would be easy for a beginner to understand.',
    category: 'Education'
  },
  { 
    id: '7', 
    name: 'Problem Solving', 
    prompt: 'Help me solve this problem step-by-step: [describe your problem]. Break down the solution into clear, actionable steps.',
    category: 'Problem Solving'
  },
  { 
    id: '8', 
    name: 'Research Summary', 
    prompt: 'Research and provide a comprehensive summary of [topic], including current trends, key findings, and future implications.',
    category: 'Research'
  },
];

export const defaultParameters: AIParameters = {
  temperature: 0.7,
  maxTokens: 1000,
  topP: 1,
  frequencyPenalty: 0,
};

export const parameterLimits = {
  temperature: { min: 0, max: 2, step: 0.1 },
  maxTokens: { min: 1, max: 4000, step: 100 },
  topP: { min: 0, max: 1, step: 0.05 },
  frequencyPenalty: { min: 0, max: 2, step: 0.1 },
} as const;

// Mock API responses for demonstration
export const mockResponses: string[] = [
  "This is a simulated AI response based on your prompt. In a real application, this would connect to an actual AI API service like OpenAI, Anthropic, or Google's AI platforms.",
  
  "Thank you for testing this AI interface prototype! The response generation is currently simulated, but all the UI components and features are fully functional. This demonstrates how a real AI chat interface would work.",
  
  "I understand your request. Here's a comprehensive response that showcases the chat functionality of this interface. The parameters you've set (temperature, max tokens, etc.) would normally influence the AI's response characteristics.",
  
  "This prototype demonstrates key features found in modern AI interfaces: model selection, parameter adjustment, template usage, conversation history, and export capabilities. Each component is designed for optimal user experience.",
  
  "Great question! In a production environment, this interface would send your prompt along with the selected parameters to the chosen AI model's API. The response would then be processed and displayed with options to copy or export the conversation.",
];

// Simulate API delay and responses
export const simulateAIResponse = async (prompt: string, model: string, parameters: AIParameters): Promise<string> => {
  // Simulate network delay
  const delay = Math.random() * 2000 + 1000; // 1-3 seconds
  await new Promise(resolve => setTimeout(resolve, delay));
  
  // Select response based on prompt characteristics
  let responseIndex = 0;
  
  if (prompt.toLowerCase().includes('explain') || prompt.toLowerCase().includes('how')) {
    responseIndex = 2;
  } else if (prompt.toLowerCase().includes('code') || prompt.toLowerCase().includes('programming')) {
    responseIndex = 3;
  } else if (prompt.toLowerCase().includes('creative') || prompt.toLowerCase().includes('story')) {
    responseIndex = 4;
  } else {
    responseIndex = Math.floor(Math.random() * mockResponses.length);
  }
  
  return mockResponses[responseIndex];
};