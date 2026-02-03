import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { authService } from "@/services/authService"
import { Checkbox } from "@/components/ui/checkbox"

// Schéma de validation pour le formulaire d'inscription
const registerSchema = z
  .object({
    name: z.string().min(2, { message: "Le nom doit contenir au moins 2 caractères" }),
    email: z.string().email({ message: "Veuillez entrer une adresse email valide" }),
    password: z.string().min(8, { message: "Le mot de passe doit contenir au moins 8 caractères" }),
    confirmPassword: z.string(),
    department: z.string({ required_error: "Veuillez sélectionner un département" }),
    acceptTerms: z.literal(true, {
      errorMap: () => ({ message: "Vous devez accepter les conditions d'utilisation" }),
    }),
  })
  // Vérifie si le mot de passe et la confirmation sont identiques
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  })

// Définition des types pour le formulaire
type RegisterFormValues = z.infer<typeof registerSchema>

export function RegisterForm() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Initialisation du formulaire avec react-hook-form et validation avec Zod
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      department: "",
      acceptTerms: true,
    },
  })

  // Fonction de soumission du formulaire
  // Fonction de soumission du formulaire
  async function onSubmit(data: RegisterFormValues) {
    setIsLoading(true)

    try {
      await authService.register({
        name: data.name,
        email: data.email,
        password: data.password,
        departement: data.department, // Mapping department -> departement
      });

      // Affichage d'une notification de succès
      toast({
        title: 'Inscription terminée',
        description: "Votre compte a été créé avec succès. Vous pouvez maintenant vous connecter.",
      })

      // Redirection vers la page de connexion après inscription
      navigate("/auth/login")
    } catch (error: any) {
      // Gestion des erreurs avec affichage d'un message approprié
      toast({
        title: "Erreur d'inscription",
        description: error.response?.data?.message || "Une erreur est survenue lors de l'inscription.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {/* Champ du nom */}
          <div className="space-y-2">
            <Label htmlFor="name">Nom complet</Label>
            <Input id="name" placeholder="Votre nom" autoComplete="name" disabled={isLoading} {...form.register("name")} />
            {form.formState.errors.name && (
              <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
            )}
          </div>

          {/* Champ de l'email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="exemple@exemple.com" autoComplete="email" disabled={isLoading} {...form.register("email")} />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
            )}
          </div>

          {/* Sélection du département */}
          <div className="space-y-2">
            <Label htmlFor="department">Département</Label>
            <Select disabled={isLoading} onValueChange={(value) => form.setValue("department", value)}>
              <SelectTrigger id="department">
                <SelectValue placeholder="Sélectionner un département" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="it">IT</SelectItem>
                <SelectItem value="achats">Achats</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="rh">RH</SelectItem>
                <SelectItem value="rd">R&D</SelectItem>
              </SelectContent>
            </Select>
            {form.formState.errors.department && (
              <p className="text-sm text-destructive">{form.formState.errors.department.message}</p>
            )}
          </div>

          {/* Champ du mot de passe avec affichage/masquage */}
          <div className="space-y-2">
            <Label htmlFor="password">Mot de passe</Label>
            <div className="relative">
              <Input id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" autoComplete="new-password" disabled={isLoading} {...form.register("password")} />
              <Button type="button" variant="ghost" size="icon" className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent" onClick={() => setShowPassword(!showPassword)} disabled={isLoading}>
                {showPassword ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
              </Button>
            </div>
          </div>

          {/* Champ du mot de passe avec affichage/masquage */}
          <div className="space-y-2">
            <Label htmlFor="conpassword">Confirmer le mot de passe</Label>
            <div className="relative">
              <Input id="conpassword" type={showConfirmPassword ? "text" : "password"} placeholder="••••••••" autoComplete="new-password" disabled={isLoading} {...form.register("confirmPassword")} />
              <Button type="button" variant="ghost" size="icon" className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent" onClick={() => setShowConfirmPassword(!showConfirmPassword)} disabled={isLoading}>
                {showConfirmPassword ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
              </Button>
            </div>
          </div>

          {/* Checkbox pour accepter les conditions d'utilisation */}
          <div className="flex items-center space-x-2">
            <Checkbox id="accept-terms" {...form.register("acceptTerms")} disabled={isLoading} />
            <Label htmlFor="accept-terms">J'accepte les <a href="/terms" className="text-primary underline">conditions d'utilisation</a></Label>
          </div>

          {/* Bouton de soumission */}
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Créer un compte"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
