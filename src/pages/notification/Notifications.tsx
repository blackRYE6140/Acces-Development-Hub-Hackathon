import { AppLayout } from "@/pages/layout/AppLayout"
import { NotificationCenter } from "@/pages/notification/NotificationCenter"

export default function Notifications() {
  return (
    <AppLayout title="Centre de Notifications">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <NotificationCenter />
      </div>
    </AppLayout>
  )
}

