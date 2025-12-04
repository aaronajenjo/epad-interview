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
import type { InterviewEntry } from '@/lib/types';


const AnalyzeCandidatePersonaInputSchema = z.object({
  entries: z.array(z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
  })).describe('A list of question and answer pairs from the interview.'),
  jobPosition: z.string().describe('The job position the candidate is applying for.'),
  observations: z.string().optional().describe('General observations about the candidate.'),
});
export type AnalyzeCandidatePersonaInput = z.infer<typeof AnalyzeCandidatePersonaInputSchema>;

const AnalyzeCandidatePersonaOutputSchema = z.object({
  summary: z.string().describe('Un resumen de la personalidad del candidato, incluyendo fortalezas, debilidades y estilo de comunicación.'),
  enneagramType: z.string().describe('El tipo de Eneagrama del candidato.'),
  enneagramExplanation: z.string().describe('Una explicación de por qué se ha asignado ese tipo de Eneagrama, basándose en las respuestas.'),
  discColor: z.string().describe('El color DISC principal del candidato (debe ser uno de: rojo, azul, verde, amarillo).'),
  discExplanation: z.string().describe('Una explicación de por qué se ha asignado ese color DISC principal, basándose en las respuestas.'),
  secondaryDiscColor: z.string().optional().describe('El color DISC secundario del candidato, si es claramente identificable (puede ser rojo, azul, verde o amarillo).'),
  secondaryDiscExplanation: z.string().optional().describe('Una explicación de por qué se ha asignado ese color DISC secundario, si aplica.'),
  verdict: z.string().describe('Un veredicto final sobre la idoneidad del candidato para el puesto, recomendando si seguir adelante o buscar otras opciones.'),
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

Analizarás la lista de preguntas y respuestas de la entrevista, las observaciones generales y el puesto al que opta el candidato ({{{jobPosition}}}) para determinar su tipo de Eneagrama, su color DISC y sus rasgos generales de personalidad. El campo 'respuesta' puede contener las palabras literales del candidato o las impresiones del entrevistador sobre la respuesta.

Basándote en tu análisis completo, proporcionarás:
1. Un resumen detallado de la personalidad del candidato, incluyendo sus fortalezas, debilidades y estilo de comunicación.
2. Su tipo de Eneagrama más probable.
3. Una explicación clara de por qué has determinado ese tipo de Eneagrama, citando ejemplos de sus respuestas.
4. Su color DISC principal (debe ser uno de: rojo, azul, verde, amarillo).
5. Una explicación clara de por qué has determinado ese color DISC principal, citando ejemplos de sus respuestas.
6. Si existe un segundo color DISC claramente identificable, indícalo. Si no es claro o no aplica, deja los campos 'secondaryDiscColor' y 'secondaryDiscExplanation' vacíos.
7. Una explicación de por qué has determinado ese segundo color DISC, si aplica.
8. Un veredicto final sobre si el candidato encaja bien en un puesto de este estilo ({{{jobPosition}}}). Debes concluir si es recomendable seguir adelante con el candidato o si sería mejor explorar otras opciones, justificando tu recomendación.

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
`, 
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
