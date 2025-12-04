import type { LucideIcon } from 'lucide-react';

export interface InterviewEntry {
  id: string;
  question: string;
  answer: string;
}

export interface ShortFormQuestion {
    id: string;
    question: string;
    answer: string;
    options?: string[];
}


export interface AnalyzeCandidatePersonaOutput {
  summary: string;
  enneagramType: string;
  enneagramExplanation: string;
  discColor: string;
  discExplanation: string;
  secondaryDiscColor?: string;
  secondaryDiscExplanation?: string;
  verdict: string;
}

export const SHORT_FORM_QUESTIONS: ShortFormQuestion[] = [
    {
        id: 'short-q1',
        question: 'En un proyecto de equipo, ¿cuál de estas frases te describe mejor?',
        answer: '',
        options: [
            'Tomo el mando y me aseguro de que alcancemos los objetivos rápidamente.',
            'Me aseguro de que todos estén motivados e inspiro al equipo con mi entusiasmo.',
            'Priorizo la armonía del equipo y me aseguro de que todos se sientan escuchados.',
            'Me centro en los detalles y me aseguro de que el trabajo se haga correctamente y sin errores.',
            'Busco soluciones innovadoras y pienso en cómo podemos mejorar el proceso.'
        ]
    },
    {
        id: 'short-q2',
        question: 'Cuando te enfrentas a un plazo de entrega ajustado, ¿cuál es tu reacción más habitual?',
        answer: '',
        options: [
            'Me enfoco intensamente, tomo decisiones rápidas y presiono para que se cumpla.',
            'Uso mi capacidad de persuasión para conseguir los recursos y el apoyo que necesitamos.',
            'Mantengo la calma y ofrezco apoyo a mis compañeros para que el estrés no afecte al equipo.',
            'Planifico meticulosamente cada paso y sigo el plan al pie de la letra para evitar imprevistos.',
            'Me da un subidón de energía y disfruto buscando formas creativas de resolverlo.'
        ]
    },
    {
        id: 'short-q3',
        question: '¿Qué situación te resulta más frustrante en el trabajo?',
        answer: '',
        options: [
            'La indecisión y la falta de acción que retrasan los resultados.',
            'La negatividad y la falta de entusiasmo que apagan la energía del equipo.',
            'Los conflictos interpersonales y la falta de colaboración entre compañeros.',
            'Los errores por descuido y la falta de atención a los estándares de calidad.',
            'La monotonía y tener que hacer tareas repetitivas sin espacio para la creatividad.'
        ]
    },
    {
        id: 'short-q4',
        question: 'A la hora de comunicarte, ¿qué estilo prefieres?',
        answer: '',
        options: [
            'Ser directo, claro y ir al grano.',
            'Ser inspirador, optimista y contar historias para conectar.',
            'Ser un buen oyente, comprensivo y asegurarme de que todos participen.',
            'Ser preciso, basarme en datos y aportar información detallada.',
            'Ser curioso, hacer muchas preguntas y explorar diferentes puntos de vista.'
        ]
    },
    {
        id: 'short-q5',
        question: '¿Qué es lo que más valoras en un entorno laboral?',
        answer: '',
        options: [
            'La oportunidad de liderar, competir y conseguir resultados tangibles.',
            'Un ambiente social, dinámico y donde se reconozca mi contribución.',
            'Un equipo estable, seguro y donde haya un fuerte sentido de comunidad.',
            'Procesos claros, predictibilidad y la oportunidad de hacer un trabajo de alta calidad.',
            'La libertad para experimentar, aprender cosas nuevas y no sentirme limitado por las reglas.'
        ]
    }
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
    {
      id: 'enneagram-q5',
      question: 'Ante un nuevo proyecto, ¿prefieres tener un plan detallado antes de empezar o lanzarte a la acción y ajustar sobre la marcha?',
      answer: '',
    },
    {
      id: 'enneagram-q6',
      question: 'En un equipo, ¿disfrutas más convenciendo a los demás y generando entusiasmo o asegurándote de que todos se sientan cómodos y en armonía?',
      answer: '',
    },
    {
      id: 'enneagram-q7',
      question: '¿Qué es peor para ti: cometer un error por no haberlo revisado todo o perder una oportunidad por no haber actuado con rapidez?',
      answer: '',
    },
    {
      id: 'enneagram-q8',
      question: 'Cuando te enfrentas a un conflicto, ¿tiendes a abordarlo directamente para resolverlo o prefieres evitar la confrontación para mantener la paz?',
      answer: '',
    },
  ];

export const PREDEFINED_QUESTIONS = LONG_FORM_QUESTIONS;
