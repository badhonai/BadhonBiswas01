import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2 } from 'lucide-react';
import GlassCard from './GlassCard';
import { chatWithGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm Badhon's AI Assistant. Ask me anything about his projects, skills, or experience." }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const history = messages
        .filter(m => !m.isError)
        .map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        }));

      const responseText = await chatWithGemini(userMessage, history);
      
      setMessages(prev => [...prev, { role: 'model', text: responseText || "I didn't get a response." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I'm having trouble connecting to the brain right now.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
      {isOpen && (
        <GlassCard className="mb-6 w-80 md:w-96 h-[500px] flex flex-col overflow-hidden animate-fade-in ring-1 ring-slate-200 shadow-2xl !bg-white/90 backdrop-blur-3xl !rounded-[2rem]">
          {/* Chat Header */}
          <div className="p-5 bg-white/50 border-b border-slate-100 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-slate-900" />
              <h3 className="font-bold text-slate-900 text-sm tracking-wide">AI Assistant</h3>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-900 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`
                    max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm font-medium
                    ${msg.role === 'user' 
                      ? 'bg-slate-900 text-white rounded-tr-sm' 
                      : 'bg-white border border-slate-100 text-slate-700 rounded-tl-sm'}
                  `}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl rounded-tl-sm flex items-center gap-2 shadow-sm border border-slate-100">
                   <Loader2 className="w-4 h-4 animate-spin text-slate-900" />
                   <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="p-4 border-t border-slate-100 bg-white">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask something..."
                className="w-full bg-slate-50 border-none rounded-full py-3.5 pl-5 pr-12 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/5 placeholder-slate-400 font-medium"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2 top-2 p-1.5 bg-slate-900 hover:bg-black rounded-full text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send size={14} />
              </button>
            </div>
          </form>
        </GlassCard>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          p-5 rounded-full shadow-2xl transition-all duration-300 z-50
          ${isOpen 
            ? 'bg-white text-slate-900 rotate-90 ring-1 ring-slate-200' 
            : 'bg-slate-900 text-white hover:scale-110 hover:shadow-slate-900/20'}
        `}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};

export default AIChat;