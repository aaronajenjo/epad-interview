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
      question: 'Cuéntame una ocasión en la que tuviste que tomar una decisión difícil en poco tiempo. ¿Qué hiciste?',
      answer: '',
    },
    {
      id: 'disc-q2',
      question: '¿Cómo te aseguras de no parecer autoritario/a cuando necesitas imponer tu punto de vista?',
      answer: '',
    },
    {
      id: 'disc-q3',
      question: 'Háblame de una ocasión en la que tu actitud positiva motivó a tus compañeros.',
      answer: '',
    },
    {
      id: 'disc-q4',
      question: '¿Cómo priorizas cuando tienes muchas ideas y poco tiempo?',
      answer: '',
    },
    {
      id: 'disc-q5',
      question: 'Cuéntame de una situación en la que tu paciencia ayudó a resolver un conflicto.',
      answer: '',
    },
    {
      id: 'disc-q6',
      question: '¿Has evitado alguna vez decir algo por no generar conflicto? ¿Qué pasó?',
      answer: '',
    },
    {
      id: 'disc-q7',
      question: '¿Crees que la calidad está por encima de la velocidad? ¿Por qué?',
      answer: '',
    },
    {
      id: 'disc-q8',
      question: '¿Te ha pasado que por buscar la perfección has retrasado una entrega? ¿Qué aprendiste?',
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

