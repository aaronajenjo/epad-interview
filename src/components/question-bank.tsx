import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CATEGORIES } from '@/lib/constants';
import { questions } from '@/lib/questions.tsx';
import type { Question } from '@/lib/types';
import { QuestionCard } from './question-card';

export function QuestionBank() {
  const groupedQuestions = questions.reduce((acc, question) => {
    const category = question.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category]!.push(question);
    return acc;
  }, {} as Record<string, Question[]>);

  const subGroupedQuestions = (category: string) => {
    const questionsInCategory = groupedQuestions[category] || [];
    return questionsInCategory.reduce((acc, question) => {
      const subCategory = question.subCategory || 'General';
      if (!acc[subCategory]) {
        acc[subCategory] = [];
      }
      acc[subCategory]!.push(question);
      return acc;
    }, {} as Record<string, Question[]>);
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Guía de Entrevista</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
            <div>
                <h3 className="font-semibold text-foreground mb-2">INTRODUCCIÓN/CONTEXTO</h3>
                <ul className="list-disc pl-5 space-y-1">
                    <li>Resumir proyecto</li>
                    <li>Aplicación web/escritorio</li>
                    <li>¿Para qué sirve?</li>
                    <li>Situación: Empezando/mantenimiento/soporte</li>
                    <li>Resumir tecnologías (Visual Studio/Code, Oracle, SqlServer, etc.)</li>
                    <li>Metodologías (Scrum, Trabajo en equipo, TFS)</li>
                    <li>Repositorio (TFS/GIT)</li>
                    <li>Equipo (cuantos son, ambiente)</li>
                    <li>Responsabilidad (qué role tendrá el entrevistado)</li>
                </ul>
            </div>
             <div>
                <h3 className="font-semibold text-foreground mb-2">EXPERIENCIAS Y ESTUDIOS</h3>
                <p>Repasar el CV del candidato, enfocándose en su experiencia previa y su formación académica y complementaria.</p>
            </div>
        </CardContent>
      </Card>
      
      <Accordion type="multiple" className="w-full">
        {CATEGORIES.map(({ name, icon: Icon }) => {
          const categoryQuestions = subGroupedQuestions(name);
          const subCategories = Object.keys(categoryQuestions);
          if (!groupedQuestions[name]) return null;

          return (
            <AccordionItem value={name} key={name}>
              <AccordionTrigger className="text-lg hover:no-underline">
                <div className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-primary" />
                  <span className='font-headline text-xl'>{name}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4">
                {subCategories.map((subCategory) => (
                  <div key={subCategory} className="mb-6 last:mb-0">
                    {subCategories.length > 1 && (
                      <h3 className="font-headline text-lg text-muted-foreground mb-3 pl-2">
                        {subCategory}
                      </h3>
                    )}
                    <div className="space-y-4">
                      {categoryQuestions[subCategory]?.map((question) => (
                        <QuestionCard key={question.id} question={question} />
                      ))}
                    </div>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
