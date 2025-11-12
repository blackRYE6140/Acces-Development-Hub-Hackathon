import { Link } from "react-router-dom"
import { LoginForm } from "@/pages/auth/login/LoginForm"
import { AuthLayout } from "@/pages/auth/AuthLayout"

export default function Login() {
  return (
    <AuthLayout
      title="Connexion"
      description="Entrez vos identifiants pour accéder à votre compte"
      footer={
        <p className="text-center text-sm text-muted-foreground">
          Vous n'avez pas de compte?{" "}
          <Link to="/auth/register" className="text-primary underline underline-offset-4 hover:text-primary/90">
            Créer un compte
          </Link>
        </p>
      }
    >
      <LoginForm />
    </AuthLayout>
  )
}

