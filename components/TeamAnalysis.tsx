import React, { useState } from 'react';
import { Member, TeamPreset } from '../types';
import { StatChart } from './StatChart';
import { analyzeTeamComposition, optimizeTeamSuggestions } from '../services/geminiService';
import { Sparkles, Save, BookOpen, Activity } from 'lucide-react';

interface TeamAnalysisProps {
  selectedMembers: Member[];
  allMembers: Member[];
  onSaveTeam: (name: string) => void;
  savedTeams: TeamPreset[];
  onLoadTeam: (preset: TeamPreset) => void;
}

// Basic Markdown Renderer with Larger Fonts
const MarkdownText: React.FC<{ content: string }> = ({ content }) => {
  if (!content) return null;

  return (
    <div className="space-y-4">
      {content.split('\n').map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <br key={i} />;

        // Header - Increased size
        if (trimmed.startsWith('###')) {
           return <h3 key={i} className="text-2xl font-black text-white mt-6 mb-3 uppercase tracking-wide border-b border-gray-700 pb-1">{trimmed.replace(/###/g, '')}</h3>;
        }

        // List item - Increased size
        if (trimmed.startsWith('-')) {
          const text = trimmed.substring(1).trim();
          // Bold processing
          const parts = text.split(/(\*\*.*?\*\*)/g);
          return (
            <div key={i} className="flex items-start gap-3 ml-2">
              <span className="text-white mt-1.5 text-xl">•</span>
              <p className="text-gray-300 text-lg leading-relaxed">
                {parts.map((part, j) => {
                  if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={j} className="text-white font-bold">{part.slice(2, -2)}</strong>;
                  }
                  return part;
                })}
              </p>
            </div>
          );
        }

        // Standard paragraph with bolding - Increased size
        const parts = trimmed.split(/(\*\*.*?\*\*)/g);
        return (
          <p key={i} className="text-gray-300 text-lg leading-relaxed">
            {parts.map((part, j) => {
               if (part.startsWith('**') && part.endsWith('**')) {
                 return <strong key={j} className="text-white font-bold">{part.slice(2, -2)}</strong>;
               }
               return part;
            })}
          </p>
        );
      })}
    </div>
  );
};

export const TeamAnalysis: React.FC<TeamAnalysisProps> = ({ 
  selectedMembers, 
  allMembers,
  onSaveTeam,
  savedTeams,
  onLoadTeam
}) => {
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [optimizationResult, setOptimizationResult] = useState<string | null>(null);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);
  const [isLoadingOpt, setIsLoadingOpt] = useState(false);
  const [teamName, setTeamName] = useState('');

  const handleAnalyze = async () => {
    setIsLoadingAnalysis(true);
    const res = await analyzeTeamComposition(selectedMembers);
    setAnalysisResult(res);
    setIsLoadingAnalysis(false);
  };

  const handleOptimize = async () => {
    setIsLoadingOpt(true);
    const res = await optimizeTeamSuggestions(selectedMembers, allMembers, "Balance skill gaps");
    setOptimizationResult(res);
    setIsLoadingOpt(false);
  };

  if (selectedMembers.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center text-gray-500">
        <Activity size={48} className="mb-4 opacity-50" />
        <h3 className="text-2xl font-orbitron text-gray-300">NO OPERATIVES SELECTED</h3>
        <p className="max-w-md mt-2 text-base">Select members from the roster to view analytics, generate reports, and optimize team structure.</p>
        
        {savedTeams.length > 0 && (
          <div className="mt-12 w-full max-w-sm">
             <div className="text-sm uppercase font-bold tracking-widest mb-4 text-white">Load Preset</div>
             <div className="grid gap-3">
               {savedTeams.map(team => (
                 <button 
                   key={team.id}
                   onClick={() => onLoadTeam(team)}
                   className="flex items-center justify-between p-4 bg-gray-900 rounded border border-gray-800 hover:border-white group transition-colors"
                 >
                    <span className="text-base font-rajdhani text-gray-300 group-hover:text-white">{team.name}</span>
                    <span className="text-xs bg-black px-2 py-1 rounded text-gray-500 group-hover:text-white border border-gray-800">
                      {team.memberIds.length} members
                    </span>
                 </button>
               ))}
             </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-8 space-y-8 bg-black">
      
      {/* Header Actions */}
      <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 border-b border-gray-800 pb-6">
        <div>
          <h2 className="text-4xl font-orbitron text-white">TEAM ANALYTICS</h2>
          <p className="text-gray-400 text-sm font-rajdhani tracking-widest mt-1">
            {selectedMembers.length} MEMBERS ACTIVE
          </p>
        </div>
        <div className="flex items-center gap-2 w-full xl:w-auto">
          <input 
            type="text" 
            placeholder="Team Name..." 
            value={teamName}
            onChange={e => setTeamName(e.target.value)}
            className="bg-gray-900 border border-gray-800 px-4 py-2 rounded text-base text-white focus:border-white outline-none flex-1 xl:w-48 transition-colors"
          />
          <button 
            onClick={() => { if(teamName) { onSaveTeam(teamName); setTeamName(''); }}}
            disabled={!teamName}
            className="flex items-center gap-2 bg-white hover:bg-gray-200 text-black px-6 py-2 rounded font-orbitron text-sm transition-colors disabled:opacity-50 font-bold"
          >
            <Save size={18} /> SAVE
          </button>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="bg-gray-900/30 p-8 rounded-2xl border border-gray-800">
          <h3 className="text-sm font-bold text-gray-400 uppercase mb-6 tracking-widest">Technical Matrix</h3>
          <StatChart members={selectedMembers} type="hard" />
        </div>
        <div className="bg-gray-900/30 p-8 rounded-2xl border border-gray-800">
           <h3 className="text-sm font-bold text-gray-400 uppercase mb-6 tracking-widest">Social Matrix</h3>
           <StatChart members={selectedMembers} type="soft" />
        </div>
      </div>

      {/* AI Analysis Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Deep Analysis */}
        <div className="bg-gray-900/20 rounded-2xl p-8 border border-gray-800 flex flex-col h-[600px]">
          <div className="flex items-center justify-between mb-6 border-b border-gray-800 pb-4">
             <h3 className="text-2xl font-orbitron text-white flex items-center gap-2">
               <BookOpen className="text-white" size={24} /> DEEP DIVE
             </h3>
             <button 
               onClick={handleAnalyze} 
               disabled={isLoadingAnalysis}
               className="text-xs bg-white text-black hover:bg-gray-200 border border-white px-6 py-2 rounded transition-colors font-bold"
             >
               {isLoadingAnalysis ? 'ANALYZING...' : 'GENERATE REPORT'}
             </button>
          </div>
          <div className="flex-1 rounded-lg p-2 overflow-y-auto pr-4 scrollbar-thin">
            {analysisResult ? (
               <MarkdownText content={analysisResult} />
            ) : (
               <div className="text-gray-500 text-lg font-rajdhani italic p-4 text-center mt-20">
                 Run analysis to view pros, cons, and synergy scores.
               </div>
            )}
          </div>
        </div>

        {/* Optimization */}
        <div className="bg-gray-900/20 rounded-2xl p-8 border border-gray-800 flex flex-col h-[600px]">
           <div className="flex items-center justify-between mb-6 border-b border-gray-800 pb-4">
             <h3 className="text-2xl font-orbitron text-white flex items-center gap-2">
               <Sparkles className="text-white" size={24} /> OPTIMIZER
             </h3>
             <button 
               onClick={handleOptimize} 
               disabled={isLoadingOpt}
               className="text-xs bg-white text-black hover:bg-gray-200 border border-white px-6 py-2 rounded transition-colors font-bold"
             >
               {isLoadingOpt ? 'CALCULATING...' : 'RECOMMEND'}
             </button>
          </div>
          <div className="flex-1 rounded-lg p-2 overflow-y-auto pr-4 scrollbar-thin">
            {optimizationResult ? (
               <MarkdownText content={optimizationResult} />
            ) : (
              <div className="text-gray-500 text-lg font-rajdhani italic p-4 text-center mt-20">
                Get suggestions for new members or replacements to improve team balance.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};