import axiosInstance from "@/utils/axiosInstance";

export interface Commande {
    id: number;
    reference: string;
    demandeId?: number;
    fournisseurId: number;
    userId: number;
    montant: number;
    statut: "en_attente" | "validee" | "en_cours" | "livree" | "annulee";
    dateCommande: string;
    dateLivraisonPrevue?: string;
    dateLivraisonReelle?: string;
    notes?: string;
    user?: {
        id: number;
        name: string;
        email: string;
    };
    demande?: {
        id: number;
        titre: string;
    };
    fournisseur?: {
        id: number;
        nom: string;
        email: string;
    };
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateCommandeData {
    demandeId?: number;
    fournisseurId: number;
    userId: number;
    montant: number;
    dateLivraisonPrevue?: string;
    notes?: string;
}

export interface UpdateCommandeData {
    montant?: number;
    statut?: "en_attente" | "validee" | "en_cours" | "livree" | "annulee";
    dateLivraisonPrevue?: string;
    dateLivraisonReelle?: string;
    notes?: string;
}

export const commandeService = {
    /**
     * Récupérer toutes les commandes
     */
    getAll: async (): Promise<Commande[]> => {
        const response = await axiosInstance.get<Commande[]>("/commandes");
        return response.data;
    },

    /**
     * Récupérer une commande par ID
     */
    getById: async (id: number): Promise<Commande> => {
        const response = await axiosInstance.get<Commande>(`/commandes/${id}`);
        return response.data;
    },

    /**
     * Créer une commande
     */
    create: async (data: CreateCommandeData): Promise<{ message: string; commande: Commande }> => {
        const response = await axiosInstance.post("/commandes", data);
        return response.data;
    },

    /**
     * Mettre à jour une commande
     */
    update: async (id: number, data: UpdateCommandeData): Promise<{ message: string; commande: Commande }> => {
        const response = await axiosInstance.put(`/commandes/${id}`, data);
        return response.data;
    },

    /**
     * Annuler une commande
     */
    delete: async (id: number): Promise<{ message: string }> => {
        const response = await axiosInstance.delete(`/commandes/${id}`);
        return response.data;
    },
};
