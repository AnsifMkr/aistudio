import React, { useState, useCallback } from 'react';
import type { Message, AIParameters } from '../types';
import { mockModels, mockTemplates, defaultParameters, simulateAIResponse } from '../data/mockData';
import Header from './layout/Header';
import Sidebar from './layout/Sidebar';
import ChatInterface from './chat/ChatInterface';

const AIInterface: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState('gpt-4');
  const [messages, setMessages] = useState<Message[]>([]);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [parameters, setParameters] = useState<AIParameters>(defaultParameters);

  // Handle sending a message
  const handleSendMessage = useCallback(async () => {
    if (!prompt.trim() || loading) return;
    
    const userMessage: Message = { 
      role: 'user', 
      content: prompt.trim(), 
      timestamp: Date.now() 
    };
    
    setMessages(prev => [...prev, userMessage]);
    setPrompt('');
    setLoading(true);
    
    try {
      const response = await simulateAIResponse(prompt, selectedModel, parameters);
      const aiMessage: Message = { 
        role: 'assistant', 
        content: response, 
        timestamp: Date.now() 
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error generating response:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: 'I apologize, but I encountered an error while processing your request. Please try again.',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  }, [prompt, selectedModel, parameters, loading]);

  // Handle parameter changes
  const handleParameterChange = useCallback((param: keyof AIParameters, value: number) => {
    setParameters(prev => ({ ...prev, [param]: value }));
  }, []);

  // Handle template selection
  const handleTemplateSelect = useCallback((templatePrompt: string) => {
    setPrompt(templatePrompt);
    setSidebarOpen(false); // Close sidebar on mobile after selection
  }, []);

  // Handle message copying
  const handleCopyMessage = useCallback(async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      // Could add a toast notification here
    } catch (err) {
      console.error('Failed to copy message:', err);
    }
  }, []);

  // Handle chat export
  const handleExportChat = useCallback(() => {
    const chatData = {
      model: selectedModel,
      parameters,
      messages,
      timestamp: new Date().toISOString(),
      messageCount: messages.length
    };
    
    const blob = new Blob([JSON.stringify(chatData, null, 2)], { 
      type: 'application/json' 
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-chat-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [selectedModel, parameters, messages]);

  // Handle sidebar toggle
  const handleSidebarToggle = useCallback(() => {
    setSidebarOpen(prev => !prev);
  }, []);

  // Close sidebar when clicking on backdrop (mobile)
  const handleBackdropClick = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      {/* Header */}
      <Header
        sidebarOpen={sidebarOpen}
        onSidebarToggle={handleSidebarToggle}
        onExportChat={handleExportChat}
        canExport={messages.length > 0}
      />

      {/* Main Content Area */}
      <div className="flex h-[calc(100vh-64px)] lg:h-[calc(100vh-80px)]">
        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
          models={mockModels}
          templates={mockTemplates}
          onTemplateSelect={handleTemplateSelect}
          parameters={parameters}
          onParameterChange={handleParameterChange}
          loading={loading}
        />

        {/* Chat Interface */}
        <ChatInterface
          messages={messages}
          prompt={prompt}
          onPromptChange={setPrompt}
          onSendMessage={handleSendMessage}
          loading={loading}
          onCopyMessage={handleCopyMessage}
        />
      </div>

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={handleBackdropClick}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default AIInterface;