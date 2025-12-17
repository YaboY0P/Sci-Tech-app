import React, { useState, useEffect } from 'react';
import { MEMBERS } from './constants';
import { Member, ViewMode, Role, SortOption, TeamPreset } from './types';
import { MemberCard } from './components/MemberCard';
import { MemberDetailModal } from './components/MemberDetailModal';
import { ChatInterface } from './components/ChatInterface';
import { TeamAnalysis } from './components/TeamAnalysis';
import { OnboardingModal } from './components/OnboardingModal';
import { MemberFilters } from './components/MemberFilters';
import { LayoutGrid, BarChart2, MessageSquare, Atom } from 'lucide-react';

const App: React.FC = () => {
  // State
  // Initialize from local storage if available, otherwise use default MEMBERS
  const [members, setMembers] = useState<Member[]>(() => {
    try {
      const savedData = localStorage.getItem('scitech_nexus_members');
      if (savedData) {
        return JSON.parse(savedData);
      }
    } catch (error) {
      console.error("Failed to load local storage data:", error);
    }
    return MEMBERS;
  });

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [chatMode, setChatMode] = useState<'general' | 'skill_search'>('general');
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [selectedMemberDetail, setSelectedMemberDetail] = useState<Member | null>(null);
  
  // Filtering & Sorting
  const [sortOption, setSortOption] = useState<SortOption>('name');
  
  // Presets
  const [savedTeams, setSavedTeams] = useState<TeamPreset[]>([]);

  // Persistence Effect
  useEffect(() => {
    localStorage.setItem('scitech_nexus_members', JSON.stringify(members));
  }, [members]);

  // Filter Logic
  const getFilteredMembers = () => {
    let result = [...members];
    
    // Sorting
    result.sort((a, b) => {
      if (sortOption === 'name') return a.name.localeCompare(b.name);
      if (sortOption === 'role') return a.role.localeCompare(b.role);
      if (sortOption === 'skillAvg') {
        const avgA = Object.values(a.hardSkills).reduce((acc: number, v: number) => acc + v, 0);
        const avgB = Object.values(b.hardSkills).reduce((acc: number, v: number) => acc + v, 0);
        return avgB - avgA;
      }
      return 0;
    });

    return result;
  };

  const filteredMembers = getFilteredMembers();
  const selectedMembers = members.filter(m => selectedIds.has(m.id));

  // Handlers
  const toggleSelection = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  const handleOnboardingComplete = (filters?: any, suggestedIds?: string[]) => {
    setShowOnboarding(false);
    if (suggestedIds && suggestedIds.length > 0) {
       setSelectedIds(new Set(suggestedIds));
       setViewMode('compare'); 
    }
  };

  const saveTeamPreset = (name: string) => {
    const newTeam: TeamPreset = {
      id: Date.now().toString(),
      name,
      memberIds: Array.from(selectedIds),
      createdAt: Date.now()
    };
    setSavedTeams(prev => [...prev, newTeam]);
  };

  const loadTeamPreset = (team: TeamPreset) => {
    setSelectedIds(new Set(team.memberIds));
  };

  const handleMemberUpdate = (updatedMember: Member) => {
    setMembers(prev => prev.map(m => m.id === updatedMember.id ? updatedMember : m));
    setSelectedMemberDetail(updatedMember); // Update modal view to reflect changes immediately
  };

  const handleAiSkillSearch = () => {
    setChatMode('skill_search');
    setViewMode('chat');
  };

  return (
    <div className="min-h-screen bg-black text-white font-montserrat selection:bg-white selection:text-black flex flex-col">
      
      {/* Member Detail Modal */}
      {selectedMemberDetail && (
        <MemberDetailModal 
          member={selectedMemberDetail}
          onClose={() => setSelectedMemberDetail(null)}
          onUpdate={handleMemberUpdate}
        />
      )}

      {/* Onboarding Modal */}
      {showOnboarding && (
        <OnboardingModal 
          allMembers={members}
          onComplete={handleOnboardingComplete}
          onClose={() => setShowOnboarding(false)}
        />
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-black border-b border-white/20">
        <div className="max-w-[1920px] mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {/* Logo Placeholder - Trinity Sci-Tech Guild */}
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center border-4 border-gray-200 relative overflow-hidden group">
                 <Atom size={32} className="text-black animate-spin-slow group-hover:scale-110 transition-transform" />
                 <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-black/10 mix-blend-overlay" />
              </div>
              <div className="flex flex-col justify-center">
                 <h1 className="text-3xl font-black tracking-tighter leading-none text-white uppercase">
                   Trinity
                 </h1>
                 <h2 className="text-sm font-bold tracking-[0.3em] text-gray-400 uppercase">
                   Sci-Tech Guild
                 </h2>
              </div>
            </div>
          </div>

          {/* Navigation Pills */}
          <nav className="hidden md:flex items-center gap-2 bg-white/5 p-1 rounded-full border border-white/10">
             {[
               { id: 'grid', label: 'Roster', icon: LayoutGrid },
               { id: 'compare', label: 'Analysis', icon: BarChart2 },
               { id: 'chat', label: 'Nexus AI', icon: MessageSquare }
             ].map(item => (
               <button
                 key={item.id}
                 onClick={() => {
                   setViewMode(item.id as ViewMode);
                   if (item.id === 'chat') setChatMode('general'); // Reset chat mode if manually clicked
                 }}
                 className={`
                   flex items-center gap-2 px-6 py-3 rounded-full transition-all font-bold text-xs uppercase tracking-widest
                   ${viewMode === item.id ? 'bg-white text-black shadow-lg scale-105' : 'text-gray-400 hover:text-white hover:bg-white/5'}
                 `}
               >
                 <item.icon size={16} /> {item.label}
               </button>
             ))}
          </nav>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Left Panel: Roster (Scrollable Strip Layout) */}
        <div className={`
          flex-1 flex flex-col bg-black relative z-10
          ${viewMode !== 'grid' ? 'hidden 2xl:flex 2xl:w-[600px] 2xl:flex-none border-r border-white/10' : 'w-full'}
        `}>
           <MemberFilters 
             sortOption={sortOption}
             onSortChange={setSortOption}
             // Pass empty props to satisfy interface if needed, or update interface
             selectedRoles={[]}
             onRoleToggle={() => {}}
             onAiSkillSearch={handleAiSkillSearch}
           />
           
           <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-thin">
              {/* Portrait Strip Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-2 gap-4 pb-24">
                {filteredMembers.map(member => (
                  <MemberCard 
                    key={member.id} 
                    member={member} 
                    isSelected={selectedIds.has(member.id)}
                    onSelect={() => toggleSelection(member.id)}
                    onViewDetails={() => setSelectedMemberDetail(member)}
                  />
                ))}
              </div>
           </div>
        </div>

        {/* Right Panel: Content (Chart, Chat) */}
        <div className={`
           flex-1 flex flex-col bg-mono-zinc
           ${viewMode === 'grid' ? 'hidden 2xl:flex' : 'w-full'}
        `}>
           {viewMode === 'chat' && (
             <ChatInterface 
               selectedMembers={selectedMembers} 
               allMembers={members} 
               onSelectMember={toggleSelection}
               initialMode={chatMode}
             />
           )}
           
           {(viewMode === 'compare' || (viewMode === 'grid' && window.innerWidth >= 1536)) && (
             <TeamAnalysis 
               selectedMembers={selectedMembers} 
               allMembers={members}
               onSaveTeam={saveTeamPreset}
               savedTeams={savedTeams}
               onLoadTeam={loadTeamPreset}
             />
           )}
        </div>

      </div>
    </div>
  );
};

export default App;