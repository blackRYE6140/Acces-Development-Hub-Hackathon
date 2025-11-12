import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export function StatistiqueAcheteur() {
  const purchases = [
    {
      id: "PO-2023-001",
      item: "Ordinateurs portables",
      department: "IT",
      amount: "4 500 €",
      status: "Approuvé",
    },
    {
      id: "PO-2023-002",
      item: "Fournitures de bureau",
      department: "Admin",
      amount: "850 €",
      status: "Livré",
    },
    {
      id: "PO-2023-003",
      item: "Licences logicielles",
      department: "IT",
      amount: "2 300 €",
      status: "En cours",
    },
    {
      id: "PO-2023-004",
      item: "Mobilier de bureau",
      department: "Facilities",
      amount: "3 200 €",
      status: "En attente",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Achats récents</CardTitle>
        <CardDescription>Les dernières demandes d'achat traitées</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Référence</TableHead>
              <TableHead>Article</TableHead>
              <TableHead>Département</TableHead>
              <TableHead>Montant</TableHead>
              <TableHead>Statut</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {purchases.map((purchase) => (
              <TableRow key={purchase.id}>
                <TableCell className="font-medium">{purchase.id}</TableCell>
                <TableCell>{purchase.item}</TableCell>
                <TableCell>{purchase.department}</TableCell>
                <TableCell>{purchase.amount}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      purchase.status === "Approuvé" || purchase.status === "Livré"
                        ? "default"
                        : purchase.status === "En cours"
                          ? "outline"
                          : "secondary"
                    }
                  >
                    {purchase.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

