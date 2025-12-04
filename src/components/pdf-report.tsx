'use client';

import { AnalyzeCandidatePersonaOutput } from "@/lib/types";

interface PdfReportProps {
    result: AnalyzeCandidatePersonaOutput | null;
    candidateName: string;
    jobPosition: string;
}

export function PdfReport({ result, candidateName, jobPosition }: PdfReportProps) {
    if (!result) return null;

    return (
        <div id="pdf-report" className="p-8">
            <header className="text-center border-b pb-4 mb-8">
                <h1 className="text-4xl font-bold">Informe Confidencial de Candidato</h1>
                <h2 className="text-2xl mt-2">{candidateName}</h2>
                <p className="text-lg text-gray-600">Puesto: {jobPosition}</p>
            </header>

            <section className="section">
                <h3 className="text-2xl font-semibold mb-4">Veredicto Final</h3>
                <div className="verdict">
                    <p className="text-lg">{result.verdict}</p>
                </div>
            </section>
            
            <section className="section">
                <h3 className="text-2xl font-semibold mb-4">Resumen de Personalidad</h3>
                <p>{result.summary}</p>
            </section>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <section className="section">
                    <h3 className="text-2xl font-semibold mb-4">Análisis Eneagrama</h3>
                    <p className="text-xl font-bold mb-2">{result.enneagramType}</p>
                    <p>{result.enneagramExplanation}</p>
                </section>
                
                <section className="section">
                    <h3 className="text-2xl font-semibold mb-4">Análisis DISC</h3>
                     <div>
                        <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Principal</p>
                        <p className="text-xl font-bold capitalize mb-2">{result.discColor}</p>
                        <p>{result.discExplanation}</p>
                    </div>
                    {result.secondaryDiscColor && (
                         <div style={{ marginTop: '1rem' }}>
                            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Secundario</p>
                            <p className="text-lg font-bold capitalize mb-2">{result.secondaryDiscColor}</p>
                            <p>{result.secondaryDiscExplanation}</p>
                        </div>
                    )}
                </section>
            </div>

            <footer className="text-center text-sm text-gray-500 mt-8 pt-4 border-t">
                <p>Generado por Interview Ace el {new Date().toLocaleDateString('es-ES')}</p>
                <p>Este informe es confidencial y para uso interno exclusivo.</p>
            </footer>
        </div>
    );
}
