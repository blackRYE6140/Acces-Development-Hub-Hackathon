import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { authService } from "@/services/authService"
import { useAuth } from "@/hooks/use-auth"

// Schéma de validation du formulaire de connexion
type LoginFormValues = z.infer<typeof loginSchema>
const loginSchema = z.object({
  email: z.string().email({ message: "Veuillez entrer une adresse email valide" }),
  password: z.string().min(6, { message: "Le mot de passe doit contenir au moins 6 caractères" }),
  rememberMe: z.boolean().optional(),
})

export function LoginForm() {
  const { login } = useAuth() // Hook personnalisé pour gérer l'authentification
  const navigate = useNavigate() // Hook de navigation pour rediriger l'utilisateur après une connexion réussie
  const { toast } = useToast() // Hook pour afficher des notifications utilisateur
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Configuration du formulaire avec validation via Zod et valeurs par défaut
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema), // Utilisation de Zod pour valider les données du formulaire
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  })

  /**
   * Fonction exécutée lors de la soumission du formulaire
   * Elle vérifie les identifiants et affiche des notifications en fonction du succès ou de l'échec
   */
  async function onSubmit(data: LoginFormValues) {
    setIsLoading(true) // Active le chargement pendant la vérification des identifiants
    try {
      // Simule une vérification des identifiants (ici "admin@example.com" et "admin123")

      // Appel au service d'authentification
      const { user, token } = await authService.login({
        email: data.email,
        password: data.password,
      });

      // @ts-ignore - Le type User du backend correspond à celui du frontend sauf pour le mdp qui est optionnel
      login(user, token);
      navigate("/") // Redirection vers la page d'accueil après la connexion

    } catch (error) {
      // En cas d'exception, on affiche une notification d'erreur générique
      toast({
        title: "Erreur de connexion",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        description: (error as any).response?.data?.message || "Identifiants incorrects. Veuillez réessayer.",
        variant: "destructive",
      })
    } finally {
      // Désactive l'indicateur de chargement, que l'opération soit réussie ou non
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {/* Champ email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="exemple@exemple.com"
              autoComplete="email"
              disabled={isLoading} // Désactive le champ en cas de chargement
              {...form.register("email")} // Lier le champ à React Hook Form pour la gestion des erreurs et de l'état
            />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive">{form.formState.errors.email.message}</p> // Affichage des erreurs de validation
            )}
          </div>

          {/* Champ mot de passe */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Mot de passe</Label>
              <Link to="/auth/forgot-password" className="text-xs text-primary underline-offset-4 hover:underline">
                Mot de passe oublié?
              </Link>
            </div>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"} // Permet de masquer ou afficher le mot de passe
                placeholder="••••••••"
                autoComplete="current-password"
                disabled={isLoading} // Désactive le champ en cas de chargement
                {...form.register("password")} // Lier le champ à React Hook Form
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)} // Permet de basculer l'affichage du mot de passe
                disabled={isLoading}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                )}
                <span className="sr-only">{showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}</span>
              </Button>
            </div>
            {form.formState.errors.password && (
              <p className="text-sm text-destructive">{form.formState.errors.password.message}</p> // Affichage des erreurs de validation pour le mot de passe
            )}
          </div>

          {/* Case à cocher "Se souvenir de moi" */}
          <div className="flex items-center space-x-2">
            <Checkbox id="remember-me" {...form.register("rememberMe")} disabled={isLoading} />
            <Label htmlFor="remember-me" className="text-sm font-normal">
              Se souvenir de moi
            </Label>
          </div>

          {/* Bouton de soumission */}
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Connexion en cours...
              </>
            ) : (
              "Se connecter"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

