import { AppLayout } from "@/pages/layout/AppLayout"
import { SettingsPage } from "@/pages/settings/SettingsPage"

export default function Settings() {
  return (
    <AppLayout title="Paramètres">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <SettingsPage />
      </div>
    </AppLayout>
  )
}

