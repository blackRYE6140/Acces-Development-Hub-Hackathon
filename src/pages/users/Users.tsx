import { AppLayout } from "@/pages/layout/AppLayout"
import { UserList } from "@/pages/users/UserList"

export default function Users() {
  return (
    <AppLayout title="Gestion des Utilisateurs">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <UserList />
      </div>
    </AppLayout>
  )
}

