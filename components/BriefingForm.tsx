
import React from 'react';
import type { BriefingData } from '../types';
import { CLIENT_TYPES, COUNTRIES, RETAILERS, OBJECTIVES, CONTACT_ROLES, MATURITY_LEVELS, CATEGORIES } from '../constants';
import { LoadingSpinner } from './icons';

interface BriefingFormProps {
    briefingData: BriefingData;
    onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
    onCheckboxChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBudgetChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    isLoading: boolean;
}

const FormField: React.FC<{ label: string; children: React.ReactNode; htmlFor?: string }> = ({ label, children, htmlFor }) => (
    <div className="mb-4">
        <label htmlFor={htmlFor} className="block text-sm font-bold text-gray-700 mb-1">{label}</label>
        {children}
    </div>
);

const BriefingForm: React.FC<BriefingFormProps> = ({ briefingData, onFormChange, onCheckboxChange, onBudgetChange, onSubmit, isLoading }) => {
    return (
        <form onSubmit={onSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                <div>
                    <h2 className="text-xl font-bold text-brand-primary">Configuración del Briefing</h2>
                    <p className="text-sm text-gray-500">Define los parámetros de tu estrategia de Retail Media</p>
                </div>
                <button 
                    type="submit" 
                    disabled={isLoading || briefingData.retailers.length === 0} 
                    className="bg-brand-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-brand-dark transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {isLoading ? <><LoadingSpinner /> Generando...</> : 'Generar Propuesta'}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Column 1: Client Info */}
                <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b pb-1">1. Cliente</h3>
                    <FormField label="Tipo de Cliente" htmlFor="clientType">
                        <select id="clientType" name="clientType" value={briefingData.clientType} onChange={onFormChange} className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-secondary transition-all outline-none">
                            {CLIENT_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                        </select>
                    </FormField>
                    <FormField label="Nombre de la Marca" htmlFor="clientName">
                        <input type="text" id="clientName" name="clientName" value={briefingData.clientName} onChange={onFormChange} required maxLength={40} className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-secondary transition-all outline-none" />
                    </FormField>
                    <FormField label="Rol del Contacto" htmlFor="contactRole">
                        <select id="contactRole" name="contactRole" value={briefingData.contactRole} onChange={onFormChange} className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-secondary transition-all outline-none">
                            {CONTACT_ROLES.map(role => <option key={role} value={role}>{role}</option>)}
                        </select>
                    </FormField>
                </div>

                {/* Column 2: Context */}
                <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b pb-1">2. Contexto</h3>
                    <FormField label="Categoría" htmlFor="category">
                        <select id="category" name="category" value={briefingData.category} onChange={onFormChange} className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-secondary transition-all outline-none">
                            {CATEGORIES.map(category => <option key={category} value={category}>{category}</option>)}
                        </select>
                    </FormField>
                    <FormField label="País" htmlFor="country">
                        <select id="country" name="country" value={briefingData.country} onChange={onFormChange} className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-secondary transition-all outline-none">
                            {COUNTRIES.map(country => <option key={country} value={country}>{country}</option>)}
                        </select>
                    </FormField>
                    <FormField label="Nivel de Madurez" htmlFor="maturityLevel">
                        <select id="maturityLevel" name="maturityLevel" value={briefingData.maturityLevel} onChange={onFormChange} className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-secondary transition-all outline-none">
                            {MATURITY_LEVELS.map(level => <option key={level} value={level}>{level}</option>)}
                        </select>
                    </FormField>
                </div>

                {/* Column 3: Objectives */}
                <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b pb-1">3. Objetivos</h3>
                    <FormField label="Objetivo Principal" htmlFor="objective">
                        <select id="objective" name="objective" value={briefingData.objective} onChange={onFormChange} className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-secondary transition-all outline-none">
                            {OBJECTIVES.map(obj => <option key={obj} value={obj}>{obj}</option>)}
                        </select>
                    </FormField>
                    <FormField label="Presupuesto (USD)" htmlFor="budget">
                        <input type="number" id="budget" name="budget" value={briefingData.budget} onChange={onBudgetChange} required min="1" className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-secondary transition-all outline-none" />
                    </FormField>
                    <FormField label="Fechas Clave" htmlFor="keyDates">
                        <input type="text" id="keyDates" name="keyDates" value={briefingData.keyDates} onChange={onFormChange} required className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-secondary transition-all outline-none" />
                    </FormField>
                </div>

                {/* Column 4: Retailers */}
                <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b pb-1">4. Retailers</h3>
                    <div className="grid grid-cols-1 gap-2 max-h-[180px] overflow-y-auto p-2 border border-gray-100 rounded-lg bg-gray-50">
                        {RETAILERS.map(retailer => (
                            <label key={retailer} className="flex items-center space-x-2 text-sm cursor-pointer hover:text-brand-primary transition-colors">
                                <input 
                                    type="checkbox" 
                                    name="retailers" 
                                    value={retailer} 
                                    checked={briefingData.retailers.includes(retailer)} 
                                    onChange={onCheckboxChange} 
                                    className="h-4 w-4 rounded border-gray-300 text-brand-secondary focus:ring-brand-secondary cursor-pointer" 
                                />
                                <span>{retailer}</span>
                            </label>
                        ))}
                    </div>
                    {briefingData.retailers.length === 0 && (
                        <p className="text-[10px] text-red-500 italic">Selecciona al menos un retailer</p>
                    )}
                </div>
            </div>
        </form>
    );
};

export default BriefingForm;
