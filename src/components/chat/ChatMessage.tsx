import React, { useState } from 'react';
import { Copy, Check, User, Bot } from 'lucide-react';
import type { Message } from '../../types';
import Button from '../ui/Button';

interface ChatMessageProps {
  message: Message;
  onCopy?: (content: string) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, onCopy }) => {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';
  
  const handleCopy = async () => {
    if (!onCopy) return;
    
    try {
      await navigator.clipboard.writeText(message.content);
      onCopy(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div 
      className={`flex gap-3 p-4 rounded-lg animate-message-in ${
        isUser 
          ? 'bg-blue-50 dark:bg-blue-900/20 ml-8' 
          : 'bg-gray-50 dark:bg-gray-800/50 mr-8'
      }`}
      role="article"
      aria-label={`${isUser ? 'User' : 'AI'} message`}
    >
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 ${
        isUser 
          ? 'bg-blue-600 text-white' 
          : 'bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
      }`}>
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>
      
      {/* Message Content */}
      <div className="flex-1 min-w-0">
        {/* Message Header */}
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
            {isUser ? 'You' : 'AI Assistant'}
          </span>
          <time 
            className="text-xs text-gray-400 dark:text-gray-500"
            dateTime={new Date(message.timestamp).toISOString()}
          >
            {formatTime(message.timestamp)}
          </time>
        </div>
        
        {/* Message Text */}
        <div className="text-sm text-gray-900 dark:text-gray-100 whitespace-pre-wrap break-words">
          {message.content}
        </div>
        
        {/* Action Buttons (only for AI messages) */}
        {!isUser && onCopy && (
          <div className="mt-3 flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              className="text-xs h-7 px-2"
              aria-label="Copy message content"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 mr-1" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 mr-1" />
                  Copy
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;