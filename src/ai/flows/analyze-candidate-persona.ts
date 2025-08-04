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

const AnalyzeCandidatePersonaInputSchema = z.object({
  interviewTranscript: z
    .string()
    .describe('The transcript of the interview with the candidate.'),
});
export type AnalyzeCandidatePersonaInput = z.infer<typeof AnalyzeCandidatePersonaInputSchema>;

const AnalyzeCandidatePersonaOutputSchema = z.object({
  summary: z.string().describe('A summary of the candidate persona.'),
  enneagramType: z.string().describe('The Enneagram type of the candidate.'),
  discColor: z.string().describe('The DISC color of the candidate.'),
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

You will analyze the provided interview transcript to determine the candidate's Enneagram type, DISC color, and overall personality traits.

Based on your analysis, you will provide a summary of the candidate's persona, including their strengths, weaknesses, communication style, and potential fit within a team and company culture.

Interview Transcript: {{{interviewTranscript}}}

Output:
- Summary: A detailed summary of the candidate's persona.
- Enneagram Type: The candidate's likely Enneagram type.
- DISC Color: The candidate's DISC color.`, 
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
