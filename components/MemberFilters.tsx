import React from 'react';
import { Role, SortOption } from '../types';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

interface MemberFiltersProps {
  sortOption: SortOption;
  onSortChange: (opt: SortOption) => void;
  selectedRoles: Role[];
  onRoleToggle: (role: Role) => void;
  onAiSkillSearch: () => void;
}

export const MemberFilters: React.FC<MemberFiltersProps> = ({ 
  sortOption, 
  onSortChange, 
  onAiSkillSearch
}) => {
  return (
    <div className="bg-black/50 backdrop-blur border-b border-white/10 p-6 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Sort Controls */}
        <div className="flex items-center gap-4">
          <span className="text-mono-light text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <SlidersHorizontal size={14} /> Sort By
          </span>
          <div className="flex bg-mono-zinc rounded-lg p-1 border border-white/10">
               <button
                 onClick={() => onSortChange('name')}
                 className={`px-4 py-1.5 rounded text-xs font-orbitron uppercase transition-all ${sortOption === 'name' ? 'bg-white text-black' : 'text-mono-light hover:text-white'}`}
               >
                 Name
               </button>
               
               <button
                 onClick={onAiSkillSearch}
                 className={`px-4 py-1.5 rounded text-xs font-orbitron uppercase transition-all flex items-center gap-2 ${sortOption === 'skillAvg' ? 'bg-white text-black' : 'text-mono-light hover:text-white'}`}
               >
                 <Sparkles size={10} /> Skill Match (AI)
               </button>
          </div>
        </div>

      </div>
    </div>
  );
};