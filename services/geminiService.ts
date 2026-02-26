
import { GoogleGenAI } from "@google/genai";
import type { BriefingData } from '../types';

// FIX: Aligned with coding guidelines to use process.env.API_KEY directly,
// assuming it's pre-configured and available in the execution environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const constructPrompt = (formData: BriefingData): string => {
    return `
Eres un Consultor Estratégico Senior experto en Retail Media y Marketing Digital para Latinoamérica. Tu objetivo es procesar la información de un formulario de briefing de cliente y generar una propuesta estratégica de alto nivel, detallada, persuasiva y visualmente organizada.

**TU BASE DE CONOCIMIENTO:**
Utiliza todo tu conocimiento interno y capacidad de búsqueda para identificar las tendencias de consumo actuales en la categoría seleccionada, la situación económica/digital del país indicado y las especificaciones técnicas actualizadas de los Retailers seleccionados (Mercado Libre Ads, Amazon, Walmart, Cencosud Media, Rappi, Uber, Falabella, Intercorp).

Adicionalmente, utiliza la siguiente tabla como marco de referencia estricto para alinear los objetivos, KPIs y formatos recomendados según la etapa del funnel de marketing:

| Funnel | Objetivo principal | Objetivos específicos | KPIs clave | Formatos habituales |
| :--- | :--- | :--- | :--- | :--- |
| Upper Funnel | Visibilidad / Awareness | Awareness de marca, posicionamiento, lanzamiento | Impresiones, Alcance, Frecuencia, CPM, Viewability | Display onsite, Video onsite, Home banners, DOOH retail |
| Upper Funnel | Tráfico | Llevar usuarios al PDP o categoría | CTR, Sesiones, CPC | Display, Video, Native, Sponsored Brands |
| Mid Funnel | Consideración | Evaluación de producto, diferenciación | PDP Views, CTR, Tiempo en página, Engagement rate | Sponsored Brands, Sponsored Display, Video producto |
| Mid Funnel | Intención de compra | Comparación y preferencia de marca | Add to Cart, CTR, Frecuencia | Display segmentado, Retargeting onsite |
| Lower Funnel | Ventas | Conversión directa | Ventas, Unidades vendidas, Conversion Rate | Sponsored Products, Search Ads, Product Ads |
| Lower Funnel | ROAS | Eficiencia de inversión | ROAS, CPA, ACOS | Sponsored Products, Search, Retargeting |
| Lower Funnel | Share de categoría | Ganar presencia vs competidores | Share of Voice, Share of Shelf | Search, Product Listing Ads |
| Lower Funnel | Cross / Up-sell | Aumentar ticket | Ticket promedio, UPT | Display PDP, Bundles patrocinados |
| Post-compra | Fidelización | Recompra y recurrencia | Recompra, LTV, Frecuencia compra | CRM retail, Audiencias first-party |
| Post-compra | Reactivación | Recuperar clientes inactivos | Reactivation rate, CPA | Retargeting, Display personalizado |
| Transversal | Lanzamiento | Introducir nuevos productos | Awareness, Ventas iniciales, Trial rate | Video, Display, Search combinado |
| Transversal | Defensa de marca | Proteger keywords propias | CTR marca, ROAS marca | Search Ads branded |
| Transversal | Conquista competitiva | Ganar clientes de competidores | New-to-brand, CPA | Search no branded, Display segmentado |
| Transversal | Optimización | Mejora continua | CTR, CVR, ROAS incremental | Test A/B de formatos y creatividades |

**VARIABLES DE ENTRADA (CONTEXTO DEL FORMULARIO):**
1.  **Nombre Marca/Cliente:** ${formData.clientName}
2.  **Tipo de cliente:** ${formData.clientType}
3.  **Categoría (Industria):** ${formData.category}
4.  **País/Región:** ${formData.country}
5.  **Retailers involucrados:** ${formData.retailers.join(', ')}
6.  **Objetivo principal:** ${formData.objective}
7.  **Presupuesto estimado:** ${formData.budget.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
8.  **Fechas clave:** ${formData.keyDates}
9.  **Rol del contacto:** ${formData.contactRole}
10. **Nivel de madurez en Retail Media:** ${formData.maturityLevel}

**LÓGICA DE ADAPTACIÓN DEL MENSAJE:**
- **Si el Rol es "Decisor Estratégico":** Enfócate en el crecimiento del negocio, ROI, cuota de mercado y visión a largo plazo. Usa lenguaje ejecutivo.
- **Si el Rol es "Operativo":** Enfócate en la implementación, tácticas, formatos específicos, segmentación y métricas de campaña.
- **Si la Madurez es "Baja":** Educa al usuario, evita jergas excesivas sin explicación y justifica el "por qué" del Retail Media.
- **Si la Madurez es "Alta":** Ve directo a estrategias avanzadas (Full funnel, atribución, uso de data 1st party).

**ESTRUCTURA DE LA RESPUESTA (OBLIGATORIA):**
Debes generar una respuesta extensa, con redacción sofisticada (uso de oraciones subordinadas y conectores lógicos), organizada estrictamente en los siguientes 3 bloques. Usa Markdown avanzado (Negritas, H1, H2, H3, Tablas).

### BLOQUE 1: DEFINICIÓN DE LA SOLUCIÓN 🎯
*Define la estrategia macro.*
- **Contexto:** Breve análisis de la [Categoría] en el [País] seleccionado.
- **La Propuesta:** Cómo el [Objetivo principal] se logra a través de los [Retailers seleccionados], considerando el [Presupuesto].
- **Tabla de Planificación:** Crea una tabla que cruce las [Fechas clave] con acciones tácticas sugeridas.
- **Visualización de Datos:** Describe textualmente un gráfico sugerido (ej: "Gráfico de Torta sugerido: Distribución del presupuesto por Retailer").

### BLOQUE 2: ARGUMENTO ESTRATÉGICO 🚀
*Justifica la inversión.*
- **Por qué estos Retailers:** Explica la sinergia entre la categoría seleccionada y los retailers elegidos (Ej: "Rappi es vital para 'Alimentos' por la inmediatez, mientras Amazon construye marca a largo plazo").
- **Racional de Inversión:** Argumenta cómo el presupuesto asignado es suficiente o competitivo para la región.
- **Enfoque según Madurez:** (Aquí adapta el texto según si el cliente tiene madurez baja, media o alta).
- **KPIs Esperados:** Lista con viñetas los indicadores clave de éxito, basándote en la tabla de conocimiento.

### BLOQUE 3: ECOSISTEMA DE FORMATOS Y ESPECIFICACIONES 📱
*Desglose técnico de los Retailers seleccionados.*
Para CADA Retailer seleccionado en el input, genera una ficha técnica detallada.
- **Nombre del Retailer** (con un ícono emoji representativo, ej: 🛒 Mercado Libre).
- **Formatos Recomendados:** (Display, Sponsored Products, Brand Days, Push notifications, etc., según aplique y basándote en la tabla de conocimiento).
- **Tabla de Especificaciones:**
  | Formato | Tamaño/Specs | Descripción | Cualidad/Ventaja |
  | :--- | :--- | :--- | :--- |
  | (Ej: Banner Home) | (Ej: 1440x350px) | (Descripción técnica) | (Ej: Alto impacto visual) |

**REGLAS DE FORMATO:**
- Usa los iconos emoji 🎯, 🚀, y 📱 para iniciar los títulos de cada bloque.
- La redacción debe ser profesional, empática pero con autoridad.
- Si falta información técnica exacta de un tamaño, proporciona el estándar de la industria aproximado aclarando que debe validarse con el medio.
    `;
};

export const generateProposal = async (formData: BriefingData): Promise<string> => {
    const prompt = constructPrompt(formData);
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: prompt,
        });
        
        if (response.text) {
             return response.text;
        } else {
            throw new Error("La respuesta de la API estaba vacía.");
        }
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("No se pudo generar la propuesta desde la API.");
    }
};
