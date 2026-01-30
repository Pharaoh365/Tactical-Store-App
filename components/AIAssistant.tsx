import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { generateTacticalResponse } from '../services/geminiService';
import { GlassPanel, SectionHeader, TacticalButton } from './TacticalUI';
import { Send, Bot, User, Mic } from 'lucide-react';

export const AIAssistant: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'model',
      text: 'VANGUARD TACTICAL AI ONLINE. SYSTEM UPGRADE COMPLETE: NEXUS SHARED CORE INTEGRATED. HUB-AND-SPOKE ARCHITECTURE ACTIVE.',
      timestamp: new Date()
    }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Simulate network delay for effect
    const responseText = await generateTacticalResponse(userMsg.text);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div className="p-6 h-full flex flex-col animate-in fade-in duration-500">
      <SectionHeader title="Tactical AI" subtitle="Vanguard Ballistics & Intel" />

      <GlassPanel className="flex-1 flex flex-col border-cyan-500/50 p-0 overflow-hidden">
        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth" ref={scrollRef}>
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`
                w-10 h-10 rounded flex items-center justify-center shrink-0 border
                ${msg.role === 'model' ? 'bg-cyan-900/50 border-cyan-500 text-cyan-400' : 'bg-slate-800 border-slate-600 text-slate-300'}
              `}>
                {msg.role === 'model' ? <Bot size={20} /> : <User size={20} />}
              </div>
              
              <div className={`
                max-w-[80%] p-4 rounded-sm border backdrop-blur-sm
                ${msg.role === 'model' 
                  ? 'bg-cyan-950/30 border-cyan-500/30 text-cyan-100' 
                  : 'bg-slate-800/50 border-slate-600 text-slate-200'}
              `}>
                <p className="text-sm font-mono-tech leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                <span className="text-[10px] opacity-50 block mt-2 font-mono-tech uppercase">
                  {msg.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>
          ))}
          {loading && (
             <div className="flex gap-4">
                <div className="w-10 h-10 rounded flex items-center justify-center border bg-cyan-900/50 border-cyan-500 text-cyan-400 animate-pulse">
                  <Bot size={20} />
                </div>
                <div className="flex items-center text-cyan-500 font-mono-tech text-xs tracking-widest animate-pulse">
                  PROCESSING INTEL...
                </div>
             </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-black/40 border-t border-cyan-500/20 flex gap-4">
          <button className="p-3 text-slate-400 hover:text-cyan-500 border border-transparent hover:border-cyan-500/50 transition-all">
            <Mic size={20} />
          </button>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="ENTER COMMAND OR QUERY..."
            className="flex-1 bg-transparent border-b border-slate-600 focus:border-cyan-500 text-cyan-100 font-mono-tech placeholder:text-slate-600 focus:outline-none py-2 transition-colors"
          />
          <TacticalButton onClick={handleSend} className="px-6">
            <Send size={18} />
          </TacticalButton>
        </div>
      </GlassPanel>
    </div>
  );
};