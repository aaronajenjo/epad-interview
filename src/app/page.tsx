import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AiAnalysis } from '@/components/ai-analysis';
import { QuestionBank } from '@/components/question-bank';
import { Bot } from 'lucide-react';

export default function Home() {
  return (
    <main className="container mx-auto p-4 md:p-8">
      <header className="text-center mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Interview Ace
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Tu asistente IA para entrevistas técnicas.
        </p>
      </header>

      <Tabs defaultValue="questions" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="questions">Banco de Preguntas</TabsTrigger>
          <TabsTrigger value="analysis">
            <Bot className="mr-2 h-4 w-4" />
            Análisis con IA
          </TabsTrigger>
        </TabsList>
        <TabsContent value="questions" className="mt-6">
          <QuestionBank />
        </TabsContent>
        <TabsContent value="analysis" className="mt-6">
          <AiAnalysis />
        </TabsContent>
      </Tabs>
    </main>
  );
}
