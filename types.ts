export enum Role {
  Member = "Member",
  Treasurer = "Treasurer",
  JointSecretary = "Joint Secretary",
  Secretary = "Secretary",
  VicePresident = "Vice President",
  President = "President"
}

// 1: Aware, 2: Novice, 3: Expert, 4: Mentor
export enum SkillLevel {
  None = 0,
  Aware = 1,
  Novice = 2,
  Expert = 3,
  Mentor = 4
}

// 1: Poor, 2: Acceptable, 3: Great, 4: Exceptional
export enum SoftSkillLevel {
  None = 0,
  Poor = 1,
  Acceptable = 2,
  Great = 3,
  Exceptional = 4
}

export interface HardSkills {
  coding: SkillLevel;
  robotics: SkillLevel;
  creative: SkillLevel;
  dataAnalysis: SkillLevel;
  specialized: SkillLevel;
}

export interface SoftSkills {
  decisionMaking: SoftSkillLevel;
  collaboration: SoftSkillLevel;
  communication: SoftSkillLevel;
  confidence: SoftSkillLevel;
  reliability: SoftSkillLevel;
  learningPassion: SoftSkillLevel;
}

export interface Member {
  id: string;
  name: string;
  role: Role;
  hardSkills: HardSkills;
  softSkills: SoftSkills;
  imageUrl: string;
  description?: string;
  // New fields
  class?: string;
  section?: string;
  roomNumber?: string;
}

export interface TeamPreset {
  id: string;
  name: string;
  memberIds: string[];
  createdAt: number;
}

export type ViewMode = 'grid' | 'compare' | 'chat';

export type SortOption = 'name' | 'role' | 'skillAvg';