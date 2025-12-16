import React, { useState, useRef, useEffect } from 'react';
import { Member } from '../types';
import { chatWithOnboardingAI } from '../services/geminiService';
import { Bot, ChevronRight, X } from 'lucide-react';

interface OnboardingModalProps {
  allMembers: Member[];
  onComplete: (filters?: any, suggestedIds?: string[]) => void;
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ allMembers, onComplete, onClose }) => {
  const [history, setHistory] = useState<{role: 'user' | 'model', content: string}[]>([
    { role: 'model', content: "Welcome to SciTech Nexus. I am your AI Supervisor. What is your primary objective for this session? (e.g., Team formation, Skill assessment, Event planning)" }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newHistory = [...history, { role: 'user' as const, content: input }];
    setHistory(newHistory);
    setInput('');
    setIsThinking(true);

    const response = await chatWithOnboardingAI(newHistory, allMembers);
    
    setIsThinking(false);
    
    if (response.action) {
       // AI has decided on an action
       setHistory([...newHistory, { role: 'model', content: response.text }]);
       setTimeout(() => {
         onComplete(response.action?.filters, response.action?.suggestedMemberIds);
       }, 1500);
    } else {
       // Continue conversation
       setHistory(prev => [...prev, { role: 'model', content: response.text }]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-cyber-dark border border-cyber-cyan/30 rounded-2xl shadow-[0_0_50px_rgba(0,240,255,0.1)] overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Header */}
        <div className="bg-slate-900 p-6 flex justify-between items-center border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyber-cyan/10 flex items-center justify-center border border-cyber-cyan">
              <Bot className="text-cyber-cyan" />
            </div>
            <div>
              <h2 className="text-white font-orbitron text-xl">SYSTEM INITIALIZATION</h2>
              <p className="text-slate-400 text-xs font-rajdhani tracking-widest">SESSION PROTOCOL</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors text-sm font-rajdhani uppercase tracking-widest flex items-center gap-1">
            Skip Initialization <ChevronRight size={14} />
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {history.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`
                max-w-[80%] p-4 rounded-xl text-sm leading-relaxed font-rajdhani
                ${msg.role === 'user' 
                  ? 'bg-slate-800 text-white rounded-br-none' 
                  : 'bg-cyber-cyan/5 border border-cyber-cyan/20 text-cyan-50 rounded-bl-none'}
              `}>
                {msg.content}
              </div>
            </div>
          ))}
          {isThinking && (
             <div className="flex justify-start animate-pulse">
                <div className="text-cyber-cyan text-xs font-orbitron">PROCESSING INPUT...</div>
             </div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 bg-slate-900 border-t border-slate-800 flex gap-3">
          <input 
            autoFocus
            type="text" 
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="State your purpose..."
            className="flex-1 bg-black border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-cyber-cyan outline-none font-rajdhani"
          />
          <button type="submit" className="bg-cyber-cyan hover:bg-white text-black font-bold px-6 py-2 rounded-lg transition-colors font-orbitron">
            SEND
          </button>
        </form>
      </div>
    </div>
  );
};
