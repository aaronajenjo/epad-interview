import type { CategoryInfo } from './types';
import {
  Wrench,
  GraduationCap,
  User,
  UserCog,
  Lightbulb,
  MonitorSmartphone,
  Server,
  Database,
  Archive,
  CloudCog,
  TestTube,
} from 'lucide-react';

export const CATEGORIES: CategoryInfo[] = [
  { name: 'General', icon: Wrench },
  { name: 'Becario', icon: GraduationCap },
  { name: 'Junior', icon: User },
  { name: 'Senior', icon: UserCog },
  { name: 'A Pillar', icon: Lightbulb },
  { name: 'Frontend', icon: MonitorSmartphone },
  { name: 'Backend', icon: Server },
  { name: 'Bases de datos', icon: Database },
  { name: 'Docker', icon: Archive },
  { name: 'Cloud', icon: CloudCog },
  { name: 'Testing', icon: TestTube },
];
