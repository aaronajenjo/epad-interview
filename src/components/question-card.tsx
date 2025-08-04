import type { Question } from '@/lib/types';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';
import { ChevronsUpDown } from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';

export function QuestionCard({ question }: { question: Question }) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-4">
        <p className="font-medium text-base">{question.question}</p>
      </CardHeader>
      {question.details && (
        <CardContent>
          <Collapsible>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="text-sm text-muted-foreground">
                <ChevronsUpDown className="mr-2 h-4 w-4" />
                Mostrar/Ocultar solución
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="prose prose-sm dark:prose-invert mt-4 text-sm text-muted-foreground border-l-2 border-primary pl-4">
              {question.details}
            </CollapsibleContent>
          </Collapsible>
        </CardContent>
      )}
    </Card>
  );
}
