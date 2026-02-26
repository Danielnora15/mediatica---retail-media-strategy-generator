
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { PdfIcon, SlidesIcon } from './icons';

interface ProposalDisplayProps {
    proposal: string;
    isLoading: boolean;
    error: string | null;
    isSlidesReady: boolean;
    isCreatingSlides: boolean;
    slidesUrl: string | null;
    slidesError: string | null;
    onSendToSlides: () => void;
}

const ProposalDisplay: React.FC<ProposalDisplayProps> = ({ 
    proposal, 
    isLoading, 
    error, 
    isSlidesReady, 
    isCreatingSlides,
    slidesUrl,
    slidesError,
    onSendToSlides
}) => {
    
    const handleGeneratePdf = () => {
        const input = document.getElementById('proposal-content');
        if (input) {
            html2canvas(input, {
                scale: 2, // Higher scale for better resolution
                useCORS: true,
            }).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('p', 'mm', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = pdf.internal.pageSize.getHeight();
                const canvasWidth = canvas.width;
                const canvasHeight = canvas.height;
                const ratio = canvasWidth / canvasHeight;
                let imgWidth = pdfWidth - 20;
                let imgHeight = imgWidth / ratio;
                let heightLeft = imgHeight;
                let position = 10;

                pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
                heightLeft -= (pdfHeight - 20);

                while (heightLeft > 0) {
                    position = heightLeft - imgHeight + 10;
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
                    heightLeft -= (pdfHeight - 20);
                }
                
                pdf.save('propuesta-estrategica.pdf');
            });
        }
    };

    if (isLoading) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-brand-primary mb-4"></div>
                <h3 className="text-xl font-semibold text-brand-primary">Generando propuesta...</h3>
                <p className="text-gray-500 text-center mt-2">Nuestro consultor IA está analizando la información para crear una estrategia a tu medida.</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg shadow-lg" role="alert">
                <strong className="font-bold">¡Error!</strong>
                <span className="block sm:inline ml-2">{error}</span>
            </div>
        );
    }
    
    if (!proposal) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-lg text-center min-h-[400px] flex flex-col justify-center items-center">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-700">Tu propuesta aparecerá aquí</h3>
                <p className="text-gray-500 mt-2">Completa el formulario de la izquierda y presiona "Generar Propuesta" para comenzar.</p>
            </div>
        );
    }

    return (
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-gray-100 pb-6">
                <div>
                    <h2 className="text-2xl font-bold text-brand-dark">Propuesta Estratégica</h2>
                    <p className="text-sm text-gray-500 mt-1">Generada automáticamente basándose en tu briefing</p>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={handleGeneratePdf} className="flex items-center gap-2 text-sm font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 py-2.5 px-5 rounded-xl transition-all border border-gray-200">
                        <PdfIcon />
                        <span>Exportar PDF</span>
                    </button>
                    <button 
                        onClick={onSendToSlides} 
                        disabled={!isSlidesReady || isCreatingSlides}
                        className="flex items-center gap-2 text-sm font-semibold bg-brand-primary hover:bg-brand-dark text-white py-2.5 px-5 rounded-xl transition-all shadow-sm disabled:bg-gray-300 disabled:cursor-not-allowed"
                        title={!isSlidesReady ? "La API de Google Slides no está lista o configurada." : "Exportar a Google Slides"}
                    >
                        <SlidesIcon />
                        <span>{isCreatingSlides ? 'Creando...' : 'Enviar a Slides'}</span>
                    </button>
                </div>
            </div>
            
            {slidesError && (
                <div className="my-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
                    <strong className="font-bold">Error de Slides: </strong>
                    <span className="block sm:inline ml-2">{slidesError}</span>
                </div>
            )}
            {slidesUrl && (
                <div className="my-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg" role="alert">
                    <strong className="font-bold">¡Éxito! </strong>
                    <a href={slidesUrl} target="_blank" rel="noopener noreferrer" className="underline font-semibold ml-2">
                        Tu presentación ha sido creada. Haz clic aquí para verla.
                    </a>
                    <p className="text-sm mt-1">El contenido completo ha sido agregado a las notas del orador de la primera diapositiva para que puedas organizarlo fácilmente.</p>
                </div>
            )}

            <div id="proposal-content">
                <div className="prose prose-lg max-w-none">
                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                            h1: ({node, ...props}) => <h1 className="text-3xl font-extrabold my-4 text-brand-primary border-b-2 pb-2 border-brand-secondary" {...props} />,
                            h2: ({node, ...props}) => <h2 className="text-2xl font-bold my-4 text-brand-dark" {...props} />,
                            h3: ({node, ...props}) => <h3 className="text-xl font-semibold my-3 text-brand-primary" {...props} />,
                            p: ({node, ...props}) => <p className="my-4 leading-relaxed text-gray-700" {...props} />,
                            ul: ({node, ...props}) => <ul className="list-disc list-inside my-4 pl-4 space-y-2" {...props} />,
                            li: ({node, ...props}) => <li className="text-gray-700" {...props} />,
                            strong: ({node, ...props}) => <strong className="font-bold text-brand-dark" {...props} />,
                            em: ({node, ...props}) => <em className="text-gray-600" {...props} />,
                            table: ({node, ...props}) => <div className="overflow-x-auto my-6"><table className="w-full text-sm text-left text-gray-500" {...props} /></div>,
                            thead: ({node, ...props}) => <thead className="text-xs text-gray-700 uppercase bg-gray-100" {...props} />,
                            th: ({node, ...props}) => <th scope="col" className="px-6 py-3" {...props} />,
                            tbody: ({node, ...props}) => <tbody className="bg-white divide-y divide-gray-200" {...props} />,
                            tr: ({node, ...props}) => <tr className="border-b" {...props} />,
                            td: ({node, ...props}) => <td className="px-6 py-4" {...props} />,
                        }}
                    >
                        {proposal}
                    </ReactMarkdown>
                </div>
            </div>
        </div>
    );
};

export default ProposalDisplay;
