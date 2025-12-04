'use client';

import { useState } from 'react';
import { analyzeCandidatePersona } from '@/ai/flows/analyze-candidate-persona';
import type { AnalyzeCandidatePersonaOutput, InterviewEntry } from '@/lib/types';
import { SHORT_FORM_QUESTIONS } from '@/lib/types';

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
import { Loader2, Sparkles, Palette, Fingerprint, FileDown, Briefcase } from 'lucide-react';
import { PdfReport } from './pdf-report';
import { Separator } from './ui/separator';

interface AiAnalysisProps {
  entries: InterviewEntry[];
  jobPosition: string;
  candidateName: string;
  onAnalysisStart: () => void;
  onAnalysisComplete: (result: AnalyzeCandidatePersonaOutput) => void;
  onAnalysisError: () => void;
}

export function AiAnalysis({ entries, jobPosition, candidateName, onAnalysisStart, onAnalysisComplete, onAnalysisError }: AiAnalysisProps) {
  const { toast } = useToast();

  const handleAnalyze = async () => {
    let filledEntries = entries.filter(entry => entry.answer.trim() !== '');

    // Check if the entry is from the short form questions and reformat it
    filledEntries = filledEntries.map(entry => {
        const shortQuestion = SHORT_FORM_QUESTIONS.find(q => q.id === entry.id);
        if (shortQuestion) {
             return {
                id: entry.id,
                question: shortQuestion.question,
                answer: entry.answer,
            };
        }
        return entry;
    });


    if (filledEntries.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No hay respuestas',
        description: 'Por favor, añade al menos una respuesta antes de analizar.',
      });
      return;
    }
    
    if (!jobPosition) {
        toast({
            variant: 'destructive',
            title: 'Falta el puesto',
            description: 'Por favor, especifica el puesto para el análisis.',
        });
        return;
    }

    onAnalysisStart();
    try {
      const result = await analyzeCandidatePersona({ entries: filledEntries, jobPosition });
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
      <div className="text-center my-8">
        <Button onClick={handleAnalyze} size="lg">
          <Sparkles className="mr-2 h-5 w-5" />
          Analizar Personalidad con IA
        </Button>
      </div>
  );
}

export function AnalysisResult({ result, candidateName, jobPosition }: { result: AnalyzeCandidatePersonaOutput | null; candidateName: string, jobPosition: string }) {
    if (!result) return null;

    const handlePrint = () => {
        const printWindow = window.open('', '_blank');
        if (printWindow) {
            const reportHtml = document.getElementById('pdf-report')?.innerHTML;
            if (reportHtml) {
                printWindow.document.write(`<html><head><title>Informe del Candidato</title>`);
                // Simple inline styles for printing
                printWindow.document.write(`
                    <style>
                        body { font-family: sans-serif; line-height: 1.6; }
                        h1, h2, h3 { color: #333; }
                        .section { border-bottom: 1px solid #eee; padding-bottom: 1rem; margin-bottom: 1rem; }
                        .verdict { background: #f2f2f2; padding: 1rem; border-left: 5px solid #cf052d; }
                    </style>
                `);
                printWindow.document.write('</head><body>');
                printWindow.document.write(reportHtml);
                printWindow.document.write('</body></html>');
                printWindow.document.close();
                printWindow.print();
            }
        }
    }

    return (
        <div className="mt-8 space-y-6">
            <div className='hidden'>
                <PdfReport result={result} candidateName={candidateName} jobPosition={jobPosition} />
            </div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="font-headline text-3xl">Resultados del Análisis</h2>
                <Button onClick={handlePrint} variant="outline">
                    <FileDown />
                    Exportar a PDF
                </Button>
            </div>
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
                  Análisis Eneagrama
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-2xl font-bold text-accent">{result.enneagramType}</p>
                <p className="text-muted-foreground">{result.enneagramExplanation}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl font-headline">
                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/><path d="M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0"/></svg>
                  Análisis DISC
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div>
                    <p className="text-sm font-medium text-muted-foreground">Principal</p>
                    <p className="text-2xl font-bold text-accent capitalize">{result.discColor}</p>
                    <p className="text-muted-foreground mt-2">{result.discExplanation}</p>
                </div>
                {result.secondaryDiscColor && (
                    <>
                        <Separator className="my-4" />
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Secundario</p>
                            <p className="text-xl font-bold text-accent capitalize">{result.secondaryDiscColor}</p>
                            <p className="text-muted-foreground mt-2">{result.secondaryDiscExplanation}</p>
                        </div>
                    </>
                )}
              </CardContent>
            </Card>
          </div>
            <Card className="border-l-4 border-primary">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl font-headline">
                        <Briefcase className="text-primary"/>
                        Veredicto Final
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{result.verdict}</p>
                </CardContent>
            </Card>
        </div>
    )
}
