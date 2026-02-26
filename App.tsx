
import React, { useState, useCallback, useEffect } from 'react';
import type { BriefingData } from './types';
import { generateProposal } from './services/geminiService';
import { initGoogleClient, exportToSlides } from './services/slidesService';
import BriefingForm from './components/BriefingForm';
import ProposalDisplay from './components/ProposalDisplay';
import { LogoIcon } from './components/icons';

const App: React.FC = () => {
    const [briefingData, setBriefingData] = useState<BriefingData>({
        clientName: 'Marca Ejemplo S.A.',
        clientType: 'Marca',
        category: 'Tecnología y Electrónica',
        country: 'México',
        retailers: ['Mercado Libre Ads', 'Amazon'],
        objective: 'Aumentar ventas',
        budget: 50000,
        keyDates: 'Q4 2024 (Buen Fin, Navidad)',
        contactRole: 'Decisor Estratégico',
        maturityLevel: 'Medio',
    });
    const [proposal, setProposal] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isFormExpanded, setIsFormExpanded] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // State for Google Slides integration
    const [isSlidesReady, setIsSlidesReady] = useState(false);
    const [isCreatingSlides, setIsCreatingSlides] = useState(false);
    const [slidesUrl, setSlidesUrl] = useState<string | null>(null);
    const [slidesError, setSlidesError] = useState<string | null>(null);
    
    useEffect(() => {
        initGoogleClient(
            () => setIsSlidesReady(true),
            (msg) => {
                console.warn(msg);
                setSlidesError(`Error de configuración: ${msg} La exportación a Slides no funcionará.`);
            }
        );
    }, []);


    const handleFormChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setBriefingData(prev => ({ ...prev, [name]: value as any }));
    }, []);

    const handleCheckboxChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const { value, checked } = e.target;
        setBriefingData(prev => {
            const retailers = checked
                ? [...prev.retailers, value]
                : prev.retailers.filter(r => r !== value);
            return { ...prev, retailers: retailers as BriefingData['retailers'] };
        });
    }, []);

    const handleBudgetChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setBriefingData(prev => ({
            ...prev,
            budget: value === '' ? 0 : parseInt(value, 10)
        }));
    }, []);

    // FIX: Wrapped handleSubmit in useCallback to memoize the function and correctly capture dependencies from the component's scope.
    // This resolves scoping issues that could lead to "Cannot find name" errors and improves performance by preventing unnecessary re-renders of child components.
    const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setSlidesUrl(null);
        setSlidesError(null);
        setIsLoading(true);
        setProposal('');
        try {
            const result = await generateProposal(briefingData);
            setProposal(result);
            setIsFormExpanded(false); // Collapse form after successful generation
        } catch (err) {
            setError('Hubo un error al generar la propuesta. Por favor, intente nuevamente.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [briefingData]);

    // FIX: Wrapped handleSendToSlides in useCallback to memoize the function and correctly capture dependencies from the component's scope.
    // This resolves scoping issues that could lead to "Cannot find name" errors and improves performance.
    const handleSendToSlides = useCallback(async () => {
        if (!proposal || !isSlidesReady) return;

        setIsCreatingSlides(true);
        setSlidesUrl(null);
        setSlidesError(null);

        try {
            const url = await exportToSlides(proposal, briefingData);
            setSlidesUrl(url);
        } catch (err: any) {
            console.error("Error creating Google Slides:", err);
            const errorMessage = err.result?.error?.message || err.message || 'No se pudo crear la presentación. Verifique que las cookies de terceros estén habilitadas en su navegador y vuelva a intentarlo.';
            setSlidesError(`Error: ${errorMessage}`);
        } finally {
            setIsCreatingSlides(false);
        }
    }, [proposal, isSlidesReady, briefingData]);


    return (
        <div className="min-h-screen bg-brand-light font-sans text-brand-dark">
            <header className="bg-white border-b border-gray-200 p-4 sticky top-0 z-20 shadow-sm">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="bg-brand-primary p-2 rounded-lg">
                            <LogoIcon className="h-8 w-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-brand-dark tracking-tight">Mediática</h1>
                            <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">Retail Media Strategy AI</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
                        <span className="hidden sm:inline">Impulsado por Gemini 3.1 Pro</span>
                        <div className="h-4 w-px bg-gray-200 hidden sm:block"></div>
                        <span className="text-brand-secondary">Latinoamérica</span>
                    </div>
                </div>
            </header>

            <main className="container mx-auto p-4 lg:p-8">
                <div className="flex flex-col gap-8">
                    <section className="w-full">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold text-brand-dark">Briefing del Proyecto</h2>
                            <button 
                                onClick={() => setIsFormExpanded(!isFormExpanded)}
                                className="text-sm font-medium text-brand-secondary hover:text-brand-primary transition-colors flex items-center gap-1"
                            >
                                {isFormExpanded ? 'Ocultar Configuración' : 'Mostrar Configuración'}
                                <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform ${isFormExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                        </div>
                        
                        {isFormExpanded && (
                            <BriefingForm
                                briefingData={briefingData}
                                onFormChange={handleFormChange}
                                onCheckboxChange={handleCheckboxChange}
                                onBudgetChange={handleBudgetChange}
                                onSubmit={handleSubmit}
                                isLoading={isLoading}
                            />
                        )}
                    </section>
                    
                    <section className="w-full">
                        <ProposalDisplay
                            proposal={proposal}
                            isLoading={isLoading}
                            error={error}
                            isSlidesReady={isSlidesReady}
                            isCreatingSlides={isCreatingSlides}
                            slidesUrl={slidesUrl}
                            slidesError={slidesError}
                            onSendToSlides={handleSendToSlides}
                        />
                    </section>
                </div>
            </main>
             <footer className="text-center p-4 text-gray-500 text-xs">
                <p>&copy; {new Date().getFullYear()} Retail Media Strategy Generator. Todos los derechos reservados.</p>
            </footer>
        </div>
    );
};

export default App;