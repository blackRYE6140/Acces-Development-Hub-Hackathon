import { AppLayout } from "@/pages/layout/AppLayout"
import { FournisseurList } from "@/pages/fournisseur/FournisseurList"

export default function Fournisseur() {
  return (
    <AppLayout title="Gestion des Fournisseurs">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <FournisseurList />
      </div>
    </AppLayout>
  )
}

