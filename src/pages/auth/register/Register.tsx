import { Link } from "react-router-dom"
import { RegisterForm } from "@/pages/auth/register/RegisterForm"
import { AuthLayout } from "@/pages/auth/AuthLayout"

export default function Register() {
  return (
    <AuthLayout
      title="Créer un compte"
      description="Entrez vos informations pour créer un compte"
      footer={
        <p className="text-center text-sm text-muted-foreground">
          Vous avez déjà un compte?{" "}
          <Link to="/auth/login" className="text-primary underline underline-offset-4 hover:text-primary/90">
            Se connecter
          </Link>
        </p>
      }
    >
      <RegisterForm />
    </AuthLayout>
  )
}

