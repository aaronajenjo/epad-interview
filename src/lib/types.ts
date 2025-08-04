import type { LucideIcon } from 'lucide-react';

export type QuestionCategory =
  | 'General'
  | 'Becario'
  | 'Junior'
  | 'Senior'
  | 'A Pillar'
  | 'Frontend'
  | 'Backend'
  | 'Bases de datos'
  | 'Docker'
  | 'Cloud'
  | 'Testing';

export interface Question {
  id: string;
  category: QuestionCategory;
  question: string;
  subCategory?: string;
  details?: React.ReactNode;
}

export interface CategoryInfo {
  name: QuestionCategory;
  icon: LucideIcon;
}
