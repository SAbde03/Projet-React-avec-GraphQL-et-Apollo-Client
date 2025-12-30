import React from 'react';
import { useQuery } from '@apollo/client/react';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CompteList = () => {
    const { loading, error, data } = useQuery(GET_ALL_COMPTES);

    if (loading) return <p>Chargement...</p>;
    if (error) return <p>Erreur: {error.message}</p>;

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                Liste des Comptes
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.allComptes.map((compte) => (
                    <div key={compte.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow p-5 relative overflow-hidden group">
                        <div className={`absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity ${compte.type === 'EPARGNE' ? 'text-emerald-500' : 'text-indigo-500'}`}>
                            <svg className="w-24 h-24 transform translate-x-8 -translate-y-8" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                            </svg>
                        </div>

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${compte.type === 'EPARGNE' ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-100 text-indigo-800'
                                        }`}>
                                        {compte.type}
                                    </span>
                                    <h4 className="mt-2 text-2xl font-bold text-gray-900">
                                        {compte.solde ? compte.solde.toLocaleString('fr-MA', { style: 'currency', currency: 'MAD' }) : '0.00 MAD'}
                                    </h4>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-50 flex justify-between text-xs text-gray-500">
                                <span>ID: <span className="font-mono text-gray-700">{compte.id.substring(0, 8)}...</span></span>
                                <span>{new Date(compte.dateCreation).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {data.allComptes.length === 0 && (
                <div className="text-center py-10 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                    <p className="text-gray-500">Aucun compte trouvé</p>
                </div>
            )}
        </div>
    );
};

export default CompteList;