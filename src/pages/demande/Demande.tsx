import { AppLayout } from "@/pages/layout/AppLayout"
import { DemandeForm} from "@/pages/demande/DemandeForm"

export default function Demande() {
  return (
    <AppLayout title="Nouvelle Demande d'Achat">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground">Créez une nouvelle demande d'achat pour votre département</p>
        </div>
        <DemandeForm/>
      </div>
    </AppLayout>
  )
}

