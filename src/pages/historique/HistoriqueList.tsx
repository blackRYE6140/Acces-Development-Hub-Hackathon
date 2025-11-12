import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import React from "react";
import axiosInstance from "@/utils/axiosInstance";

export function HistoriqueList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [activeRow, setActiveRow] = useState<string | null>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false); // Pour indiquer le chargement des données
  const [error, setError] = useState<string | null>(null); // Pour gérer les erreurs


  // Exemple de données avec produits ayant les propriétés name, quantity, urgency, unit, type
  const fetchHistorique = async () => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get("/demande");
      setProducts(response.data); // Met à jour l'état avec les données récupérées
    } catch (error) {
      setError("Une erreur s'est produite lors du chargement des demandes.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistorique();
  }, []);

  const formDate = (date: string) => {
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString("fr-FR", {
      year: "numeric", // Année (2023)
      month: "long",   // Mois en format long (janvier, février, etc.)
      day: "numeric",  // Jour du mois (10)
    });
  };


  // Filtrage des achats selon le terme de recherche et le statut

  // Fonction pour afficher/masquer les détails d'un achat spécifique
  const toggleDetails = (id: string) => {
    setActiveRow((prev) => (prev === id ? null : id));
  };

  return (
    <Card>
      <CardContent>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between m-6">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrer par urgence" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les niveaux d'urgence</SelectItem>
                <SelectItem value="Critique">Critique</SelectItem>
                <SelectItem value="Élevé">Élevé</SelectItem>
                <SelectItem value="Moyen">Moyen</SelectItem>
                <SelectItem value="Faible">Faible</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Afficher une erreur si elle existe */}
        {error && <p className="text-red-500 text-center py-4">{error}</p>}

        {/* Affichage d'un indicateur de chargement */}
        {isLoading && <p className="text-center py-4">Chargement des fournisseurs...</p>}

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Référence</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Titre</TableHead>
                <TableHead className="w-96">Description</TableHead>
                <TableHead>Urgence</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.length > 0 ? (
                products.map((purchase: any) => (
                  <React.Fragment key={purchase.id}>
                    <TableRow
                      onClick={() => toggleDetails(purchase.id)}
                      className="cursor-pointer hover:bg-muted"
                    >
                      <TableCell className="font-medium">{purchase.id}</TableCell>
                      <TableCell>{formDate(purchase.createdAt)}</TableCell>
                      <TableCell>{purchase.title}</TableCell>
                      <TableCell>{purchase.description}</TableCell>
                      <TableCell>
                        <span
                          className={`font-bold ${purchase.urgency === "Critique"
                            ? "text-orange-500"
                            : purchase.urgency === "Élevé"
                              ? "text-red-500"
                              : purchase.urgency === "Moyen"
                                ? "text-yellow-500"
                                : purchase.urgency === "Faible"
                                  ? "text-green-500"
                                  : "text-gray-500"
                            }`}
                        >
                          {purchase.urgency}
                        </span>
                      </TableCell>
                    </TableRow>
                    {activeRow === purchase.id && (
                      <TableRow>
                        <TableCell colSpan={4} className="bg-background">
                          <h3 className="text-md text-primary text-center font-bold py-4">Détails de la demande</h3>
                          <Table>
                            <TableHeader>
                              <TableRow className="bg-muted/50">
                                <TableHead>Produit</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Quantité</TableHead>
                                <TableHead>Status</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {purchase.materiels.map((product: any, index: number) => (
                                <TableRow key={index}>
                                  <TableCell>{product.name}</TableCell>
                                  <TableCell>{product.type}</TableCell>
                                  <TableCell>{product.quantity + " " + product.unit}</TableCell>
                                  <TableCell>
                                    <Badge
                                      variant={
                                        product.status === "Approuvé" || product.status === "Livré"
                                          ? "success"
                                          : product.status === "En attente"
                                            ? "default"
                                            : product.status === "Rejeté"
                                              ? "destructive"
                                              : "secondary"
                                      }
                                    >
                                      {product.status}
                                    </Badge>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center">
                    Aucun résultat trouvé.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
