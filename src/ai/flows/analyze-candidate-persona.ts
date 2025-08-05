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
  summary: z.string().describe('Un resumen de la personalidad del candidato.'),
  enneagramType: z.string().describe('El tipo de Eneagrama del candidato.'),
  discColor: z.string().describe('El color DISC del candidato (debe ser uno de: rojo, azul, verde, amarillo).'),
});
export type AnalyzeCandidatePersonaOutput = z.infer<typeof AnalyzeCandidatePersonaOutputSchema>;


export async function analyzeCandidatePersona(input: AnalyzeCandidatePersonaInput): Promise<AnalyzeCandidatePersonaOutput> {
  return analyzeCandidatePersonaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCandidatePersonaPrompt',
  input: {schema: AnalyzeCandidatePersonaInputSchema},
  output: {schema: AnalyzeCandidatePersonaOutputSchema},
  prompt: `Eres un experto analista de recursos humanos especializado en comprender la personalidad de los candidatos a partir de las transcripciones de las entrevistas.

Analizarás la lista de preguntas y respuestas de la entrevista, así como las observaciones generales, para determinar el tipo de Eneagrama, el color DISC y los rasgos generales de personalidad del candidato. El campo 'respuesta' puede contener las palabras literales del candidato o las impresiones del entrevistador sobre la respuesta.

Basándote en tu análisis, proporcionarás un resumen de la personalidad del candidato, incluyendo sus fortalezas, debilidades, estilo de comunicación y posible encaje en un equipo y cultura de empresa.

**IMPORTANTE: Tu respuesta debe ser completamente en español.**

Preguntas y Respuestas de la Entrevista:
{{#each entries}}
  Pregunta: {{{this.question}}}
  Respuesta: {{{this.answer}}}
{{/each}}

{{#if observations}}
Observaciones Generales:
{{{observations}}}
{{/if}}

Salida:
- Resumen: Un resumen detallado de la personalidad del candidato.
- Tipo de Eneagrama: El tipo de Eneagrama probable del candidato.
- Color DISC: El color DISC del candidato (debe ser uno de: rojo, azul, verde, amarillo).`, 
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
