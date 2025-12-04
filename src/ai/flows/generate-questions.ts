'use server';

/**
 * @fileOverview An AI agent for generating interview questions.
 *
 * - generateInterviewQuestions - A function that generates interview questions based on a job profile and observations.
 * - GenerateQuestionsInput - The input type for the generateInterviewQuestions function.
 * - GenerateQuestionsOutput - The return type for the generateInterviewQuestions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateQuestionsInputSchema = z.object({
  jobPosition: z.string().describe('The job position the candidate is applying for.'),
  observations: z.string().optional().describe('General observations about the candidate.'),
});
export type GenerateQuestionsInput = z.infer<typeof GenerateQuestionsInputSchema>;

const GenerateQuestionsOutputSchema = z.object({
  questions: z.array(z.string()).length(10).describe('An array of 10 interview questions.'),
});
export type GenerateQuestionsOutput = z.infer<typeof GenerateQuestionsOutputSchema>;

export async function generateInterviewQuestions(input: GenerateQuestionsInput): Promise<GenerateQuestionsOutput> {
  return generateQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuestionsPrompt',
  input: { schema: GenerateQuestionsInputSchema },
  output: { schema: GenerateQuestionsOutputSchema },
  prompt: `Eres un experto en Recursos Humanos y un entrevistador técnico de élite. Tu tarea es generar 10 preguntas de entrevista inteligentes y reveladoras para un candidato que opta al puesto de {{{jobPosition}}}.

Utiliza las siguientes observaciones generales sobre el candidato para personalizar las preguntas:
{{#if observations}}
Observaciones: {{{observations}}}
{{else}}
No hay observaciones iniciales.
{{/if}}

Tus preguntas deben cumplir los siguientes requisitos:
1.  Genera exactamente 10 preguntas.
2.  Las preguntas deben ser una mezcla de técnicas, de comportamiento (conductuales) y situacionales.
3.  Al menos una de las preguntas debe ser un pequeño "ejercicio práctico" o un "mini-caso" que el candidato pueda resolver verbalmente. Por ejemplo: "Imagina que tienes que diseñar una función simple para [tarea relevante para el puesto], ¿cómo la plantearías?" o "Un cliente reporta [un problema común]. ¿Cuáles serían tus primeros tres pasos para diagnosticarlo?".
4.  Las preguntas deben ser abiertas y diseñadas para revelar el proceso de pensamiento, la capacidad de resolución de problemas y la adecuación cultural del candidato.
5.  Asegúrate de que las preguntas sean relevantes para el puesto de {{{jobPosition}}}.
6.  La respuesta debe ser únicamente el array de 10 preguntas.

**IMPORTANTE: Tu respuesta debe ser completamente en español.**
`,
});

const generateQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuestionsFlow',
    inputSchema: GenerateQuestionsInputSchema,
    outputSchema: GenerateQuestionsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
