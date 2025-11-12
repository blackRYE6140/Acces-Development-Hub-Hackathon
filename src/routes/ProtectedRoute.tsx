import { type ReactNode } from "react"
import { Navigate } from "react-router-dom"
import { useAuth } from "../hooks/use-auth"

interface ProtectedRouteProps {
  children: ReactNode
  allowedRoles: string[] // Liste des rôles autorisés pour cette route
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, isAuthenticated, isLoading } = useAuth()


  // Afficher un écran de chargement pendant la vérification de l'authentification
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    )
  }

  // Rediriger vers la connexion si l'utilisateur n'est pas authentifié
  if (!isAuthenticated || !user) {
    return <Navigate to="/auth/login" replace />
  }

  // Vérifier si le rôle de l'utilisateur est autorisé pour cette route
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />
  }

  // Afficher la page demandée si l'utilisateur a le bon rôle
  return <>{children}</>
}
