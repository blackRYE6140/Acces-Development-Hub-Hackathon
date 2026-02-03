import axiosInstance from "@/utils/axiosInstance";

export interface Fournisseur {
    id: number;
    nom: string;
    email: string;
    telephone?: string;
    adresse?: string;
    ville?: string;
    codePostal?: string;
    pays: string;
    siret?: string;
    statut: "actif" | "inactif" | "suspendu";
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateFournisseurData {
    nom: string;
    email: string;
    telephone?: string;
    adresse?: string;
    ville?: string;
    codePostal?: string;
    pays?: string;
    siret?: string;
}

export interface UpdateFournisseurData {
    nom?: string;
    email?: string;
    telephone?: string;
    adresse?: string;
    ville?: string;
    codePostal?: string;
    pays?: string;
    siret?: string;
    statut?: "actif" | "inactif" | "suspendu";
}

export const fournisseurService = {
    /**
     * Récupérer tous les fournisseurs
     */
    getAll: async (): Promise<Fournisseur[]> => {
        const response = await axiosInstance.get<Fournisseur[]>("/fournisseurs");
        return response.data;
    },

    /**
     * Récupérer un fournisseur par ID
     */
    getById: async (id: number): Promise<Fournisseur> => {
        const response = await axiosInstance.get<Fournisseur>(`/fournisseurs/${id}`);
        return response.data;
    },

    /**
     * Créer un fournisseur
     */
    create: async (data: CreateFournisseurData): Promise<{ message: string; fournisseur: Fournisseur }> => {
        const response = await axiosInstance.post("/fournisseurs", data);
        return response.data;
    },

    /**
     * Mettre à jour un fournisseur
     */
    update: async (id: number, data: UpdateFournisseurData): Promise<{ message: string; fournisseur: Fournisseur }> => {
        const response = await axiosInstance.put(`/fournisseurs/${id}`, data);
        return response.data;
    },

    /**
     * Supprimer un fournisseur
     */
    delete: async (id: number): Promise<{ message: string }> => {
        const response = await axiosInstance.delete(`/fournisseurs/${id}`);
        return response.data;
    },
};
