import React from 'react';
import { Member } from '../types';
import { Info } from 'lucide-react';

interface MemberCardProps {
  member: Member;
  isSelected: boolean;
  onSelect: () => void;
  onViewDetails: () => void;
}

export const MemberCard: React.FC<MemberCardProps> = ({ member, isSelected, onSelect, onViewDetails }) => {
  
  // Calculate top skill for hover summary
  const getTopSkill = () => {
    const skills = { ...member.hardSkills, ...member.softSkills };
    // @ts-ignore
    const top = Object.entries(skills).reduce((a, b) => a[1] > b[1] ? a : b);
    return top[0].replace(/([A-Z])/g, ' $1').trim(); // CamelCase to spaced
  };

  return (
    <div 
      className={`
        relative group h-[400px] w-full rounded-2xl overflow-hidden cursor-pointer transition-all duration-500
        ${isSelected 
          ? 'border-[3px] border-white brightness-125 shadow-[0_0_40px_rgba(255,255,255,0.4)] scale-[1.03]' 
          : 'border border-transparent hover:border-white/50 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-[1.03]'}
      `}
      onClick={() => onSelect()}
    >
      {/* Background Image */}
      <img 
        src={member.imageUrl} 
        alt={member.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      {/* Default Overlay (Name at bottom) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-90 transition-opacity" />
      
      {/* Hover Info (Slide Up Effect) */}
      <div className="absolute inset-x-0 bottom-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-white font-montserrat font-black text-2xl uppercase leading-none tracking-tight">
            {member.name}
          </h3>
          <button 
            onClick={(e) => { e.stopPropagation(); onViewDetails(); }}
            className="text-white/50 hover:text-white transition-colors"
          >
             <Info size={20} />
          </button>
        </div>
        
        {/* Role removed as per request */}
        {/* <p className="text-mono-light font-bold text-xs uppercase tracking-[0.2em] mb-4">
          {member.role}
        </p> */}

        {/* Detail Reveal on Hover */}
        <div className="h-0 group-hover:h-auto overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-500">
           <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20">
             <div className="text-[10px] text-mono-light uppercase font-bold tracking-widest mb-1">Top Attribute</div>
             <div className="text-white font-montserrat font-bold text-sm capitalize">{getTopSkill()}</div>
             <div className="mt-2 text-[10px] text-mono-light line-clamp-2 leading-tight">
               {member.description ? member.description : "No bio available."}
             </div>
           </div>
           
           <button 
             onClick={(e) => { e.stopPropagation(); onViewDetails(); }}
             className="w-full mt-3 bg-white text-black py-2 rounded text-xs font-bold uppercase tracking-widest hover:bg-mono-light transition-colors"
           >
             View Full Profile
           </button>
        </div>
      </div>

    </div>
  );
};