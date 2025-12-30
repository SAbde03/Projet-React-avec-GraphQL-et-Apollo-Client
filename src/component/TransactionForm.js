import React, { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client/react';
import { GET_ALL_COMPTES } from '../graphql/queries';
import { ADD_TRANSACTION } from '../graphql/mutations';

const TransactionForm = () => {
    const [transaction, setTransaction] = useState({
        montant: '',
        type: 'DEPOT',
        compteId: ''
    });

    const { loading: loadingComptes, error: errorComptes, data: dataComptes } = useQuery(GET_ALL_COMPTES);
    const [addTransaction, { loading, error }] = useMutation(ADD_TRANSACTION);

    const checkMontant = (montant) => {
        return !isNaN(parseFloat(montant)) && isFinite(montant) && parseFloat(montant) > 0;
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!checkMontant(transaction.montant)) {
            alert("Montant invalide");
            return;
        }
        addTransaction({
            variables: {
                transaction: {
                    montant: parseFloat(transaction.montant),
                    montant: parseFloat(transaction.montant),
                    date: new Date().toLocaleDateString('fr-FR'),
                    type: transaction.type,
                    compteId: transaction.compteId
                }
            }
        }).then(() => {
            alert("Transaction ajoutée avec succès");
            setTransaction({ montant: '', type: 'DEPOT', compteId: '' });
        }).catch(err => {
            console.error(err);
        });
    };

    if (loadingComptes) return <p>Chargement des comptes...</p>;
    if (errorComptes) return <p>Erreur lors du chargement des comptes</p>;

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                Ajouter une Transaction
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="form-group">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Montant</label>
                    <div className="relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500 sm:text-sm">DH</span>
                        </div>
                        <input
                            type="number"
                            value={transaction.montant}
                            onChange={(e) => setTransaction({ ...transaction, montant: e.target.value })}
                            className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-12 sm:text-sm border-gray-300 rounded-lg py-2.5 bg-gray-50"
                            placeholder="0.00"
                            required
                        />
                    </div>
                </div>
                <div className="form-group">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Type de Transaction</label>
                    <select
                        value={transaction.type}
                        onChange={(e) => setTransaction({ ...transaction, type: e.target.value })}
                        className="block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg bg-gray-50"
                    >
                        <option value="DEPOT">Dépôt</option>
                        <option value="RETRAIT">Retrait</option>
                    </select>
                </div>
                <div className="form-group">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Compte Concerné</label>
                    <select
                        value={transaction.compteId}
                        onChange={(e) => setTransaction({ ...transaction, compteId: e.target.value })}
                        className="block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg bg-gray-50"
                        required
                    >
                        <option value="">Sélectionner un compte</option>
                        {dataComptes.allComptes.map(compte => (
                            <option key={compte.id} value={compte.id}>
                                {compte.id.substring(0, 8)}... - {compte.type} ({compte.solde} DH)
                            </option>
                        ))}
                    </select>
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? 'Traitement...' : 'Enregistrer la transaction'}
                </button>
                {error && (
                    <div className="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {error.message}
                    </div>
                )}
            </form>
        </div>
    );
};

export default TransactionForm;
