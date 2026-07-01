import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Bot, User } from 'lucide-react';
import { SourceCard } from './SourceCard';

export interface MessageSource {
  document: string;
  page: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: MessageSource[];
}

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex w-full gap-3 ${isAssistant ? 'justify-start' : 'justify-end'}`}>
      {isAssistant && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-naranga/10 dark:bg-naranga/20 flex items-center justify-center">
          <Bot className="w-5 h-5 text-naranga dark:text-naranga" />
        </div>
      )}
      
      <div className={`flex flex-col max-w-[85%] ${isAssistant ? 'items-start' : 'items-end'}`}>
        <div 
          className={`px-4 py-3 rounded-2xl shadow-sm text-sm ${
            isAssistant 
              ? 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 rounded-tl-sm' 
              : 'bg-naranga text-white rounded-tr-sm'
          }`}
        >
          {isAssistant ? (
            message.content === '' ? (
              <div className="flex space-x-1.5 items-center h-5 px-1">
                <div className="w-1.5 h-1.5 bg-naranga/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1.5 h-1.5 bg-naranga/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1.5 h-1.5 bg-naranga/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            ) : (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </div>
            )
          ) : (
            <div className="whitespace-pre-wrap">{message.content}</div>
          )}
        </div>
        

      </div>
    </div>
  );
};
