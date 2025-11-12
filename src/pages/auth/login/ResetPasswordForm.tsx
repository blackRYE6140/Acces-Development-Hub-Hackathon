import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react"
import { AuthLayout } from "../AuthLayout"

// Définir le schéma de validation pour les champs du formulaire
const resetPasswordSchema = z
  .object({
    password: z.string().min(8, { message: "Le mot de passe doit contenir au moins 8 caractères" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  })

// Inférer les types à partir du schéma de validation
type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>

export function ResetPasswordForm() {
  // Hooks pour gérer l'état du formulaire et des interactions
  const navigate = useNavigate() // Pour rediriger l'utilisateur après la réinitialisation du mot de passe
  const { toast } = useToast() // Pour afficher des notifications
  const [isLoading, setIsLoading] = useState(false) 
  const [showPassword, setShowPassword] = useState(false) 
  const [showConfirmPassword, setShowConfirmPassword] = useState(false) 

  // Initialisation du formulaire avec React Hook Form et validation Zod
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema), // Utilisation de Zod pour la validation
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  })

  // Fonction pour gérer la soumission du formulaire
  async function onSubmit(data: ResetPasswordFormValues) {
    setIsLoading(true) // Début du processus de réinitialisation

    try {
      // Simuler la réinitialisation du mot de passe (par exemple, appel API)
      await new Promise((resolve) => setTimeout(resolve, 1500))

      console.log("Mot de passe réinitialisé", data) // Affichage dans la console pour la démo

      // Afficher un message de succès après la réinitialisation
      toast({
        title: "Mot de passe réinitialisé",
        description: "Votre mot de passe a été réinitialisé avec succès.",
      })

      // Rediriger l'utilisateur vers la page de connexion après la réinitialisation
      navigate("/auth/login")
    } catch (error) {
      // Afficher un message d'erreur en cas d'échec
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive",
      })
      console.error(error)
    } finally {
      setIsLoading(false) // Fin du processus de réinitialisation
    }
  }

  return (
    // Layout d'authentification avec titre, description et footer
    <AuthLayout
      title="Réinitialisation du mot de passe"
      description="Entrez le nouveau mot de passe"
      footer={
        <Link to="/auth/forgot-password" className="flex flex-row gap-2 text-primary underline underline-offset-4 hover:text-primary/90">
          <ArrowLeft />
          Retour
        </Link>
      }
    >
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Champ pour le mot de passe */}
            <div className="space-y-2">
              <Label htmlFor="password">Nouveau mot de passe</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"} // Afficher ou masquer le mot de passe
                  placeholder="••••••••"
                  autoComplete="new-password"
                  disabled={isLoading} // Désactiver pendant le chargement
                  {...form.register("password")} // Lier le champ au formulaire
                />
                {/* Bouton pour afficher ou masquer le mot de passe */}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)} // Changer l'état pour afficher/masquer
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
              {/* Afficher les erreurs de validation */}
              {form.formState.errors.password && (
                <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>
              )}
            </div>

            {/* Champ pour confirmer le mot de passe */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"} // Afficher ou masquer la confirmation
                  placeholder="••••••••"
                  autoComplete="new-password"
                  disabled={isLoading}
                  {...form.register("confirmPassword")}
                />
                {/* Bouton pour afficher ou masquer la confirmation du mot de passe */}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  disabled={isLoading}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                  <span className="sr-only">
                    {showConfirmPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                  </span>
                </Button>
              </div>
              {/* Afficher les erreurs de validation */}
              {form.formState.errors.confirmPassword && (
                <p className="text-sm text-destructive">{form.formState.errors.confirmPassword.message}</p>
              )}
            </div>

            {/* Bouton pour soumettre le formulaire */}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Réinitialisation en cours...
                </>
              ) : (
                "Réinitialiser le mot de passe"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
