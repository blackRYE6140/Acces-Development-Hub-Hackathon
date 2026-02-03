import axiosInstance from "@/utils/axiosInstance";

export interface Demande {
    id: number;
    titre: string;
    description?: string;
    quantite: number;
    unite: string;
    priorite: "basse" | "moyenne" | "haute" | "urgente";
    statut: "en_attente" | "approuvee" | "refusee" | "en_cours" | "terminee";
    categorie?: string;
    userId: number;
    user?: {
        id: number;
        name: string;
        email: string;
        departement: string;
    };
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateDemandeData {
    titre: string;
    description?: string;
    quantite?: number;
    unite?: string;
    priorite?: "basse" | "moyenne" | "haute" | "urgente";
    categorie?: string;
    userId: number;
}

export interface UpdateDemandeData {
    titre?: string;
    description?: string;
    quantite?: number;
    unite?: string;
    priorite?: "basse" | "moyenne" | "haute" | "urgente";
    statut?: "en_attente" | "approuvee" | "refusee" | "en_cours" | "terminee";
    categorie?: string;
}

export const demandeService = {
    /**
     * Récupérer toutes les demandes
     */
    getAll: async (): Promise<Demande[]> => {
        const response = await axiosInstance.get<Demande[]>("/demandes");
        return response.data;
    },

    /**
     * Récupérer une demande par ID
     */
    getById: async (id: number): Promise<Demande> => {
        const response = await axiosInstance.get<Demande>(`/demandes/${id}`);
        return response.data;
    },

    /**
     * Récupérer les demandes d'un utilisateur
     */
    getByUser: async (userId: number): Promise<Demande[]> => {
        const response = await axiosInstance.get<Demande[]>(`/demandes/user/${userId}`);
        return response.data;
    },

    /**
     * Créer une demande
     */
    create: async (data: CreateDemandeData): Promise<{ message: string; demande: Demande }> => {
        const response = await axiosInstance.post("/demandes", data);
        return response.data;
    },

    /**
     * Mettre à jour une demande
     */
    update: async (id: number, data: UpdateDemandeData): Promise<{ message: string; demande: Demande }> => {
        const response = await axiosInstance.put(`/demandes/${id}`, data);
        return response.data;
    },

    /**
     * Supprimer une demande
     */
    delete: async (id: number): Promise<{ message: string }> => {
        const response = await axiosInstance.delete(`/demandes/${id}`);
        return response.data;
    },
};
