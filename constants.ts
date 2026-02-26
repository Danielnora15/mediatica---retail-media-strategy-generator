
import type { ClientType, Country, Retailer, Objective, ContactRole, MaturityLevel, Category } from './types';

export const CLIENT_TYPES: ClientType[] = ['Marca', 'Agencia'];
// FIX: Removed .sort() from the array initialization. The .sort() method causes a TypeScript type error
// by returning a generic `string[]` which is not assignable to the specific `Country[]` type.
// The list of countries is already manually sorted.
export const COUNTRIES: Country[] = [
    'Argentina',
    'Bolivia',
    'Brasil',
    'Chile',
    'Colombia',
    'Costa Rica',
    'Cuba',
    'Ecuador',
    'El Salvador',
    'Guatemala',
    'Haití',
    'Honduras',
    'México',
    'Nicaragua',
    'Panamá',
    'Paraguay',
    'Perú',
    'Puerto Rico',
    'República Dominicana',
    'Uruguay',
    'Venezuela',
];
export const CATEGORIES: Category[] = [
    'Alimentos y Bebidas',
    'Cuidado Personal',
    'Limpieza y Cuidado del Hogar',
    'Salud y Bienestar',
    'Moda e Indumentaria',
    'Tecnología y Electrónica',
    'Retail y Ecommerce',
    'Finanzas y Seguros',
    'Telecomunicaciones',
    'Automotriz y Movilidad',
    'Entretenimiento y Medios',
    'Educación y Capacitación',
    'Viajes y Turismo',
    'Construcción, Hogar y Deco'
];
export const RETAILERS: Retailer[] = ['Mercado Libre Ads', 'Amazon', 'Walmart', 'Cencosud Media', 'Rappi', 'Uber', 'Falabella', 'Intercorp'];
export const OBJECTIVES: Objective[] = ['Aumentar ventas', 'Lanzamiento de producto', 'Generar awareness', 'Incrementar cuota de mercado'];
export const CONTACT_ROLES: ContactRole[] = ['Decisor Estratégico', 'Operativo'];
export const MATURITY_LEVELS: MaturityLevel[] = ['Bajo', 'Medio', 'Alto'];
