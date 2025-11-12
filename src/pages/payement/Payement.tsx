import { AppLayout } from "@/pages/layout/AppLayout"
import { PayementList } from "@/pages/payement/PayementList"

export default function Payement() {
  return (
    <AppLayout title="Gestion des Payements">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <PayementList />
      </div>
    </AppLayout>
  )
}

