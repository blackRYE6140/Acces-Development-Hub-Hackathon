import type React from "react"
import { useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../hooks/use-auth"

interface AuthGuardProps {
  children: React.ReactNode
}

export function AuthGuard({ children }: AuthGuardProps) {
  const { isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    // Ne pas rediriger pendant le chargement
    if (isLoading) return

    // Liste des chemins publics (accessibles sans authentification)
    const publicPaths = ["/auth/login", "/auth/register", "/auth/forgot-password", "/auth/reset-password"]

    const isPublicPath = publicPaths.some((path) => location.pathname.startsWith(path))

    if (!isAuthenticated && !isPublicPath) {
      // Rediriger vers la page de connexion si l'utilisateur n'est pas authentifié
      // et tente d'accéder à une page protégée
      navigate("/auth/login")
    } else if (isAuthenticated && isPublicPath) {
      // Rediriger vers la page d'accueil si l'utilisateur est déjà authentifié
      // et tente d'accéder à une page d'authentification
      navigate("/")
    }
  }, [isAuthenticated, isLoading, location.pathname, navigate])

  // Afficher un écran de chargement pendant la vérification de l'authentification
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    )
  }

  // Afficher les enfants si l'utilisateur est authentifié ou si le chemin est public
  return <>{children}</>
}
