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

export const SHORT_FORM_QUESTIONS = [
    // DISC Rojo
    {
      id: 'disc-r1',
      question: 'Cuéntame una ocasión en la que tuviste que tomar una decisión difícil en poco tiempo. ¿Qué hiciste?',
      answer: '',
    },
    {
      id: 'disc-r6',
      question: 'Cuéntame de una vez que tu estilo directo generó un conflicto. ¿Qué aprendiste?',
      answer: '',
    },
    // DISC Amarillo
    {
      id: 'disc-a1',
      question: 'Háblame de una ocasión en la que tu actitud positiva motivó a tus compañeros.',
      answer: '',
    },
    {
      id: 'disc-a6',
      question: 'Cuéntame de una vez que te costó mantener la atención en una tarea repetitiva.',
      answer: '',
    },
    // DISC Verde
    {
      id: 'disc-v1',
      question: 'Cuéntame de una situación en la que tu paciencia ayudó a resolver un conflicto.',
      answer: '',
    },
     {
      id: 'disc-v5',
      question: 'Describe una situación donde tuviste que decidir bajo presión.',
      answer: '',
    },
    // DISC Azul
    {
      id: 'disc-z2',
      question: '¿Te ha pasado que por buscar la perfección has retrasado una entrega? ¿Qué aprendiste?',
      answer: '',
    },
     {
      id: 'disc-z5',
      question: '¿Cómo tomarías una decisión sin datos críticos?',
      answer: '',
    },
];

export const LONG_FORM_QUESTIONS = [
    // DISC Rojo
    {
      id: 'disc-r1',
      question: 'Cuéntame una ocasión en la que tuviste que tomar una decisión difícil en poco tiempo. ¿Qué hiciste?',
      answer: '',
    },
    {
      id: 'disc-r2',
      question: '¿Cómo te aseguras de no parecer autoritario/a cuando necesitas imponer tu punto de vista?',
      answer: '',
    },
    {
      id: 'disc-r3',
      question: 'Háblame de una situación en la que tuviste que asumir el control de un proyecto que se estaba saliendo de las manos.',
      answer: '',
    },
    {
      id: 'disc-r4',
      question: '¿Cómo respondes a la presión?',
      answer: '',
    },
    {
      id: 'disc-r5',
      question: '¿Cuándo defendiste una idea que los demás no compartían? ¿Cómo lo hiciste?',
      answer: '',
    },
    {
      id: 'disc-r6',
      question: 'Cuéntame de una vez que tu estilo directo generó un conflicto. ¿Qué aprendiste?',
      answer: '',
    },
    
    // DISC Amarillo
    {
      id: 'disc-a1',
      question: 'Háblame de una ocasión en la que tu actitud positiva motivó a tus compañeros.',
      answer: '',
    },
    {
      id: 'disc-a2',
      question: '¿Cómo priorizas cuando tienes muchas ideas y poco tiempo?',
      answer: '',
    },
    {
      id: 'disc-a3',
      question: '¿Qué estrategia usas para conectar con personas difíciles o introvertidas?',
      answer: '',
    },
    {
      id: 'disc-a4',
      question: '¿Qué harías si una persona se niega a atender tu punto de vista?',
      answer: '',
    },
    {
      id: 'disc-a5',
      question: '¿Tiendes más a hablar o a escuchar?',
      answer: '',
    },
    {
      id: 'disc-a6',
      question: 'Cuéntame de una vez que te costó mantener la atención en una tarea repetitiva.',
      answer: '',
    },

    // DISC Verde
    {
      id: 'disc-v1',
      question: 'Cuéntame de una situación en la que tu paciencia ayudó a resolver un conflicto.',
      answer: '',
    },
    {
      id: 'disc-v2',
      question: '¿Has evitado alguna vez decir algo por no generar conflicto? ¿Qué pasó?',
      answer: '',
    },
    {
      id: 'disc-v3',
      question: '¿Qué harías si te presionasen para revelar información confidencial?',
      answer: '',
    },
    {
      id: 'disc-v4',
      question: '¿Cómo manejas a un compañero/a que está pasando por una situación difícil?',
      answer: '',
    },
    {
      id: 'disc-v5',
      question: 'Describe una situación donde tuviste que decidir bajo presión.',
      answer: '',
    },
    {
      id: 'disc-v6',
      question: '¿Cómo reaccionas cuando te cambian la rutina de un día para otro?',
      answer: '',
    },

    // DISC Azul
    {
      id: 'disc-z1',
      question: '¿Crees que la calidad está por encima de la velocidad? ¿Por qué?',
      answer: '',
    },
    {
      id: 'disc-z2',
      question: '¿Te ha pasado que por buscar la perfección has retrasado una entrega? ¿Qué aprendiste?',
      answer: '',
    },
    {
      id: 'disc-z3',
      question: 'Cuéntame cómo organizas tu día para no pasar por alto ningún detalle.',
      answer: '',
    },
    {
      id: 'disc-z4',
      question: '¿Cómo planearías un proyecto grande sin límite de tiempo?',
      answer: '',
    },
    {
      id: 'disc-z5',
      question: '¿Cómo tomarías una decisión sin datos críticos?',
      answer: '',
    },
    {
      id: 'disc-z6',
      question: 'Cuéntame de una vez en que tu exceso de análisis te impidió decidir con rapidez.',
      answer: '',
    },
    
    // Eneagrama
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

export const PREDEFINED_QUESTIONS = LONG_FORM_QUESTIONS;
