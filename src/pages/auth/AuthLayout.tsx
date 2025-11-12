import type React from "react"
import { ThemeToggle } from "@/components/theme-toggle" // Composant personnalisé pour le basculement entre les thèmes (sombre/clair)
import { Link } from "react-router-dom" // Composant Link de React Router pour la navigation

// Définition des types des propriétés attendues par le composant AuthLayout
interface AuthLayoutProps {
  children: React.ReactNode // Contenu enfant à afficher dans le layout
  title: string
  description: string 
  footer?: React.ReactNode 
}

// Définition du composant AuthLayout
export function AuthLayout({ children, title, description, footer }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      
      {/* Header de la page avec un logo et le basculement de thème */}
      <header className="flex h-14 items-center justify-between px-4 lg:px-6 border-b bg-background">
        <Link to="/auth/login" className="flex items-center space-x-2">
          <img src="/favicon.ico" alt="Logo" width={32} height={32} />
          {/* Titre de l'application */}
          <span className="text-[3vw] md:text-2xl font-bold">Achat Flow</span>
        </Link>
        {/* Composant ThemeToggle pour basculer entre les thèmes clairs et sombres */}
        <ThemeToggle />
      </header>

      {/* Main section de la page */}
      <main className="flex-1 flex items-center justify-center p-4 md:p-8">
        {/* Conteneur principal pour le contenu de la page, centré */}
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px] md:w-[450px]">
          
          {/* Section titre et description */}
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>

          {/* Conteneur pour le contenu enfant, ici le formulaire ou d'autres composants */}
          <div className="grid gap-6">{children}</div>

          {/* Section de footer facultative, si elle est fournie */}
          {footer && <div className="mt-4">{footer}</div>}
        </div>
      </main>
    </div>
  )
}
