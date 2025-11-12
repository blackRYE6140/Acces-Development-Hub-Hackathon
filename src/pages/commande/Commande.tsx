import { AppLayout } from "@/pages/layout/AppLayout"
import { CommandeList } from "./CommandeList"

export default function Commande() {
  return (
    <AppLayout title="Gestion des commandes">
      <div className="flex flex-col gap-6 p-6 md:p-8">
      <CommandeList/>
      </div>
    </AppLayout>
  )
}

