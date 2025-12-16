import { GoogleGenAI, GenerateContentResponse, Schema } from "@google/genai";
import { Member } from "../types";

const createClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

// --- Onboarding & Intent Analysis ---

export const chatWithOnboardingAI = async (
  history: { role: 'user' | 'model', content: string }[],
  allMembers: Member[],
  contextMode: 'general' | 'skill_search' = 'general'
): Promise<{ text: string; action?: { filters?: any; suggestedMemberIds?: string[] } }> => {
  const ai = createClient();
  
  const memberSummary = allMembers.map(m => `
    ID:${m.id} Name:${m.name} Role:${m.role}
    Hard Skills: Coding=${m.hardSkills.coding} Robotics=${m.hardSkills.robotics} Creative=${m.hardSkills.creative} Data=${m.hardSkills.dataAnalysis} Spec=${m.hardSkills.specialized}
    Soft Skills: Lead=${m.softSkills.decisionMaking} Collab=${m.softSkills.collaboration}
  `).join('\n');

  const skillSearchSystemInstruction = `
    You are an AI Talent Scout for the Guild. 
    The user is looking for experts in a specific skill.
    1. Ask the user what specific skill they are looking for (if they haven't said it).
    2. Analyze the 'Member Summary' to find the top 3 members who best match that skill.
    3. Return a short analysis of why these 3 were chosen.
    4. Crucially, return the JSON block with their IDs in 'suggestedMemberIds'.
  `;

  const generalSystemInstruction = `
    You are the AI Supervisor for the SciTech Nexus club. 
    Your goal is to understand the user's purpose (Team formation, Skill assessment, etc).
    If the user's intent is vague, ask clarifying questions.
    If you have enough info, output a JSON object describing the action.
  `;

  const systemPrompt = `
    ${contextMode === 'skill_search' ? skillSearchSystemInstruction : generalSystemInstruction}

    Members Summary: 
    ${memberSummary}

    Output Format:
    Reply with text. If ready to highlight members, append this JSON at the end:
    \`\`\`json
    {
      "filters": { "role": ["string"] },
      "suggestedMemberIds": ["string"]
    }
    \`\`\`
  `;

  const prompt = `${systemPrompt}\n\nConversation History:\n${history.map(h => `${h.role}: ${h.content}`).join('\n')}\n\nAssistant:`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: { thinkingConfig: { thinkingBudget: 1024 } }
    });

    const fullText = response.text || "";
    
    // Check for JSON block
    const jsonMatch = fullText.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      try {
        const action = JSON.parse(jsonMatch[1]);
        const cleanText = fullText.replace(/```json[\s\S]*?```/, '').trim();
        return { text: cleanText, action };
      } catch (e) {
        return { text: fullText };
      }
    }

    return { text: fullText };
  } catch (error) {
    console.error("Onboarding Error:", error);
    return { text: "System malfunction. Proceeding to manual mode." };
  }
};

// --- Team Analysis & Optimization ---

export const analyzeTeamComposition = async (members: Member[]): Promise<string> => {
  const ai = createClient();
  if (members.length === 0) return "No operatives selected for analysis.";

  const context = members.map(m => `
    ${m.name} (${m.role}): 
    Hard: Coding(${m.hardSkills.coding}) Robotics(${m.hardSkills.robotics}) Creative(${m.hardSkills.creative})
    Soft: Leadership(${m.softSkills.decisionMaking}) Collab(${m.softSkills.collaboration})
  `).join('\n');

  const prompt = `
    Analyze this team composition for a Science & Technology club project.
    Team:
    ${context}

    **INSTRUCTIONS:**
    1.  Provide a **high-impact, executive summary**.
    2.  Use **bullet points** exclusively for details. No long paragraphs.
    3.  Highlight **key strengths** and **critical weaknesses** in **BOLD**.
    4.  Keep the tone futuristic and technical.

    **FORMAT:**
    
    ### TEAM SYNERGY
    (0-100 Score) - One punchy sentence.

    ### CORE STRENGTHS
    - Point 1
    - Point 2

    ### CRITICAL GAPS
    - Point 1
    - Point 2

    ### DYNAMIC PROJECTION
    - How they work together.

    ### MISSION FIT
    - Ideal project recommendation.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt
  });

  return response.text || "Analysis failed.";
};

export const optimizeTeamSuggestions = async (
  currentMembers: Member[], 
  allMembers: Member[], 
  requirements: string
): Promise<string> => {
  const ai = createClient();
  const currentIds = new Set(currentMembers.map(m => m.id));
  const availableMembers = allMembers.filter(m => !currentIds.has(m.id));

  const prompt = `
    Current Team: ${currentMembers.map(m => m.name).join(', ')}
    Requirements/Goal: ${requirements || "General Balanced Team"}
    
    Available Members:
    ${availableMembers.map(m => `${m.name} (${m.role}) - Coding:${m.hardSkills.coding}, Robotics:${m.hardSkills.robotics}, Lead:${m.softSkills.decisionMaking}`).join('\n')}

    Suggest 1-2 members to ADD to this team to improve it, or suggest replacements.
    
    **INSTRUCTIONS:**
    1.  **Bold** the suggested member names.
    2.  Use **bullet points** for reasoning.
    3.  Focus on **complimentary skills** and filling gaps.
    4.  Keep it short and decisive.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt
  });

  return response.text || "Optimization calculation failed.";
};

// --- Existing Functions (Preserved) ---

export const generateGroupSuggestions = async (
  query: string,
  selectedMembers: Member[],
  history: string
): Promise<string> => {
  const ai = createClient();
  
  const membersContext = selectedMembers.map(m => `
    Name: ${m.name} (${m.role})
    Hard Skills (1-4): Coding=${m.hardSkills.coding}, Robotics=${m.hardSkills.robotics}, Creative=${m.hardSkills.creative}, Analysis=${m.hardSkills.dataAnalysis}
    Soft Skills (1-4): Leadership=${m.softSkills.decisionMaking}, Collab=${m.softSkills.collaboration}, Comm=${m.softSkills.communication}, Reliability=${m.softSkills.reliability}
  `).join('\n');

  const systemPrompt = `
    You are the AI Coordinator for a high-tech Science & Technology Club.
    Your goal is to assist the Vice President in forming teams.
    
    Current Task: ${query}
    
    Available Members:
    ${membersContext}
    
    History:
    ${history}

    Suggest optimal groupings.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', 
      contents: systemPrompt,
      config: { thinkingConfig: { thinkingBudget: 1024 } }
    });

    return response.text || "I processed the data but could not generate a verbal response.";
  } catch (error) {
    console.error("Gemini Grouping Error:", error);
    return "System Error. Unable to process request.";
  }
};

export const editMemberAvatar = async (
  imageBase64: string,
  prompt: string
): Promise<string | null> => {
  const ai = createClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/png', data: imageBase64 } },
          { text: prompt }
        ]
      }
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Edit Error:", error);
    return null;
  }
};