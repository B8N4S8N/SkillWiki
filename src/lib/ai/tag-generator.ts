import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIMetadataResult, SkillComplexity } from '@/types';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || '');

export async function generateSkillMetadata(content: string): Promise<AIMetadataResult> {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-lite' });

  const prompt = `
Analyze this agent skill markdown and extract metadata. Return ONLY a JSON object with no markdown formatting, no code blocks, no backticks.

The skill content:
---
${content.slice(0, 6000)}
---

Extract and return a JSON object with this exact structure:
{
  "tags": [
    {"name": "tag-name", "confidence": 0.95},
    ...
  ],
  "description": "A concise 100-150 character description of what this skill does",
  "categories": ["category1", "category2"],
  "complexity": "beginner" | "intermediate" | "advanced",
  "searchText": "comma-separated keywords for search indexing"
}

Requirements:
- tags: 5-10 relevant technical tags (frameworks, languages, use cases, concepts). Use kebab-case (e.g., "next-js", "react-hooks")
- confidence: 0.0 to 1.0 based on how relevant the tag is
- description: Compelling summary for a listing page
- categories: Broad categories like "frontend", "backend", "devops", "ai", "database", "testing", "security"
- complexity: Based on technical depth and prerequisites
- searchText: Keywords that would help someone find this skill via search

IMPORTANT: Return ONLY valid JSON. No markdown code blocks, no explanatory text before or after.`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    
    // Clean up the response - remove markdown code blocks if present
    let cleanResponse = response
      .replace(/```json\s*/g, '')
      .replace(/```\s*$/g, '')
      .replace(/```\s*/g, '')
      .trim();
    
    const parsed = JSON.parse(cleanResponse);
    
    // Validate and sanitize the response
    return {
      tags: (parsed.tags || []).slice(0, 10).map((t: { name: string; confidence: number }) => ({
        name: t.name.toLowerCase().replace(/\s+/g, '-'),
        confidence: Math.max(0, Math.min(1, t.confidence || 0.8)),
      })),
      description: (parsed.description || '').slice(0, 150),
      categories: (parsed.categories || []).slice(0, 3),
      complexity: validateComplexity(parsed.complexity),
      searchText: (parsed.searchText || parsed.description || '').toLowerCase(),
    };
  } catch (error) {
    console.error('Failed to generate metadata:', error);
    
    // Fallback response
    return {
      tags: [{ name: 'general', confidence: 0.5 }],
      description: 'A helpful agent skill for your workflow',
      categories: ['general'],
      complexity: 'intermediate',
      searchText: 'skill agent workflow',
    };
  }
}

function validateComplexity(value: string): SkillComplexity {
  const valid: SkillComplexity[] = ['beginner', 'intermediate', 'advanced'];
  return valid.includes(value as SkillComplexity) ? (value as SkillComplexity) : 'intermediate';
}

export async function suggestRelatedSkills(skillContent: string, existingSkills: { id: string; name: string; content: string }[]) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-lite' });

  const prompt = `
Given this skill content and a list of existing skills, identify which existing skills are related.

New skill content:
---
${skillContent.slice(0, 2000)}
---

Existing skills:
${existingSkills.map(s => `- ${s.name} (ID: ${s.id})`).join('\n')}

Return a JSON array of skill IDs that are related to the new skill, with relationship type.
Format: [{"skillId": "uuid", "relationship": "similar" | "depends_on" | "extends"}]

Only include skills that have a meaningful relationship. Return empty array if none are related.
`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    
    let cleanResponse = response
      .replace(/```json\s*/g, '')
      .replace(/```\s*$/g, '')
      .trim();
    
    return JSON.parse(cleanResponse);
  } catch (error) {
    console.error('Failed to suggest related skills:', error);
    return [];
  }
}
