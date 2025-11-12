import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"
import { Link } from "react-router-dom"

export function DashboardHeader() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-muted-foreground">Bienvenue sur votre plateforme de gestion d'achat</p>
      </div>
      <Button asChild>
        <Link to="/demandes">
          <PlusCircle className="mr-2 h-4 w-4" />
          Nouvelle demande
        </Link>
      </Button>
    </div>
  )
}

