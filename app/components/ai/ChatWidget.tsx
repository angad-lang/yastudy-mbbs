'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Message } from './ChatMessage';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { Bot, X, Maximize2, Minimize2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'yastudy_ai_chat_history';
const SESSION_KEY = 'yastudy_ai_session_id';

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load history from local storage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse chat history', e);
      }
    } else {
      // Default greeting message
      setMessages([
        {
          id: '1',
          role: 'assistant',
          content: 'Hi! I am Yastudy AI. How can I help you with your study abroad journey today?',
        }
      ]);
    }

    let sid = localStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid = Date.now().toString() + Math.random().toString(36).substring(7);
      localStorage.setItem(SESSION_KEY, sid);
    }
    setSessionId(sid);
  }, []);

  // Save history on change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const clearHistory = () => {
    if (window.confirm('Are you sure you want to clear the chat history?')) {
      const newSid = Date.now().toString() + Math.random().toString(36).substring(7);
      localStorage.setItem(SESSION_KEY, newSid);
      setSessionId(newSid);

      const defaultMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Hi! I am Yastudy AI. How can I help you with your study abroad journey today?',
      };
      setMessages([defaultMessage]);
      localStorage.setItem(STORAGE_KEY, JSON.stringify([defaultMessage]));
    }
  };

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const assistantMessageId = (Date.now() + 1).toString();

    // Add empty assistant message that we will stream into
    setMessages((prev) => [
      ...prev,
      { id: assistantMessageId, role: 'assistant', content: '', sources: [] },
    ]);

    try {
      // Read from .env, fallback to localhost for local development
      const apiUrl = process.env.NEXT_PUBLIC_AI_API || 'https://ai.yastudy.com/api';

      const response = await fetch(`${apiUrl}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: text, session_id: sessionId }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      if (!response.body) {
        throw new Error('No readable stream available');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');

      let done = false;

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;

        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const dataStr = line.slice(6);
              if (dataStr === '[DONE]') continue;

              try {
                const data = JSON.parse(dataStr);

                setMessages((prev) => prev.map(msg => {
                  if (msg.id === assistantMessageId) {
                    return {
                      ...msg,
                      content: msg.content + (data.content || ''),
                      sources: data.sources && data.sources.length > 0 ? data.sources : msg.sources
                    };
                  }
                  return msg;
                }));
              } catch (e) {
                console.error('Error parsing SSE json', e, dataStr);
              }
            }
          }
        }
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages((prev) => prev.map(msg => {
        if (msg.id === assistantMessageId) {
          return {
            ...msg,
            content: msg.content || 'Sorry, I encountered an error. Please try again later.'
          };
        }
        return msg;
      }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-24 right-4 md:bottom-28 md:right-6 w-14 h-14 bg-naranga rounded-full shadow-lg hover:shadow-xl hover:opacity-90 flex items-center justify-center transition-all z-50 focus:outline-none focus:ring-4 focus:ring-naranga/50"
            aria-label="Open AI Chat"
          >
            <Bot className="w-7 h-7 text-white" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed z-[100] flex flex-col overflow-hidden bg-white dark:bg-gray-900 shadow-2xl transition-all
              bottom-0 right-0 left-0 top-0 rounded-none
              md:bottom-24 md:right-6 md:left-auto md:top-auto md:w-[380px] md:h-[600px] md:max-h-[calc(100vh-120px)] md:rounded-2xl md:border md:border-gray-200 md:dark:border-gray-800"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-naranga text-white shadow-md z-10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Yastudy AI</h3>
                  <p className="text-xs text-white/80 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                    Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-white/80">
                <button
                  onClick={clearHistory}
                  className="p-1.5 hover:bg-white/20 rounded-md transition-colors"
                  title="Clear history"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-white/20 rounded-md transition-colors ml-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950 scroll-smooth">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <ChatInput onSend={handleSendMessage} isLoading={isLoading} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
