import { Member, Role, SkillLevel, SoftSkillLevel } from './types';

// Helper to generate placeholder image based on name (consistent seed)
const getAvatar = (seed: string) => `https://picsum.photos/seed/${seed}/400/600`;

const DEFAULT_DESC = "A dedicated member of the Science and Technology Guild, focused on innovation and collaborative problem solving.";

export const SKILL_DESCRIPTIONS: Record<string, string> = {
  // Hard Skills
  coding: "Proficiency in programming languages (Python, C++, JS), algorithm design, and software architecture.",
  robotics: "Capability in designing, assembling, and maintaining mechanical systems and autonomous units.",
  creative: "Skill in UI/UX design, visual arts, 3D modeling, and aesthetic problem solving.",
  dataAnalysis: "Ability to interpret complex datasets, use statistical tools, and derive actionable insights.",
  specialized: "Niche technical knowledge specific to unique scientific fields (e.g., Astrophysics, Bio-engineering).",
  
  // Soft Skills
  decisionMaking: "Leadership quality involving critical thinking and taking responsibility for team direction.",
  collaboration: "Effectiveness in working within a team dynamic and fostering a cooperative environment.",
  communication: "Clarity in conveying technical concepts to both technical and non-technical audiences.",
  confidence: "Self-assurance in presenting ideas and tackling difficult engineering challenges.",
  reliability: "Consistency in meeting deadlines and maintaining high standards of work.",
  learningPassion: "Drive to acquire new knowledge and adapt to evolving technologies."
};

export const MEMBERS: Member[] = [
  {
    id: "m1",
    name: "Aadarsh Rijal",
    role: Role.Member,
    hardSkills: { coding: 0, robotics: 0, creative: 0, dataAnalysis: 0, specialized: 0 },
    softSkills: { decisionMaking: 0, collaboration: 0, communication: 0, confidence: 0, reliability: 0, learningPassion: 0 },
    imageUrl: getAvatar("Aadarsh"),
    description: "New recruit showing promise in foundational sciences. Eager to learn and participate in upcoming workshops."
  },
  {
    id: "m2",
    name: "Aayush Bhattarai",
    role: Role.Treasurer,
    hardSkills: { coding: SkillLevel.Novice, robotics: SkillLevel.Aware, creative: SkillLevel.Novice, dataAnalysis: SkillLevel.Novice, specialized: 0 },
    softSkills: { decisionMaking: 3, collaboration: 3, communication: 3, confidence: 4, reliability: 3, learningPassion: 3 },
    imageUrl: getAvatar("Aayush"),
    description: "Manages the guild's finances with precision. Skilled in budgeting for large-scale tech events."
  },
  {
    id: "m3",
    name: "Aayusha Rai",
    role: Role.Member,
    hardSkills: { coding: SkillLevel.Novice, robotics: SkillLevel.Aware, creative: SkillLevel.Expert, dataAnalysis: SkillLevel.Novice, specialized: 0 },
    softSkills: { decisionMaking: 2, collaboration: 1, communication: 3, confidence: 3, reliability: 1, learningPassion: 2 },
    imageUrl: getAvatar("Aayusha"),
    description: "Creative powerhouse of the team. Often leads the design aspects of our project presentations."
  },
  {
    id: "m4",
    name: "Anushriya Pudasaini",
    role: Role.Member,
    hardSkills: { coding: SkillLevel.Aware, robotics: SkillLevel.Aware, creative: SkillLevel.Aware, dataAnalysis: SkillLevel.Aware, specialized: 0 },
    softSkills: { decisionMaking: 2, collaboration: 2, communication: 2, confidence: 1, reliability: 2, learningPassion: 2 },
    imageUrl: getAvatar("Anushriya"),
    description: DEFAULT_DESC
  },
  {
    id: "m5",
    name: "Bibhushit Neupane",
    role: Role.JointSecretary,
    hardSkills: { coding: SkillLevel.Novice, robotics: SkillLevel.Novice, creative: SkillLevel.Mentor, dataAnalysis: SkillLevel.Novice, specialized: 0 },
    softSkills: { decisionMaking: 3, collaboration: 4, communication: 4, confidence: 3, reliability: 4, learningPassion: 4 },
    imageUrl: getAvatar("Bibhushit"),
    description: "Excellent at coordinating between different sub-committees. A vital link in our communication chain."
  },
  {
    id: "m6",
    name: "Ishant Mishra",
    role: Role.Member,
    hardSkills: { coding: SkillLevel.Mentor, robotics: SkillLevel.Mentor, creative: SkillLevel.Novice, dataAnalysis: SkillLevel.Mentor, specialized: 0 },
    softSkills: { decisionMaking: 1, collaboration: 1, communication: 1, confidence: 1, reliability: 1, learningPassion: 1 }, 
    imageUrl: getAvatar("Ishant"),
    description: "Technical wizard. While quiet, Ishant's code speaks for itself. Go-to person for complex debugging."
  },
  {
    id: "m7",
    name: "Jasmin Kafle",
    role: Role.Member,
    hardSkills: { coding: SkillLevel.Aware, robotics: SkillLevel.Aware, creative: SkillLevel.Aware, dataAnalysis: SkillLevel.Aware, specialized: 0 },
    softSkills: { decisionMaking: 2, collaboration: 3, communication: 2, confidence: 2, reliability: 2, learningPassion: 2 },
    imageUrl: getAvatar("Jasmin"),
    description: DEFAULT_DESC
  },
  {
    id: "m8",
    name: "Karma Sherpa",
    role: Role.Member,
    hardSkills: { coding: SkillLevel.Aware, robotics: SkillLevel.Aware, creative: SkillLevel.Novice, dataAnalysis: SkillLevel.Expert, specialized: 0 },
    softSkills: { decisionMaking: 2, collaboration: 3, communication: 2, confidence: 2, reliability: 4, learningPassion: 3 },
    imageUrl: getAvatar("Karma"),
    description: "Data analysis expert. Can turn messy datasets into actionable insights for our research projects."
  },
  {
    id: "m9",
    name: "Mohit Lama",
    role: Role.VicePresident,
    hardSkills: { coding: SkillLevel.Novice, robotics: SkillLevel.Novice, creative: SkillLevel.Mentor, dataAnalysis: SkillLevel.Expert, specialized: 0 },
    softSkills: { decisionMaking: 4, collaboration: 4, communication: 3, confidence: 3, reliability: 4, learningPassion: 4 },
    imageUrl: getAvatar("Mohit"),
    description: "Vice President of the guild. Oversees strategic planning and ensures all projects align with our mission."
  },
  {
    id: "m10",
    name: "Nirdesh Bhandari",
    role: Role.Member,
    hardSkills: { coding: SkillLevel.Expert, robotics: SkillLevel.Mentor, creative: SkillLevel.Novice, dataAnalysis: SkillLevel.Aware, specialized: 0 },
    softSkills: { decisionMaking: 2, collaboration: 3, communication: 2, confidence: 1, reliability: 3, learningPassion: 2 },
    imageUrl: getAvatar("Nirdesh"),
    description: "Hardware specialist. If it moves or lights up, Nirdesh probably built it."
  },
  {
    id: "m11",
    name: "Prajil Basnet",
    role: Role.Secretary,
    hardSkills: { coding: SkillLevel.Mentor, robotics: SkillLevel.Mentor, creative: SkillLevel.Expert, dataAnalysis: SkillLevel.Novice, specialized: 0 },
    softSkills: { decisionMaking: 3, collaboration: 2, communication: 3, confidence: 4, reliability: 4, learningPassion: 3 },
    imageUrl: getAvatar("Prajil"),
    description: "Keeps the guild organized. Documenting meetings, schedules, and ensuring smooth operations."
  },
  {
    id: "m12",
    name: "Prajwol Chamlagain",
    role: Role.Member,
    hardSkills: { coding: SkillLevel.Novice, robotics: SkillLevel.Mentor, creative: SkillLevel.Novice, dataAnalysis: SkillLevel.Aware, specialized: 0 },
    softSkills: { decisionMaking: 2, collaboration: 2, communication: 3, confidence: 1, reliability: 2, learningPassion: 3 },
    imageUrl: getAvatar("Prajwol"),
    description: "Robotics enthusiast. Currently working on an autonomous rover project."
  },
  {
    id: "m13",
    name: "Pritam Rai",
    role: Role.Member,
    hardSkills: { coding: SkillLevel.Novice, robotics: SkillLevel.Novice, creative: SkillLevel.Aware, dataAnalysis: SkillLevel.Novice, specialized: 0 },
    softSkills: { decisionMaking: 1, collaboration: 1, communication: 1, confidence: 1, reliability: 1, learningPassion: 1 },
    imageUrl: getAvatar("Pritam"),
    description: DEFAULT_DESC
  },
  {
    id: "m14",
    name: "Tamira Karki",
    role: Role.Member,
    hardSkills: { coding: SkillLevel.Aware, robotics: SkillLevel.Expert, creative: SkillLevel.Novice, dataAnalysis: SkillLevel.Novice, specialized: 0 },
    softSkills: { decisionMaking: 2, collaboration: 3, communication: 3, confidence: 2, reliability: 3, learningPassion: 3 },
    imageUrl: getAvatar("Tamira"),
    description: "Expert in embedded systems. Tamira brings a wealth of knowledge in microcontrollers."
  },
  {
    id: "m15",
    name: "Trishna Adhikari",
    role: Role.President,
    hardSkills: { coding: SkillLevel.Aware, robotics: SkillLevel.Aware, creative: SkillLevel.Mentor, dataAnalysis: SkillLevel.Novice, specialized: 0 },
    softSkills: { decisionMaking: 4, collaboration: 3, communication: 4, confidence: 4, reliability: 4, learningPassion: 3 },
    imageUrl: getAvatar("Trishna"),
    description: "The visionary leader of SciTech Nexus. Driving the guild towards new technological frontiers."
  },
];

export const MAX_HARD_SKILL = 4;
export const MAX_SOFT_SKILL = 4;