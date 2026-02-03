import axiosInstance from "@/utils/axiosInstance";

export interface User {
    id: number;
    name: string;
    email: string;
    password?: string;
    role: string;
    status: string;
    departement: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateUserData {
    name: string;
    email: string;
    password: string;
    role: string;
    departement: string;
}

export interface UpdateUserData {
    name?: string;
    email?: string;
    password?: string;
    role?: string;
    status?: string;
    departement?: string;
}

export const userService = {
    /**
     * Récupérer tous les utilisateurs
     */
    getAll: async (): Promise<User[]> => {
        const response = await axiosInstance.get<User[]>("/users");
        return response.data;
    },

    /**
     * Récupérer un utilisateur par ID
     */
    getById: async (id: number): Promise<User> => {
        const response = await axiosInstance.get<User>(`/users/${id}`);
        return response.data;
    },

    /**
     * Créer un utilisateur
     */
    create: async (data: CreateUserData): Promise<{ message: string; user: User }> => {
        const response = await axiosInstance.post("/users", data);
        return response.data;
    },

    /**
     * Mettre à jour un utilisateur
     */
    update: async (id: number, data: UpdateUserData): Promise<{ message: string; user: User }> => {
        const response = await axiosInstance.put(`/users/${id}`, data);
        return response.data;
    },

    /**
     * Supprimer un utilisateur
     */
    delete: async (id: number): Promise<{ message: string }> => {
        const response = await axiosInstance.delete(`/users/${id}`);
        return response.data;
    },
};
