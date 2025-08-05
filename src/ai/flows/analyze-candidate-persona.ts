'use server';

/**
 * @fileOverview A candidate persona analysis AI agent.
 *
 * - analyzeCandidatePersona - A function that handles the candidate analysis process.
 * - AnalyzeCandidatePersonaInput - The input type for the analyzeCandidatePersona function.
 * - AnalyzeCandidatePersonaOutput - The return type for the analyzeCandidatePersona function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { InterviewEntry, AnalyzeCandidatePersonaOutput as ACOutput } from '@/lib/types';


const AnalyzeCandidatePersonaInputSchema = z.object({
  entries: z.array(z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
  })).describe('A list of question and answer pairs from the interview.'),
  observations: z.string().optional().describe('General observations about the candidate.'),
});
export type AnalyzeCandidatePersonaInput = z.infer<typeof AnalyzeCandidatePersonaInputSchema>;

const AnalyzeCandidatePersonaOutputSchema = z.object({
  summary: z.string().describe('A summary of the candidate persona.'),
  enneagramType: z.string().describe('The Enneagram type of the candidate.'),
  discColor: z.string().describe('The DISC color of the candidate (must be one of: rojo, azul, verde, amarillo).'),
});
export type AnalyzeCandidatePersonaOutput = z.infer<typeof AnalyzeCandidatePersonaOutputSchema>;


export async function analyzeCandidatePersona(input: AnalyzeCandidatePersonaInput): Promise<AnalyzeCandidatePersonaOutput> {
  return analyzeCandidatePersonaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCandidatePersonaPrompt',
  input: {schema: AnalyzeCandidatePersonaInputSchema},
  output: {schema: AnalyzeCandidatePersonaOutputSchema},
  prompt: `You are an expert HR analyst specializing in understanding candidate personas based on interview transcripts.

You will analyze the provided list of interview questions and answers, as well as general observations, to determine the candidate's Enneagram type, DISC color, and overall personality traits. The 'answer' field may contain the candidate's literal words or the interviewer's impressions of the response.

Based on your analysis, you will provide a summary of the candidate's persona, including their strengths, weaknesses, communication style, and potential fit within a team and company culture.

Interview Q&A:
{{#each entries}}
  Question: {{{this.question}}}
  Answer: {{{this.answer}}}
{{/each}}

{{#if observations}}
General Observations:
{{{observations}}}
{{/if}}

Output:
- Summary: A detailed summary of the candidate's persona.
- Enneagram Type: The candidate's likely Enneagram type.
- DISC Color: The candidate's DISC color (must be one of: rojo, azul, verde, amarillo).`, 
});

const analyzeCandidatePersonaFlow = ai.defineFlow(
  {
    name: 'analyzeCandidatePersonaFlow',
    inputSchema: AnalyzeCandidatePersonaInputSchema,
    outputSchema: AnalyzeCandidatePersonaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
