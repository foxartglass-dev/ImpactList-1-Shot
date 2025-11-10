
import { ItemStatus, ItemControl, ItemEffort } from './types';
// FIX: Import the Type enum from @google/genai to define the schema correctly.
import { Type } from '@google/genai';

export const KANBAN_COLUMNS = [ItemStatus.Now, ItemStatus.Next, ItemStatus.Later];

export const STATUS_OPTIONS = Object.values(ItemStatus);
export const CONTROL_OPTIONS = Object.values(ItemControl);
export const EFFORT_OPTIONS = Object.values(ItemEffort);

// FIX: Use the `Type` enum from the Gemini API for schema definition instead of string literals.
export const COACH_SCHEMA = {
    type: Type.OBJECT,
    properties: {
        answer: { type: Type.STRING, description: "A comprehensive answer to the user's question about the action item." },
        refs: { 
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    fileId: { type: Type.STRING, description: "The ID of the source file." },
                    chunk: { type: Type.STRING, description: "The specific chunk reference within the file." },
                    snippet: { type: Type.STRING, description: "A relevant snippet from the source chunk." }
                },
                 required: ["fileId", "chunk", "snippet"]
            },
            description: "A list of source references used to formulate the answer."
        },
        first_moves: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of concrete, actionable first steps to take." },
        check_prereqs: { type: Type.ARRAY, items: { type: "STRING" }, description: "A list of prerequisites to check before starting." },
        risks: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of potential risks or blockers to be aware of." },
        done_when: { type: Type.ARRAY, items: { type: "STRING" }, description: "A list of criteria that define when this item is complete." }
    },
    required: ["answer", "refs", "first_moves", "check_prereqs", "risks", "done_when"]
};

export const TELEMETRY_PREFIX = '[ImpactList]';
