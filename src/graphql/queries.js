import { gql } from '@apollo/client';

export const GET_ALL_COMPTES = gql`
    query GetAllComptes {
        allComptes {
            id
            solde
            dateCreation
            type
        }
    }
`;

export const GET_ALL_TRANSACTIONS = gql`
    query GetAllTransactions {
        allTransactions {
            id
            montant
            date
            type
            compte {
                id
            }
        }
    }
`;