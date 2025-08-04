'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { analyzeCandidatePersona } from '@/ai/flows/analyze-candidate-persona';
import type { AnalyzeCandidatePersonaOutput } from '@/ai/flows/analyze-candidate-persona';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Palette, Fingerprint } from 'lucide-react';

const formSchema = z.object({
  interviewTranscript: z
    .string()
    .min(50, { message: 'La transcripción debe tener al menos 50 caracteres.' }),
});

export function AiAnalysis() {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeCandidatePersonaOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      interviewTranscript: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await analyzeCandidatePersona(values);
      setAnalysisResult(result);
    } catch (error) {
      console.error('Error analyzing persona:', error);
      toast({
        variant: 'destructive',
        title: 'Error en el análisis',
        description: 'No se pudo completar el análisis. Por favor, inténtalo de nuevo.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <Sparkles className="text-primary" />
            Análisis de Personalidad con IA
          </CardTitle>
          <CardDescription>
            Pega la transcripción de la entrevista para generar un resumen de la personalidad del candidato,
            su tipo de Eneagrama y su color DISC.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent>
              <FormField
                control={form.control}
                name="interviewTranscript"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Transcripción de la entrevista</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Pega aquí la transcripción completa de la entrevista..."
                        className="min-h-[200px] resize-y"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analizando...
                  </>
                ) : (
                  'Analizar Personalidad'
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {analysisResult && (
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
              <p className="text-muted-foreground">{analysisResult.summary}</p>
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
                <p className="text-2xl font-bold text-accent">{analysisResult.enneagramType}</p>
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
                <p className="text-2xl font-bold text-accent">{analysisResult.discColor}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
