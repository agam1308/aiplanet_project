import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2 } from 'lucide-react';

const ChatInterface = ({ onSendMessage, messages, isLoading }) => {
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-[var(--color-bg-primary)]">
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
            <Bot className="w-16 h-16 mb-4" />
            <h3 className="text-xl font-medium">Ready to chat</h3>
            <p className="max-w-md mt-2">
              Ask questions to your workflow. Ensure the workflow is valid and running.
            </p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'user' 
                ? 'bg-[var(--color-accent)]' 
                : 'bg-[var(--color-bg-tertiary)] border border-[var(--color-border)]'
            }`}>
              {msg.role === 'user' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-[var(--color-text-secondary)]" />}
            </div>
            
            <div className={`rounded-2xl px-5 py-3 max-w-[80%] ${
              msg.role === 'user'
                ? 'bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-white'
                : 'bg-[var(--color-bg-secondary)] border border-[var(--color-border)]'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-4">
             <div className="w-10 h-10 rounded-full bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] flex items-center justify-center shrink-0">
               <Bot className="w-5 h-5 text-[var(--color-text-secondary)]" />
             </div>
             <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-2xl px-5 py-3">
               <Loader2 className="w-5 h-5 animate-spin text-[var(--color-accent)]" />
             </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="p-4 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto relative flex items-center">
          <input
            type="text"
            className="w-full bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] rounded-full pl-5 pr-14 py-3 focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] outline-none transition-all"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button 
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 p-2 rounded-full bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
