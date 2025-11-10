
import { GoogleGenAI, Type } from "@google/genai";
// FIX: Import enums to correctly type mock data.
import { ImpactItem, CoachResponse, Plan, ItemStatus, ItemControl, ItemEffort } from "../types";
import { COACH_SCHEMA, TELEMETRY_PREFIX } from "../constants";

// This is a placeholder for the actual API key which should be in environment variables
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn(`${TELEMETRY_PREFIX} API_KEY environment variable not set. Using a mock service.`);
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

const MOCK_ITEMS: ImpactItem[] = [
    // FIX: Use enums for status, control, and effort to match the ImpactItem type.
    { id: '1', title: 'Setup project repository', why: 'To track code changes and collaborate.', status: ItemStatus.Now, control: ItemControl.Mine, effort: ItemEffort.Low, sourceRefs: [{srcId: 'doc1', chunkRange: '1-3'}]},
    { id: '2', title: 'Design database schema', why: 'To store application data effectively.', status: ItemStatus.Next, control: ItemControl.Mine, effort: ItemEffort.Medium, cost: 100, sourceRefs: [{srcId: 'doc1', chunkRange: '4-5'}]},
    { id: '3', title: 'Develop user authentication', why: 'To secure user accounts.', status: ItemStatus.Later, control: ItemControl.Mine, effort: ItemEffort.High, sourceRefs: [{srcId: 'doc2', chunkRange: '1-2'}]}
];

const MOCK_COACH_RESPONSE: CoachResponse = {
  answer: "To set up the project repository, you should first initialize a new Git repository locally, then create a new repository on GitHub, and finally push your local repository to the remote one.",
  refs: [{ fileId: "doc1", chunk: "1-3", snippet: "Initialize a git repository using `git init`..." }],
  first_moves: ["Run `git init` in your project folder.", "Create a new repository on GitHub.com.", "Run `git remote add origin <URL>`."],
  check_prereqs: ["Git is installed on your machine.", "You have a GitHub account."],
  risks: ["Accidentally committing sensitive information like API keys."],
  done_when: ["The project is visible on GitHub.", "A .gitignore file is present.", "The main branch is protected."]
};

export const generateImpactItems = async (content: string, existingItems: ImpactItem[] = []): Promise<ImpactItem[]> => {
  console.log(`${TELEMETRY_PREFIX} ingest_started`);
  if (!ai) {
    console.log(`${TELEMETRY_PREFIX} Using mock data for item generation.`);
    await new Promise(res => setTimeout(res, 1000));
    console.log(`${TELEMETRY_PREFIX} ingest_succeeded`);
    return MOCK_ITEMS;
  }

  const prompt = `Based on the following content, generate a list of 10-30 concise, non-overlapping, and actionable items.
For each item, provide a short "why" explaining its importance.
Ensure the items are semantically distinct to avoid duplicates.
Also, if there are existing items, make sure you don't generate duplicates of them.

Existing items for reference (do not repeat):
${existingItems.map(i => `- ${i.title}`).join('\n')}

Content to analyze:
---
${content}
---

Provide the output in a JSON array format, where each object has "title" and "why" string properties.
Example: [{"title": "Example Title", "why": "Example reason."}]`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const resultText = response.text.trim();
    const generated = JSON.parse(resultText);
    
    console.log(`${TELEMETRY_PREFIX} ingest_succeeded`);
    // NOTE: In a real app, sourceRef mapping would be more complex.
    return generated.map((item: any, index: number) => ({
      id: Date.now().toString() + index,
      title: item.title,
      why: item.why,
      status: ItemStatus.Later,
      control: ItemControl.Mine,
      effort: ItemEffort.Medium,
      sourceRefs: [{ srcId: 'source_doc', chunkRange: 'auto' }]
    }));
  } catch (error) {
    console.error(`${TELEMETRY_PREFIX} Error generating impact items:`, error);
    throw new Error('Failed to generate impact items from content.');
  }
};

export const getCoachResponse = async (item: ImpactItem, question: string, knowledgeBase?: Plan[]): Promise<CoachResponse> => {
  const startTime = Date.now();
  console.log(`${TELEMETRY_PREFIX} coach_opened`);
  if (!ai) {
     console.log(`${TELEMETRY_PREFIX} Using mock data for coach response.`);
     await new Promise(res => setTimeout(res, 1000));
     const latency_ms = Date.now() - startTime;
     console.log(`${TELEMETRY_PREFIX} coach_response`, { latency_ms });
     return MOCK_COACH_RESPONSE;
  }

  // In a real app, this is where RAG would happen using fileIds from knowledgeBase
  const knowledgeContext = knowledgeBase?.map(p => p.meta.sourceContent).join('\n\n') || item.why;

  const systemInstruction = `You are an expert project manager and coach. Your goal is to provide clear, actionable advice to help users complete tasks.
You MUST provide your response in a valid JSON format that strictly adheres to the provided schema.
Do not include any text outside of the JSON object. Do not use markdown.
`;

  const userPrompt = `I need help with the following action item:
Title: "${item.title}"
Rationale: "${item.why}"

Here is some context from the source material:
---
${knowledgeContext}
---

My question is: "${question}"

Please provide a structured response with first moves, prerequisites, risks, and completion criteria.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        // FIX: The `as any` cast is no longer needed after updating COACH_SCHEMA to use the Type enum.
        responseSchema: COACH_SCHEMA, 
      }
    });

    const latency_ms = Date.now() - startTime;
    console.log(`${TELEMETRY_PREFIX} coach_response`, { latency_ms });
    
    const resultText = response.text.trim();
    const coachData = JSON.parse(resultText) as CoachResponse;

    // Basic validation
    if (!coachData.answer || !Array.isArray(coachData.first_moves)) {
        throw new Error("Invalid JSON structure received from coach.");
    }
    
    return coachData;
  } catch (error) {
    console.error(`${TELEMETRY_PREFIX} Error getting coach response:`, error);
    throw new Error('Failed to get a valid response from the AI coach.');
  }
};
