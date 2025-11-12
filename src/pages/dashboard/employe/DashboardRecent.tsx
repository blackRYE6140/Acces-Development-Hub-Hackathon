import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function DashboardRecent({ materiels }: { materiels: any[] }) {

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
        <CardTitle>Demande recents</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {materiels.map((approval) => (
          <div
            key={approval.id}
            className="flex flex-col space-y-3 rounded-lg border p-4 sm:flex-row sm:space-x-4 sm:space-y-0"
          >
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium">{approval.name+" "+approval.quantity+" "+approval.unit}</p>
              <div className="flex items-center text-xs text-muted-foreground">
                <span>{approval.id}</span>
                <span className="mx-1">•</span>
                <span>{approval.type}</span>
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
                {approval.demande.status}
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

