'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';
import type { InterviewEntry, AnalyzeCandidatePersonaOutput } from '@/lib/types';
import { AiAnalysis, AnalysisResult } from '@/components/ai-analysis';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle, Trash2, Loader2, Edit, Save } from 'lucide-react';

const formSchema = z.object({
  candidateName: z.string().min(1, 'El nombre del candidato no puede estar vacío.'),
  jobPosition: z.string().min(1, 'El puesto no puede estar vacío.'),
  entries: z.array(
    z.object({
      id: z.string(),
      question: z.string().min(1, 'La pregunta no puede estar vacía.'),
      answer: z.string().min(1, 'La respuesta no puede estar vacía.'),
    })
  ),
});

export function InterviewManager() {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeCandidatePersonaOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      candidateName: '',
      jobPosition: '',
      entries: [],
    },
    mode: 'onChange',
  });

  const { fields, append, remove, update } = useFieldArray({
    control: form.control,
    name: 'entries',
  });

  const handleAddEntry = () => {
    append({ id: uuidv4(), question: '', answer: '' });
    setAnalysisResult(null);
  };

  const handleEdit = (id: string, index: number) => {
    if(editingId === id) {
        // 'Save' was clicked
        setEditingId(null);
    } else {
        setEditingId(id);
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Registro de Entrevista</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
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
              {fields.map((field, index) => (
                <div key={field.id} className="p-4 border rounded-lg space-y-4 relative bg-card pt-8">
                  <div className="absolute top-2 right-2 flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(field.id, index)}>
                      {editingId === field.id ? <Save className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
                      <span className="sr-only">{editingId === field.id ? 'Guardar' : 'Editar'}</span>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => remove(index)} className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Eliminar</span>
                    </Button>
                  </div>
                  <div className="space-y-2">
                     <FormField
                      control={form.control}
                      name={`entries.${index}.question`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pregunta</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Escribe la pregunta..." disabled={editingId !== field.id && editingId !== null} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name={`entries.${index}.answer`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Respuesta</FormLabel>
                          <FormControl>
                            <Textarea {...field} placeholder="Escribe la respuesta del candidato..." className="resize-y" disabled={editingId !== field.id && editingId !== null}/>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Form>

          <Button onClick={handleAddEntry} variant="outline" className="mt-6 w-full">
            <PlusCircle className="mr-2 h-4 w-4" />
            Añadir Pregunta y Respuesta
          </Button>
        </CardContent>
      </Card>

      {isLoading ? (
         <div className="flex justify-center items-center mt-8 p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">Analizando...</p>
        </div>
      ) : (
        <AnalysisResult result={analysisResult} />
      )}

      {!isLoading && (
        <AiAnalysis
          entries={form.getValues().entries}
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
