import React, { useRef, useEffect } from 'react';
import { Send, Loader2, Zap, MessageCircle, Settings, Copy, Download } from 'lucide-react';
import type { Message } from '../../types';
import ChatMessage from './ChatMessage';
import Button from '../ui/Button';

interface ChatInterfaceProps {
  messages: Message[];
  prompt: string;
  onPromptChange: (prompt: string) => void;
  onSendMessage: () => void;
  loading: boolean;
  onCopyMessage: (content: string) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  prompt,
  onPromptChange,
  onSendMessage,
  loading,
  onCopyMessage
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [prompt]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (prompt.trim() && !loading) {
        onSendMessage();
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !loading) {
      onSendMessage();
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 lg:ml-80">
      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="p-4">
            <div className="space-y-4 max-w-4xl mx-auto">
              {messages.map((message, index) => (
                <ChatMessage
                  key={`${message.timestamp}-${index}`}
                  message={message}
                  onCopy={onCopyMessage}
                />
              ))}
              {loading && <LoadingMessage />}
              <div ref={messagesEndRef} />
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <div className="p-4">
          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSubmit} className="flex gap-3 items-end">
              <div className="flex-1">
                <div className="relative">
                  <textarea
                    ref={textareaRef}
                    value={prompt}
                    onChange={(e) => onPromptChange(e.target.value)}
                    placeholder="Type your message here..."
                    disabled={loading}
                    rows={1}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ 
                      minHeight: '52px', 
                      maxHeight: '200px',
                      overflowY: 'auto'
                    }}
                    onKeyDown={handleKeyDown}
                    aria-label="Message input"
                  />
                  
                  {/* Character count indicator */}
                  <div className="absolute bottom-2 right-2 text-xs text-gray-400 dark:text-gray-500">
                    {prompt.length}
                  </div>
                </div>
              </div>
              
              <Button
                type="submit"
                disabled={!prompt.trim() || loading}
                loading={loading}
                size="lg"
                className="h-[52px] px-6"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline ml-2">Send</span>
              </Button>
            </form>
            
            {/* Input Helper Text */}
            <div className="mt-2 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <div>
                Press Enter to send, Shift+Enter for new line
              </div>
              <div className="flex items-center gap-4">
                <span>{messages.length} messages</span>
                {loading && (
                  <span className="flex items-center gap-1">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    Processing...
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Empty State Component
const EmptyState: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-full p-4">
      <div className="max-w-md text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Zap className="w-10 h-10 text-white" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
          Welcome to AI Studio
        </h2>
        
        <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
          Start a conversation by typing a message below, or select a template from the sidebar to get started quickly.
        </p>
        
        <div className="grid grid-cols-2 gap-3 text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <Settings className="w-4 h-4 text-blue-500" />
            <span>Adjustable parameters</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <MessageCircle className="w-4 h-4 text-green-500" />
            <span>Interactive chat</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <Copy className="w-4 h-4 text-purple-500" />
            <span>Copy responses</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <Download className="w-4 h-4 text-orange-500" />
            <span>Export conversations</span>
          </div>
        </div>
        
        <div className="mt-6 text-xs text-gray-400 dark:text-gray-500">
          This is a prototype interface showcasing modern AI chat features
        </div>
      </div>
    </div>
  );
};

// Loading Message Component
const LoadingMessage: React.FC = () => {
  return (
    <div className="flex gap-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 mr-8 animate-message-in">
      <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-sm font-medium text-gray-700 dark:text-gray-300 flex-shrink-0">
        <Loader2 className="w-4 h-4 animate-spin" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
            AI Assistant
          </span>
        </div>
        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
          <span className="text-sm">Thinking...</span>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;