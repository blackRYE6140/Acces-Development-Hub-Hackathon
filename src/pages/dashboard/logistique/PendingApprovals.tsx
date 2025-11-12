import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CheckCircle, XCircle } from "lucide-react"

export function PendingApprovals() {
  const approvals = [
    {
      id: "REQ-2023-045",
      title: "Équipement de vidéoconférence",
      requester: {
        name: "Sophie Martin",
        department: "Marketing",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      amount: "1 200 €",
      date: "12/03/2023",
    },
    {
      id: "REQ-2023-046",
      title: "Abonnement SaaS - Analytics",
      requester: {
        name: "Thomas Dubois",
        department: "Data",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      amount: "3 600 €",
      date: "14/03/2023",
    },
    {
      id: "REQ-2023-047",
      title: "Formation professionnelle",
      requester: {
        name: "Julie Leroy",
        department: "RH",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      amount: "2 500 €",
      date: "15/03/2023",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Approbations en attente</CardTitle>
        <CardDescription>Demandes nécessitant une validation</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {approvals.map((approval) => (
          <div
            key={approval.id}
            className="flex flex-col space-y-3 rounded-lg border p-4 sm:flex-row sm:space-x-4 sm:space-y-0"
          > 
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium">{approval.title}</p>
              <div className="flex items-center text-xs text-muted-foreground">
                <span>{approval.id}</span>
                <span className="mx-1">•</span>
                <span>{approval.amount}</span>
                <span className="mx-1">•</span>
                <span>{approval.date}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                <XCircle className="h-4 w-4" />
                <span className="sr-only">Rejeter</span>
              </Button>
              <Button size="sm" className="h-8 w-8 p-0">
                <CheckCircle className="h-4 w-4" />
                <span className="sr-only">Approuver</span>
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

