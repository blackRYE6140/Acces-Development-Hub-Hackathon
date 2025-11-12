import { AppLayout } from "@/pages/layout/AppLayout"
import { DashboardHeader } from "@/pages/dashboard/employe/DashboardHeader"
import { DemandeStats } from "@/pages/dashboard/employe/DemandeStats"
import { DashboardRecent } from "@/pages/dashboard/employe/DashboardRecent"
import { DashboardPending } from "@/pages/dashboard/employe/DashboardPending"
import { useEffect, useState } from "react"
import axiosInstance from "@/utils/axiosInstance"


export default function DashboardEmploye() {

  const [stat, setStat] = useState<any[]>([]);
  const [recent, setRecent] = useState<any[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [materiels, setMateriels] = useState<any[]>([]);


  const fetchStats = async () => {

    const user = JSON.parse(localStorage.getItem('user') || '{}');
        

    const response = await axiosInstance.get("/demande/dashboard/"+(user.id).toString());
    const data = await response.data;
    console.log(data);
    setStat(data.dashboardData);
    setRecent(data.recentPendingRequests);
    setTotal(data.totalDemandes)
    setMateriels(data.recentMateriels)
  }

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <AppLayout title="Tableau de bord">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <DashboardHeader />
        <DemandeStats stat={stat} total={total} />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <DashboardPending recent={recent} />
          <DashboardRecent materiels={materiels} />
        </div>
      </div>
    </AppLayout>
  )
}

