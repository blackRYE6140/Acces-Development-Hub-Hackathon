import { AppLayout } from "@/pages/layout/AppLayout"
import { ValidationList } from "./ValitationList"

export default function Validation() {
  return (
    <AppLayout title="Validation des Achats">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <ValidationList/>
      </div>
    </AppLayout>
  )
}

