import type { LucideIcon } from 'lucide-react';

export interface InterviewEntry {
  id: string;
  question: string;
  answer: string;
}

export interface AnalyzeCandidatePersonaOutput {
  summary: string;
  enneagramType: string;
  discColor: string;
}
