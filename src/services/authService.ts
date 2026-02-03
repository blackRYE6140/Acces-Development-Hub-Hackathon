import axiosInstance from "@/utils/axiosInstance";

export interface LoginData {
    email: string;
    password: string;
}

export interface RegisterData {
    name: string;
    email: string;
    password: string;
    departement: string;
}

export interface AuthResponse {
    token: string;
    user: {
        id: string;
        name: string;
        email: string;
        role: string;
        status: string;
        departement: string;
    };
}

export const authService = {
    /**
     * Connexion utilisateur
     */
    login: async (data: LoginData): Promise<AuthResponse> => {
        const response = await axiosInstance.post<AuthResponse>("/auth/login", data);
        return response.data;
    },

    /**
     * Inscription utilisateur
     */
    register: async (data: RegisterData): Promise<{ message: string }> => {
        const response = await axiosInstance.post("/auth/register", data);
        return response.data;
    },

    /**
     * Récupérer l'utilisateur courant depuis localStorage
     */
    getCurrentUser: () => {
        const user = localStorage.getItem("user");
        return user ? JSON.parse(user) : null;
    },

    /**
     * Récupérer le token depuis localStorage
     */
    getToken: () => {
        const token = localStorage.getItem("token");
        return token ? JSON.parse(token) : null;
    },

    /**
     * Déconnexion
     */
    logout: () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
    },
};
