import { AppLayout } from "@/pages/layout/AppLayout"
import { DashboardHeader } from "./DashboardHeader"
import { DemandeStats } from "./DemandeStats"
import { PendingApprovals } from "./PendingApprovals"
import { RecentPurchases } from "./RecentPurchases"


export default function DashboardLogistique() {
  return (
    <AppLayout title="Tableau de bord">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <DashboardHeader />
        <DemandeStats />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PendingApprovals />
          <PendingApprovals />
        </div>
        <RecentPurchases />
      </div>
    </AppLayout>
  )
}

