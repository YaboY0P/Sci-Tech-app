import React, { useState, useRef, useEffect } from 'react';
import { Member } from '../types';
import { generateGroupSuggestions, chatWithOnboardingAI } from '../services/geminiService';
import { Bot, Send, Loader2, UserPlus, Trash2 } from 'lucide-react';

interface ChatInterfaceProps {
  selectedMembers: Member[];
  allMembers: Member[];
  onSelectMember: (id: string) => void;
  initialMode?: 'general' | 'skill_search';
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ 
  selectedMembers, 
  allMembers, 
  onSelectMember,
  initialMode = 'general'
}) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: initialMode === 'skill_search' 
        ? "I can help you find experts. Which specific hard or soft skill are you looking for?" 
        : "Greetings, Vice President. I am ready to assist with team formation and skill analysis." 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // If initial mode changes, reset or append message
  useEffect(() => {
    if (initialMode === 'skill_search' && messages.length === 1 && messages[0].content.includes("Greetings")) {
        setMessages([{ role: 'assistant', content: "I can help you find experts. Which specific hard or soft skill are you looking for?" }]);
    }
  }, [initialMode]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    let responseText = "";

    // Use onboarding AI service if in skill search mode for better extraction
    if (initialMode === 'skill_search') {
         // Convert history to format expected by onboarding service
         const history = messages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user' as any, content: m.content }));
         history.push({ role: 'user', content: userMessage });
         
         const res = await chatWithOnboardingAI(history as any, allMembers, 'skill_search');
         responseText = res.text;

         if (res.action?.suggestedMemberIds) {
             // Automatically select the suggested members
             // We can trigger an alert or visually update
             res.action.suggestedMemberIds.forEach(id => onSelectMember(id));
         }

    } else {
        const contextMembers = selectedMembers.length > 0 ? selectedMembers : allMembers;
        const historyStr = messages.map(m => `${m.role.toUpperCase()}: ${m.content}`).join('\n');
        responseText = await generateGroupSuggestions(userMessage, contextMembers, historyStr);
    }

    setMessages(prev => [...prev, { role: 'assistant', content: responseText }]);
    setIsLoading(false);
  };

  return (
    <div className="h-full flex flex-col bg-mono-dark border-l border-white/10">
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black">
        <div className="flex items-center gap-2 text-white font-orbitron">
          <Bot size={20} />
          <span>NEXUS AI {initialMode === 'skill_search' ? '(TALENT SCOUT MODE)' : ''}</span>
        </div>
        <div className="text-xs text-mono-light font-rajdhani">
          CTX: {selectedMembers.length > 0 ? `${selectedMembers.length} Selected` : 'Global'}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] p-3 rounded-lg text-sm font-rajdhani leading-relaxed whitespace-pre-line
                ${msg.role === 'user' 
                  ? 'bg-white text-black rounded-br-none font-bold' 
                  : 'bg-mono-zinc border border-white/10 text-gray-200 rounded-bl-none'}
              `}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-mono-zinc border border-white/10 p-3 rounded-lg rounded-bl-none flex items-center gap-2 text-white">
               <Loader2 className="animate-spin" size={16} />
               <span className="text-xs font-orbitron">PROCESSING...</span>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Context Bar (Selected Members) */}
      {selectedMembers.length > 0 && (
         <div className="px-4 py-2 bg-black border-t border-white/10 flex gap-2 overflow-x-auto">
            {selectedMembers.map(m => (
              <div key={m.id} className="flex items-center gap-1 bg-white px-2 py-1 rounded text-xs text-black whitespace-nowrap border border-gray-300 font-bold">
                <span>{m.name}</span>
                <button onClick={() => onSelectMember(m.id)} className="hover:text-red-500"><Trash2 size={10} /></button>
              </div>
            ))}
         </div>
      )}

      {/* Input */}
      <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-black">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={initialMode === 'skill_search' ? "E.g. 'Who is good at Python?'" : "Ask for guidance..."}
            className="flex-1 bg-mono-zinc border border-white/20 rounded p-2 text-white font-rajdhani focus:outline-none focus:border-white"
          />
          <button 
            type="submit" 
            disabled={isLoading}
            className="bg-white text-black px-4 py-2 rounded font-orbitron font-bold hover:bg-gray-200 transition-colors disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </div>
      </form>
    </div>
  );
};