
import type { BriefingData } from '../types';

// =================================================================================================
// IMPORTANTE: CONFIGURACIÓN REQUERIDA
// =================================================================================================
// Para que la exportación a Google Slides funcione, debes crear un proyecto en Google Cloud Platform,
// habilitar la API de Google Slides y crear credenciales de "ID de cliente de OAuth 2.0" para una
// "Aplicación web". Asegúrate de añadir el origen de JavaScript autorizado (la URL donde se
// ejecuta esta app). Luego, reemplaza el valor de abajo con tu ID de cliente.
// Documentación: https://developers.google.com/slides/api/quickstart/js
// =================================================================================================
const CLIENT_ID = 'YOUR_CLIENT_ID.apps.googleusercontent.com'; // <-- REEMPLAZA ESTO

const SCOPES = 'https://www.googleapis.com/auth/presentations';

declare global {
    interface Window {
        gapi: any;
        google: any;
        tokenClient: any;
    }
}

export const initGoogleClient = (onReady: () => void, onError: (msg: string) => void) => {
    let gapiInited = false;
    let gisInited = false;

    const checkReady = () => {
        if (gapiInited && gisInited) onReady();
    };
    
    const scriptGapi = document.createElement('script');
    scriptGapi.src = 'https://apis.google.com/js/api.js';
    scriptGapi.async = true;
    scriptGapi.defer = true;
    scriptGapi.onload = () => {
        window.gapi.load('client', () => {
            if (!process.env.API_KEY) {
                return onError("La API Key de Google no está configurada en las variables de entorno.");
            }
            window.gapi.client.init({
                apiKey: process.env.API_KEY,
                discoveryDocs: ['https://slides.googleapis.com/$discovery/rest?version=v1'],
            }).then(() => { 
                gapiInited = true; 
                checkReady(); 
            }).catch((err: any) => {
                onError(`Error al inicializar GAPI client: ${err.message}`);
            });
        });
    };
    document.body.appendChild(scriptGapi);

    const scriptGis = document.createElement('script');
    scriptGis.src = 'https://accounts.google.com/gsi/client';
    scriptGis.async = true;
    scriptGis.defer = true;
    scriptGis.onload = () => {
        if (!CLIENT_ID || CLIENT_ID.startsWith('YOUR_')) {
            return onError("El Client ID de Google no está configurado en services/slidesService.ts.");
        }
        try {
            window.tokenClient = window.google.accounts.oauth2.initTokenClient({
                client_id: CLIENT_ID, 
                scope: SCOPES, 
                callback: '',
            });
            gisInited = true;
            checkReady();
        } catch (err: any) {
            onError(`Error al inicializar Google Identity Services: ${err.message}`);
        }
    };
    document.body.appendChild(scriptGis);
};


const ensureToken = (): Promise<void> => new Promise((resolve, reject) => {
    if (!window.tokenClient) {
        return reject(new Error("El cliente de autenticación de Google no está inicializado."));
    }
    if (window.gapi.client.getToken() === null) {
        window.tokenClient.callback = (resp: any) => {
            if (resp.error !== undefined) {
                 reject(resp);
            } else {
                 resolve();
            }
        };
        window.tokenClient.requestAccessToken({ prompt: 'consent' });
    } else {
        resolve();
    }
});

const cleanMarkdown = (text: string) => text.replace(/###\s*BLOQUE\s*\d+:\s*.*?🎯|🚀|📱|🛒|📦|\*+/g, '').trim();

const formatProposalForSlides = (proposal: string, briefing: BriefingData): string => {
    let formattedText = `SLIDE 1: PORTADA\n`;
    formattedText += `Título: Estrategia de Retail Media para ${briefing.clientName}\n`;
    formattedText += `Subtítulo: Objetivo: ${briefing.objective} - ${briefing.country}\n\n`;
    formattedText += `--------------------------------------\n\n`;

    const bloques = proposal.split(/###\s*BLOQUE\s*\d:/);

    if(bloques[1]) {
        formattedText += `SLIDE 2: CONTEXTO Y PROPUESTA\n`;
        formattedText += `Título: Contexto y Propuesta\n\n`;
        formattedText += `Cuerpo:\n${cleanMarkdown(bloques[1])}\n\n`;
        formattedText += `--------------------------------------\n\n`;
    }
    if(bloques[2]) {
        formattedText += `SLIDE 3: ARGUMENTO ESTRATÉGICO\n`;
        formattedText += `Título: Racional de la Estrategia\n\n`;
        formattedText += `Cuerpo:\n${cleanMarkdown(bloques[2])}\n\n`;
        formattedText += `--------------------------------------\n\n`;
    }
    if(bloques[3]) {
        const retailers = bloques[3].split('- **Nombre del Retailer**').filter(r => r.trim());
        retailers.forEach((retailerInfo, index) => {
             const nombre = cleanMarkdown(retailerInfo.split('\n')[0]);
             formattedText += `SLIDE ${4+index}: ANÁLISIS - ${nombre}\n`;
             formattedText += `Título: Análisis: ${nombre}\n\n`;
             formattedText += `Cuerpo:\n${cleanMarkdown(retailerInfo)}\n\n`;
             formattedText += `--------------------------------------\n\n`;
        });
    }

    return formattedText;
}


export const exportToSlides = async (proposal: string, briefingData: BriefingData): Promise<string> => {
    await ensureToken();

    const presentation = await window.gapi.client.slides.presentations.create({
        title: `Propuesta Estratégica - ${briefingData.clientName}`
    });
    
    const presentationId = presentation.result.presentationId;
    const pageObjectId = presentation.result.slides[0].objectId;
    const notesPageObjectId = presentation.result.slides[0].slideProperties.notesPage.objectId;
    
    const notesPage = await window.gapi.client.slides.presentations.pages.get({
        presentationId, pageObjectId: notesPageObjectId
    });

    const notesBodyObjectId = notesPage.result.pageElements.find(
        (el: any) => el.shape?.placeholder?.type === 'BODY'
    )?.objectId;

    if (!notesBodyObjectId) {
        throw new Error('No se pudo encontrar el cuadro de texto de las notas del orador.');
    }

    const formattedContent = formatProposalForSlides(proposal, briefingData);
    const titleText = "Propuesta de Estrategia\n\n(El contenido completo y estructurado por diapositiva se encuentra en estas 'Notas del Orador'.\nCopia y pega el contenido en nuevas diapositivas.)";

    await window.gapi.client.slides.presentations.batchUpdate({
        presentationId,
        requests: [
            { insertText: { objectId: notesBodyObjectId, text: formattedContent } },
            { insertText: { objectId: pageObjectId, text: titleText, placeholderType: 'TITLE' } }
        ]
    });

    return presentation.result.presentationViewUrl;
};
