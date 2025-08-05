'use client';

import { useState } from 'react';
import { analyzeCandidatePersona } from '@/ai/flows/analyze-candidate-persona';
import type { AnalyzeCandidatePersonaOutput, InterviewEntry } from '@/lib/types';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Palette, Fingerprint } from 'lucide-react';

interface AiAnalysisProps {
  entries: InterviewEntry[];
  onAnalysisStart: () => void;
  onAnalysisComplete: (result: AnalyzeCandidatePersonaOutput) => void;
  onAnalysisError: () => void;
}

export function AiAnalysis({ entries, onAnalysisStart, onAnalysisComplete, onAnalysisError }: AiAnalysisProps) {
  const { toast } = useToast();

  const handleAnalyze = async () => {
    const filledEntries = entries.filter(entry => entry.answer.trim() !== '');

    if (filledEntries.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No hay respuestas',
        description: 'Por favor, añade al menos una respuesta antes de analizar.',
      });
      return;
    }

    onAnalysisStart();
    try {
      // The observations will be handled by the parent component and passed in the `entries`
      const result = await analyzeCandidatePersona({ entries: filledEntries });
      onAnalysisComplete(result);
    } catch (error) {
      console.error('Error analyzing persona:', error);
      toast({
        variant: 'destructive',
        title: 'Error en el análisis',
        description: 'No se pudo completar el análisis. Por favor, inténtalo de nuevo.',
      });
      onAnalysisError();
    }
  };

  return (
      <div className="text-center mt-8">
        <Button onClick={handleAnalyze} size="lg">
          <Sparkles className="mr-2 h-5 w-5" />
          Analizar Personalidad con IA
        </Button>
      </div>
  );
}

export function AnalysisResult({ result }: { result: AnalyzeCandidatePersonaOutput | null }) {
    if (!result) return null;

    return (
        <div className="mt-8 space-y-6">
            <h2 className="font-headline text-3xl text-center">Resultados del Análisis</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-headline">
                <Fingerprint className="text-primary"/>
                Resumen del Candidato
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{result.summary}</p>
            </CardContent>
          </Card>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl font-headline">
                  <Palette className="text-primary"/>
                  Tipo de Eneagrama
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-accent">{result.enneagramType}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl font-headline">
                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/><path d="M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0"/></svg>
                  Color DISC
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-accent capitalize">{result.discColor}</p>
              </CardContent>
            </Card>
          </div>
        </div>
    )
}
