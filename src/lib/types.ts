import type { LucideIcon } from 'lucide-react';

export interface InterviewEntry {
  id: string;
  question: string;
  answer: string;
}

export interface AnalyzeCandidatePersonaOutput {
  summary: string;
  enneagramType: string;
  enneagramExplanation: string;
  discColor: string;
  discExplanation: string;
  verdict: string;
}

export const PREDEFINED_QUESTIONS = [
    {
      id: 'disc-q1',
      question: '¿Cómo describes tu ritmo de trabajo habitual? ¿Rápido y decidido, o más metódico y cauteloso?',
      answer: '',
    },
    {
      id: 'disc-q2',
      question: 'Ante un conflicto con un compañero, ¿cómo reaccionas? ¿Prefieres abordarlo directamente o buscas la armonía y el consenso?',
      answer: '',
    },
    {
      id: 'disc-q3',
      question: '¿Qué es más importante para ti en un proyecto: la eficiencia y los resultados, o la colaboración y el buen ambiente de equipo?',
      answer: '',
    },
    {
      id: 'disc-q4',
      question: '¿Cómo te sientes ante los cambios inesperados en tus tareas? ¿Te adaptas con facilidad o prefieres tener un plan estable y predecible?',
      answer: '',
    },
    {
      id: 'enneagram-q1',
      question: '¿Qué te motiva más: hacer las cosas de forma correcta y mejorar el entorno, o conectar con las personas y sentir que eres necesitado?',
      answer: '',
    },
    {
      id: 'enneagram-q2',
      question: 'En un mal día, ¿tiendes a volverte más crítico y perfeccionista contigo mismo, o a preocuparte por lo que otros puedan pensar de ti?',
      answer: '',
    },
    {
      id: 'enneagram-q3',
      question: '¿Qué valoras más: la independencia y el conocimiento, o la seguridad y la lealtad del grupo?',
      answer: '',
    },
    {
      id: 'enneagram-q4',
      question: '¿Cómo manejas tus emociones en el trabajo? ¿Tiendes a mantenerlas bajo control y ser objetivo, o eres expresivo y buscas validación emocional?',
      answer: '',
    },
  ];
