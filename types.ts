
export type ClientType = 'Marca' | 'Agencia';
export type Country = 'Argentina' | 'Bolivia' | 'Brasil' | 'Chile' | 'Colombia' | 'Costa Rica' | 'Cuba' | 'Ecuador' | 'El Salvador' | 'Guatemala' | 'Haití' | 'Honduras' | 'México' | 'Nicaragua' | 'Panamá' | 'Paraguay' | 'Perú' | 'Puerto Rico' | 'República Dominicana' | 'Uruguay' | 'Venezuela';
export type Retailer = 'Mercado Libre Ads' | 'Amazon' | 'Walmart' | 'Cencosud Media' | 'Rappi' | 'Uber' | 'Falabella' | 'Intercorp';
export type Objective = 'Aumentar ventas' | 'Lanzamiento de producto' | 'Generar awareness' | 'Incrementar cuota de mercado';
export type ContactRole = 'Decisor Estratégico' | 'Operativo';
export type MaturityLevel = 'Bajo' | 'Medio' | 'Alto';
export type Category = 
    'Alimentos y Bebidas' | 
    'Cuidado Personal' | 
    'Limpieza y Cuidado del Hogar' |
    'Salud y Bienestar' |
    'Moda e Indumentaria' |
    'Tecnología y Electrónica' |
    'Retail y Ecommerce' |
    'Finanzas y Seguros' |
    'Telecomunicaciones' |
    'Automotriz y Movilidad' |
    'Entretenimiento y Medios' |
    'Educación y Capacitación' |
    'Viajes y Turismo' |
    'Construcción, Hogar y Deco';

export interface BriefingData {
    clientName: string;
    clientType: ClientType;
    category: Category;
    country: Country;
    retailers: Retailer[];
    objective: Objective;
    budget: number;
    keyDates: string;
    contactRole: ContactRole;
    maturityLevel: MaturityLevel;
}
