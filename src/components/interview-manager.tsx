'use client';

import { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';
import type { InterviewEntry, AnalyzeCandidatePersonaOutput } from '@/lib/types';
import { LONG_FORM_QUESTIONS, SHORT_FORM_QUESTIONS } from '@/lib/types';
import { AiAnalysis, AnalysisResult } from '@/components/ai-analysis';
import { generateInterviewQuestions } from '@/ai/flows/generate-questions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { PlusCircle, Trash2, Loader2, Edit, Save, ChevronsUpDown, Sparkles, Wand2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { useToast } from '@/hooks/use-toast';


const formSchema = z.object({
  candidateName: z.string().min(1, 'El nombre del candidato no puede estar vacío.'),
  jobPosition: z.string().min(1, 'El puesto no puede estar vacío.'),
  observations: z.string().optional(),
  entries: z.array(
    z.object({
      id: z.string(),
      question: z.string().min(1, 'La pregunta no puede estar vacía.'),
      answer: z.string(),
    })
  ),
  predefinedEntries: z.array(
    z.object({
      id: z.string(),
      question: z.string(),
      answer: z.string(),
      options: z.array(z.string()).optional(),
    })
  ),
});

type FormType = 'long' | 'short';

export function InterviewManager() {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeCandidatePersonaOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isPredefinedOpen, setIsPredefinedOpen] = useState(false)
  const [formType, setFormType] = useState<FormType>('long');
  const { toast } = useToast();


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      candidateName: '',
      jobPosition: '',
      observations: '',
      entries: [],
      predefinedEntries: LONG_FORM_QUESTIONS,
    },
    mode: 'onChange',
  });
  
  useEffect(() => {
    handleTabChange(formType);
  }, []);

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'entries',
  });
  
  const { fields: predefinedFields, replace: replacePredefined } = useFieldArray({
    control: form.control,
    name: "predefinedEntries",
  });

  const handleAddEntry = () => {
    const newId = uuidv4();
    append({ id: newId, question: '', answer: '' });
    setAnalysisResult(null);
    setEditingId(newId);
  };

  const handleEdit = (id: string) => {
    if(editingId === id) {
        setEditingId(null);
    } else {
        setEditingId(id);
    }
  }

  const handleTabChange = (value: string) => {
    const newFormType = value as FormType;
    setFormType(newFormType);
    form.reset({
        ...form.getValues(),
        entries: [],
        predefinedEntries: newFormType === 'long' ? LONG_FORM_QUESTIONS : SHORT_FORM_QUESTIONS,
    });
  }
  
  const handleGenerateQuestions = async () => {
    const { jobPosition, observations } = form.getValues();
    if (!jobPosition) {
        toast({
            variant: 'destructive',
            title: 'Falta el puesto',
            description: 'Por favor, especifica el puesto para generar preguntas.',
        });
        return;
    }
    setIsGeneratingQuestions(true);
    try {
        const result = await generateInterviewQuestions({ jobPosition, observations });
        result.questions.forEach(question => {
            append({ id: uuidv4(), question, answer: '' });
        });
        toast({
            title: 'Preguntas generadas',
            description: 'Se han añadido 10 preguntas nuevas a la sección de Preguntas Abiertas.',
        });
    } catch (error) {
        console.error('Error generating questions:', error);
        toast({
            variant: 'destructive',
            title: 'Error al generar preguntas',
            description: 'No se pudieron generar las preguntas. Inténtalo de nuevo.',
        });
    } finally {
        setIsGeneratingQuestions(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Form {...form}>
        <form>
          <div className="space-y-8 mt-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Registro de Entrevista</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                       <FormField
                        control={form.control}
                        name="candidateName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nombre del Candidato</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Escribe el nombre..." />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <FormField
                        control={form.control}
                        name="jobPosition"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Puesto</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Escribe el puesto..." />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      </div>
                       <FormField
                        control={form.control}
                        name="observations"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Observaciones Generales</FormLabel>
                            <FormControl>
                              <Textarea {...field} placeholder="Añade aquí tus notas y observaciones generales sobre el candidato..." className="resize-y" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                  </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                  <CardTitle className="font-headline text-2xl">Preguntas Abiertas</CardTitle>
                  <CardDescription>Añade aquí las preguntas que realices y las respuestas o sensaciones que te transmita el candidato.</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="space-y-4">
                    {fields.map((field, index) => (
                      <div key={field.id} className="p-4 border rounded-lg space-y-4 relative bg-card pt-8">
                        <div className="absolute top-2 right-2 flex gap-2">
                           <Button variant="ghost" size="icon" onClick={() => handleEdit(field.id)} type="button">
                                {editingId === field.id ? <Save className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
                                <span className="sr-only">{editingId === field.id ? 'Guardar' : 'Editar'}</span>
                            </Button>
                          <Button variant="ghost" size="icon" onClick={() => remove(index)} type="button" className="text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Eliminar</span>
                          </Button>
                        </div>
                        <div className="space-y-2">
                          <FormField
                            control={form.control}
                            name={`entries.${index}.question`}
                            render={({ field: questionField }) => (
                              <FormItem>
                                <FormLabel>Pregunta</FormLabel>
                                <FormControl>
                                  <Textarea {...questionField} placeholder="Escribe la pregunta..." className="resize-y" disabled={editingId !== field.id} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name={`entries.${index}.answer`}
                            render={({ field: answerField }) => (
                              <FormItem>
                                <FormLabel>Respuesta / Sensaciones</FormLabel>
                                <FormControl>
                                  <Textarea {...answerField} placeholder="Escribe la respuesta del candidato o tus sensaciones..." className="resize-y" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button type="button" onClick={handleAddEntry} variant="outline" className="mt-6 w-full">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Añadir Pregunta y Respuesta Manualmente
                  </Button>
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Asistente de Preguntas IA</CardTitle>
                    <CardDescription>Genera preguntas personalizadas basadas en el puesto y tus observaciones. Las preguntas se añadirán a la sección de "Preguntas Abiertas".</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button type="button" onClick={handleGenerateQuestions} disabled={isGeneratingQuestions}>
                        {isGeneratingQuestions ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Wand2 className="mr-2 h-4 w-4" />
                        )}
                        Generar 10 Preguntas con IA
                    </Button>
                </CardContent>
            </Card>

            <Tabs value={formType} onValueChange={handleTabChange} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="long">Formulario Extenso</TabsTrigger>
                    <TabsTrigger value="short">Formulario Corto</TabsTrigger>
                </TabsList>
                <TabsContent value="long"></TabsContent>
                <TabsContent value="short"></TabsContent>
            </Tabs>

            <Collapsible open={isPredefinedOpen} onOpenChange={setIsPredefinedOpen}>
              <Card>
                  <CardHeader>
                      <CollapsibleTrigger asChild>
                          <button type="button" className="flex justify-between items-center w-full">
                              <CardTitle className="font-headline text-2xl">
                                Preguntas de Perfil (Eneagrama / DISC)
                              </CardTitle>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <span>{isPredefinedOpen ? "Ocultar" : "Mostrar"}</span>
                                  <ChevronsUpDown className="h-4 w-4" />
                              </div>
                          </button>
                      </CollapsibleTrigger>
                  </CardHeader>
                  <CollapsibleContent asChild>
                      <CardContent>
                          <div className="space-y-4">
                          {predefinedFields.map((field, index) => (
                              <div key={field.id} className="p-4 border rounded-lg space-y-2 bg-card">
                              <FormField
                                  control={form.control}
                                  name={`predefinedEntries.${index}.answer`}
                                  render={({ field: answerField }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel className='font-semibold'>{predefinedFields[index].question}</FormLabel>
                                        <FormControl>
                                            {formType === 'short' && field.options ? (
                                                <RadioGroup
                                                    onValueChange={answerField.onChange}
                                                    defaultValue={answerField.value}
                                                    className="flex flex-col space-y-2"
                                                >
                                                    {field.options.map((option, optionIdx) => (
                                                        <FormItem key={`${field.id}-option-${optionIdx}`} className="flex items-center space-x-3 space-y-0">
                                                            <FormControl>
                                                                <RadioGroupItem value={option} />
                                                            </FormControl>
                                                            <FormLabel className="font-normal">{option}</FormLabel>
                                                        </FormItem>
                                                    ))}
                                                </RadioGroup>
                                            ) : (
                                                <Textarea {...answerField} placeholder="Añade la respuesta o tus sensaciones..." className="resize-y mt-2" />
                                            )}
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                  )}
                              />
                              </div>
                          ))}
                          </div>
                      </CardContent>
                  </CollapsibleContent>
              </Card>
            </Collapsible>
          </div>
        </form>
      </Form>


      {isLoading ? (
         <div className="flex justify-center items-center mt-8 p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">Analizando...</p>
        </div>
      ) : (
        <AnalysisResult 
            result={analysisResult} 
            candidateName={form.getValues().candidateName} 
            jobPosition={form.getValues().jobPosition} 
        />
      )}

      {!isLoading && (
        <AiAnalysis
          entries={[...form.getValues().entries.filter(e => e.answer.trim() !== ''), ...form.getValues().predefinedEntries.filter(e => e.answer.trim() !== '')]}
          jobPosition={form.getValues().jobPosition}
          candidateName={form.getValues().candidateName}
          onAnalysisStart={() => {
            setIsLoading(true)
            setAnalysisResult(null)
          }}
          onAnalysisComplete={(result) => {
            setAnalysisResult(result)
            setIsLoading(false)
          }}
           onAnalysisError={() => setIsLoading(false)}
        />
      )}
    </div>
  );
}
