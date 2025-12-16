import React, { useState, useRef } from 'react';
import { Member, SkillLevel, SoftSkillLevel, Role } from '../types';
import { SKILL_DESCRIPTIONS } from '../constants';
import { X, Upload, Save, User, Cpu, Activity, HelpCircle, Edit2 } from 'lucide-react';

interface MemberDetailModalProps {
  member: Member;
  onClose: () => void;
  onUpdate: (updatedMember: Member) => void;
}

export const MemberDetailModal: React.FC<MemberDetailModalProps> = ({ member, onClose, onUpdate }) => {
  const [description, setDescription] = useState(member.description || '');
  const [isEditingDesc, setIsEditingDesc] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Additional Editable Fields State
  const [extraFields, setExtraFields] = useState({
    class: member.class || '',
    section: member.section || '',
    roomNumber: member.roomNumber || '',
    role: member.role || Role.Member
  });
  const [isEditingExtras, setIsEditingExtras] = useState(false);

  // Skills Editable State
  const [editedHardSkills, setEditedHardSkills] = useState({ ...member.hardSkills });
  const [editedSoftSkills, setEditedSoftSkills] = useState({ ...member.softSkills });
  const [isEditingSkills, setIsEditingSkills] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ ...member, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveDescription = () => {
    onUpdate({ ...member, description });
    setIsEditingDesc(false);
  };

  const handleSaveExtras = () => {
    onUpdate({ 
      ...member, 
      class: extraFields.class, 
      section: extraFields.section, 
      roomNumber: extraFields.roomNumber,
      role: extraFields.role as Role 
    });
    setIsEditingExtras(false);
  };

  const handleSaveSkills = () => {
    onUpdate({
      ...member,
      hardSkills: editedHardSkills,
      softSkills: editedSoftSkills
    });
    setIsEditingSkills(false);
  };

  // Maps display label to data key
  const getSkillKey = (label: string): string => {
    const map: Record<string, string> = {
      "Coding": "coding",
      "Robotics": "robotics",
      "Creative": "creative",
      "Data Analysis": "dataAnalysis",
      "Specialized": "specialized",
      "Leadership": "decisionMaking",
      "Collaboration": "collaboration",
      "Communication": "communication",
      "Confidence": "confidence",
      "Reliability": "reliability"
    };
    return map[label] || label.toLowerCase();
  };

  const SkillSlider = ({ 
    label, 
    value, 
    max, 
    colorClass, 
    type 
  }: { 
    label: string, 
    value: number, 
    max: number, 
    colorClass: string,
    type: 'hard' | 'soft'
  }) => {
    const skillKey = getSkillKey(label);
    const desc = SKILL_DESCRIPTIONS[skillKey] || "No description available.";

    const handleUpdate = (newValue: number) => {
        if (!isEditingSkills) return;
        if (type === 'hard') {
            setEditedHardSkills(prev => ({ ...prev, [skillKey]: newValue }));
        } else {
            setEditedSoftSkills(prev => ({ ...prev, [skillKey]: newValue }));
        }
    };

    return (
      <div className="mb-4 group/skill relative">
        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider mb-2 text-gray-400 font-montserrat">
          <div className="flex items-center gap-1 cursor-help tooltip-trigger">
            <span>{label}</span>
            <HelpCircle size={10} className="text-gray-500" />
            
            {/* Tooltip */}
            <div className="tooltip-content invisible opacity-0 absolute bottom-full left-0 mb-2 w-48 p-2 bg-black text-white text-[10px] font-rajdhani rounded shadow-xl z-10 transition-all duration-200 pointer-events-none normal-case tracking-normal border border-white/20">
              {desc}
            </div>
          </div>
          <span className={`${isEditingSkills ? 'text-blue-500' : 'text-black'}`}>{value} / {max}</span>
        </div>
        
        {/* Interactive Bar */}
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden relative">
          <div 
            className={`h-full rounded-full ${colorClass} transition-all duration-300 ${isEditingSkills ? 'opacity-80' : ''}`}
            style={{ width: `${(value / max) * 100}%` }}
          />
          {isEditingSkills && (
            <input 
                type="range" 
                min="0" 
                max={max} 
                step="1" 
                value={value}
                onChange={(e) => handleUpdate(parseInt(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white text-black w-full max-w-5xl h-[90vh] rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl relative">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-black/10 hover:bg-black/20 p-2 rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        {/* Left Side: Image */}
        <div className="w-full md:w-5/12 h-64 md:h-full relative bg-gray-100 group">
          <img 
            src={member.imageUrl} 
            alt={member.name} 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="bg-white text-black px-6 py-3 rounded-full font-montserrat font-bold flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <Upload size={18} /> Update Photo
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={handleImageUpload}
            />
          </div>
        </div>

        {/* Right Side: Details */}
        <div className="flex-1 p-8 md:p-12 overflow-y-auto bg-white">
          <div className="mb-8">
            <span className="inline-block px-3 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded mb-3">
              {member.role}
            </span>
            <h2 className="text-4xl md:text-5xl font-montserrat font-black leading-tight mb-2 tracking-tight text-black">
              {member.name}
            </h2>
            
            {/* Description Section */}
            <div className="mt-6 relative group/desc">
              {isEditingDesc ? (
                <div className="space-y-2">
                  <textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl text-sm font-rajdhani leading-relaxed focus:outline-none focus:ring-2 focus:ring-black min-h-[100px] text-black"
                  />
                  <button 
                    onClick={handleSaveDescription}
                    className="bg-black text-white px-4 py-2 rounded text-xs font-bold uppercase tracking-widest hover:bg-gray-800"
                  >
                    Save Description
                  </button>
                </div>
              ) : (
                <p 
                  onClick={() => setIsEditingDesc(true)}
                  className="text-gray-600 font-rajdhani text-lg leading-relaxed cursor-pointer hover:text-black border-l-4 border-transparent hover:border-black pl-0 hover:pl-4 transition-all duration-300"
                >
                  {description || "No description provided. Click to add one."}
                </p>
              )}
            </div>
          </div>

          {/* Skills Header & Edit Toggle */}
          <div className="flex justify-between items-end mt-12 mb-6 border-b border-gray-200 pb-2">
             <h3 className="text-xl font-montserrat font-black uppercase tracking-tight text-black">Skill Matrix</h3>
             <button 
               onClick={() => isEditingSkills ? handleSaveSkills() : setIsEditingSkills(true)}
               className="text-xs bg-black text-white px-3 py-1 rounded font-bold uppercase hover:bg-gray-800 transition-colors flex items-center gap-1"
             >
               {isEditingSkills ? <Save size={12} /> : <Edit2 size={12} />}
               {isEditingSkills ? 'Save Skills' : 'Edit Skills'}
             </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Hard Skills */}
            <div>
              <div className="flex items-center gap-2 mb-6 pb-2">
                <Cpu size={20} className="text-black" />
                <h3 className="text-sm font-montserrat font-bold uppercase tracking-widest text-black">Hard Skills</h3>
              </div>
              <SkillSlider type="hard" label="Coding" value={editedHardSkills.coding} max={4} colorClass="bg-black" />
              <SkillSlider type="hard" label="Robotics" value={editedHardSkills.robotics} max={4} colorClass="bg-black" />
              <SkillSlider type="hard" label="Creative" value={editedHardSkills.creative} max={4} colorClass="bg-black" />
              <SkillSlider type="hard" label="Data Analysis" value={editedHardSkills.dataAnalysis} max={4} colorClass="bg-black" />
              <SkillSlider type="hard" label="Specialized" value={editedHardSkills.specialized} max={4} colorClass="bg-black" />
            </div>

            {/* Soft Skills */}
            <div>
              <div className="flex items-center gap-2 mb-6 pb-2">
                <Activity size={20} className="text-gray-600" />
                <h3 className="text-sm font-montserrat font-bold uppercase tracking-widest text-black">Soft Skills</h3>
              </div>
              <SkillSlider type="soft" label="Leadership" value={editedSoftSkills.decisionMaking} max={4} colorClass="bg-gray-600" />
              <SkillSlider type="soft" label="Collaboration" value={editedSoftSkills.collaboration} max={4} colorClass="bg-gray-600" />
              <SkillSlider type="soft" label="Communication" value={editedSoftSkills.communication} max={4} colorClass="bg-gray-600" />
              <SkillSlider type="soft" label="Confidence" value={editedSoftSkills.confidence} max={4} colorClass="bg-gray-600" />
              <SkillSlider type="soft" label="Reliability" value={editedSoftSkills.reliability} max={4} colorClass="bg-gray-600" />
            </div>
          </div>

          {/* New Editable Info Section */}
          <div className="mt-12 p-6 bg-gray-50 rounded-2xl border border-gray-100">
             <div className="flex justify-between items-center mb-4">
                <h4 className="font-montserrat font-bold text-sm uppercase text-black">Administrative Details</h4>
                <button 
                  onClick={() => isEditingExtras ? handleSaveExtras() : setIsEditingExtras(true)}
                  className="text-xs bg-black text-white px-3 py-1 rounded font-bold uppercase hover:bg-gray-800 transition-colors flex items-center gap-1"
                >
                  {isEditingExtras ? <Save size={12} /> : <Edit2 size={12} />}
                  {isEditingExtras ? 'Save' : 'Edit'}
                </button>
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {/* Class */}
               <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 mb-1 block">Class</label>
                  {isEditingExtras ? (
                    <input 
                      type="text" 
                      value={extraFields.class} 
                      onChange={e => setExtraFields({...extraFields, class: e.target.value})}
                      className="w-full bg-white border border-gray-300 rounded p-1 text-sm font-rajdhani text-black"
                    />
                  ) : (
                    <div className="text-sm font-rajdhani text-black font-medium min-h-[20px]">{extraFields.class || "-"}</div>
                  )}
               </div>

               {/* Section */}
               <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 mb-1 block">Section</label>
                  {isEditingExtras ? (
                    <input 
                      type="text" 
                      value={extraFields.section} 
                      onChange={e => setExtraFields({...extraFields, section: e.target.value})}
                      className="w-full bg-white border border-gray-300 rounded p-1 text-sm font-rajdhani text-black"
                    />
                  ) : (
                    <div className="text-sm font-rajdhani text-black font-medium min-h-[20px]">{extraFields.section || "-"}</div>
                  )}
               </div>

               {/* Room Number */}
               <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 mb-1 block">Room Number</label>
                  {isEditingExtras ? (
                    <input 
                      type="text" 
                      value={extraFields.roomNumber} 
                      onChange={e => setExtraFields({...extraFields, roomNumber: e.target.value})}
                      className="w-full bg-white border border-gray-300 rounded p-1 text-sm font-rajdhani text-black"
                    />
                  ) : (
                    <div className="text-sm font-rajdhani text-black font-medium min-h-[20px]">{extraFields.roomNumber || "-"}</div>
                  )}
               </div>

               {/* Role (Editable) */}
               <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 mb-1 block">Role</label>
                  {isEditingExtras ? (
                    <input 
                      type="text" 
                      value={extraFields.role} 
                      onChange={e => setExtraFields({...extraFields, role: e.target.value as Role})}
                      className="w-full bg-white border border-gray-300 rounded p-1 text-sm font-rajdhani text-black"
                    />
                  ) : (
                    <div className="text-sm font-rajdhani text-black font-medium min-h-[20px]">{extraFields.role}</div>
                  )}
               </div>
             </div>
             
             <div className="mt-4 pt-4 border-t border-gray-200">
               <p className="font-mono text-xs text-gray-400">ID: {member.id} // SCITECH_NEXUS_REGISTRY</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};