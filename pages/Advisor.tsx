
import React, { useState, useRef, useEffect } from 'react';
import { getStellarAdvice } from '../services/geminiService';

export const Advisor: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: "Greetings, observer! I am your EyeVision Advisor. Looking for high-precision optics for deep-sky observation, or perhaps some help choosing an astrophotography rig?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const aiResponse = await getStellarAdvice(userMsg);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse || 'I am lost in a nebula... try again!' }]);
    setIsTyping(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 h-[calc(100vh-200px)] flex flex-col">
      <div className="text-center mb-8">
        <h1 className="font-orbitron text-3xl font-bold text-white">EyeVision Advisor</h1>
        <p className="text-slate-400">Precision Guidance by Gemini AI</p>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 bg-slate-900/50 border border-slate-800 rounded-3xl p-6 overflow-y-auto space-y-6 mb-6"
      >
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl px-5 py-3 ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-800 text-slate-200 rounded-tl-none'}`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-800 text-slate-400 px-5 py-3 rounded-2xl rounded-tl-none flex gap-1">
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-slate-600 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="relative">
        <input 
          type="text" 
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask me anything about EyeVision optics..." 
          className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 pr-16 focus:border-indigo-500 focus:outline-none transition-colors"
        />
        <button 
          type="submit"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center hover:bg-indigo-700 transition-colors"
        >
          <i className="fas fa-paper-plane"></i>
        </button>
      </form>
    </div>
  );
};