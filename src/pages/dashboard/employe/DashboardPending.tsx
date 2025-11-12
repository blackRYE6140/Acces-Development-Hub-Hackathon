import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge";

export function DashboardPending({ recent }: { recent: any[] }) {


  const formDate = (date: string) => {
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString("fr-FR", {
      year: "numeric", // Année (2023)
      month: "long",   // Mois en format long (janvier, février, etc.)
      day: "numeric",  // Jour du mois (10)
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Approbations en attente</CardTitle>
        <CardDescription>Demandes nécessitant une validation de l'administrateur</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {recent.map((approval) => (
          <div
            key={approval.id}
            className="flex flex-col space-y-3 rounded-lg border p-4 sm:flex-row sm:space-x-4 sm:space-y-0"
          >
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium">{approval.title}</p>
              <div className="flex items-center text-xs text-muted-foreground">
                <span>{approval.id}</span>
                <span className="mx-1">•</span>
                <span
                  className={`font-bold ${approval.urgency === "Critique"
                    ? "text-orange-500"
                    : approval.urgency === "Élevé"
                      ? "text-red-500"
                      : approval.urgency === "Moyen"
                        ? "text-yellow-500"
                        : approval.urgency === "Faible"
                          ? "text-green-500"
                          : "text-gray-500"
                    }`}
                >{approval.urgency}</span>
                <span className="mx-1">•</span>
                <span>{formDate(approval.createdAt)}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge
                variant={
                  approval.status === "Approuvé" || approval.status === "Livré"
                    ? "success"
                    : approval.status === "En cours"
                      ? "default"
                      : approval.status === "Rejeté"
                        ? "destructive"
                        : "secondary"
                }
              >
                {approval.status}
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

