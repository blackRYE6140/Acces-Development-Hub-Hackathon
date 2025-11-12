import { AppLayout } from "@/pages/layout/AppLayout"
import { HistoriqueList } from "@/pages/historique/HistoriqueList"

export default function Historique() {
  return (
    <AppLayout title="Historique des Achats">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <HistoriqueList />
      </div>
    </AppLayout>
  )
}

