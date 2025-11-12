import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod" // Utilisation de Zod pour la validation des formulaires
import { useForm } from "react-hook-form" 
import * as z from "zod" // Librairie Zod pour la validation du schéma
import { Button } from "@/components/ui/button" 
import { Input } from "@/components/ui/input" 
import { Label } from "@/components/ui/label" 
import { Card, CardContent } from "@/components/ui/card" 
import { useToast } from "@/components/ui/use-toast" 
import { Loader2, CheckCircle2, ArrowLeft } from "lucide-react" 
import { Link, useNavigate } from "react-router-dom" 
import { AuthLayout } from "../AuthLayout" 

// Définition du schéma de validation avec Zod pour la réinitialisation du mot de passe
const forgotPasswordSchema = z.object({
  email: z.string().email({ message: "Veuillez entrer une adresse email valide" }), // Validation de l'email
})

// Type pour les valeurs du formulaire basées sur le schéma de validation
type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>

export function ForgotPasswordForm() {
  const navigate = useNavigate() // Hook pour naviguer vers une autre page
  const { toast } = useToast() // Hook pour afficher des notifications toast
  const [isLoading, setIsLoading] = useState(false) // État pour gérer le chargement de l'envo
  const [isSuccess, setIsSuccess] = useState(false) // État pour indiquer si l'envoi a réussi

  // Initialisation du formulaire avec hook react-hook-form
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema), // Utilisation de Zod pour la validation
    defaultValues: {
      email: "", // Valeur par défaut pour l'email
    },
  })

  // Fonction exécutée lors de la soumission du formulaire
  async function onSubmit(data: ForgotPasswordFormValues) {
    setIsLoading(true) // Démarre l'état de chargement

    try {
      // Simulation de l'envoi de l'email
      await new Promise((resolve) => setTimeout(resolve, 1500)) // Attente simulée

      console.log("Email envoyé", data) // Affichage dans la console

      setIsSuccess(true) // Changement de l'état pour indiquer que l'envoi a réussi

      toast({
        title: "Email envoyé",
        description: "Si un compte existe avec cette adresse email, vous recevrez un lien de réinitialisation.",
      }) // Notification de succès

      navigate("/auth/reset-password") // Redirection vers la page de réinitialisation du mot de passe
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive", // Affichage d'une notification d'erreur
      })
      console.error(error) // Affichage de l'erreur dans la console
    } finally {
      setIsLoading(false) // Arrêt de l'état de chargement
    }
  }

  return (
    <AuthLayout
      title="Mot de passe oublié" // Titre de la page d'authentification
      description="Entrez votre email pour reinitialiser votre mot de passe" // Description de la page
      footer={
        // Lien de retour vers la page de connexion
        <Link to="/auth/login" className="flex flex-row gap-2 text-primary underline underline-offset-4 hover:text-primary/90">
          <ArrowLeft /> Retour
        </Link>
      }
    >
      <Card>
        <CardContent className="pt-6">
          {isSuccess ? (
            // Si la soumission a réussi, afficher un message de succès
            <div className="flex flex-col items-center justify-center space-y-3 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 className="h-6 w-6 text-primary" /> {/* Icône de succès */}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-medium">Vérifiez votre boîte de réception</h3>
                <p className="text-sm text-muted-foreground">
                  Nous avons envoyé un lien de réinitialisation de mot de passe à{" "}
                  <span className="font-medium">{form.getValues().email}</span>
                </p>
              </div>
              {/* Bouton pour envoyer à une autre adresse email */}
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setIsSuccess(false) // Réinitialise l'état de succès
                  form.reset() // Réinitialise le formulaire
                }}
              >
                Envoyer à une autre adresse
              </Button>
            </div>
          ) : (
            // Si la soumission n'a pas encore réussi, afficher le formulaire
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="exemple@exemple.com"
                  autoComplete="email"
                  disabled={isLoading} // Désactive l'input pendant le chargement
                  {...form.register("email")} // Enregistre l'input dans le formulaire
                />
                {form.formState.errors.email && (
                  <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> {/* Icône de chargement */}
                    Envoi en cours...
                  </>
                ) : (
                  "Envoyer le lien de réinitialisation" // Texte du bouton
                )}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
