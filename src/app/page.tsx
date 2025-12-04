import { InterviewManager } from '@/components/interview-manager';

export default function Home() {
  return (
    <main className="container mx-auto p-4 md:p-8">
      <header className="text-center mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Interview Assistant
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Tu asistente IA para entrevistas técnicas.
        </p>
      </header>
      <InterviewManager />
    </main>
  );
}
