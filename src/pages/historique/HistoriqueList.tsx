import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import { demandeService, Demande } from "@/services/demandeService";
import { useAuth } from "@/hooks/use-auth";

export function HistoriqueList() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [demandes, setDemandes] = useState<Demande[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHistorique = async () => {
    if (!user?.id) return;
    try {
      setIsLoading(true);
      // Fetch user's own demands
      const data = await demandeService.getByUser(user.id);
      setDemandes(data);
    } catch (error) {
      setError("Une erreur s'est produite lors du chargement des demandes.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistorique();
  }, [user]);

  const formDate = (date?: string) => {
    if (!date) return "-";
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const filteredDemandes = demandes.filter((demande) => {
    const matchesSearch = demande.titre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || demande.priorite === statusFilter.toLowerCase() || demande.statut === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgente': return 'text-red-600 font-bold';
      case 'haute': return 'text-orange-500 font-bold';
      case 'moyenne': return 'text-yellow-500 font-bold';
      case 'basse': return 'text-green-500 font-bold';
      default: return 'text-gray-500';
    }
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
                <SelectValue placeholder="Filtrer" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tout</SelectItem>
                <SelectItem value="en_attente">En attente</SelectItem>
                <SelectItem value="approuvee">Approuvée</SelectItem>
                <SelectItem value="en_cours">En cours</SelectItem>
                <SelectItem value="terminee">Terminée</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {error && <p className="text-red-500 text-center py-4">{error}</p>}
        {isLoading && <p className="text-center py-4">Chargement...</p>}

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Date</TableHead>
                <TableHead>Titre</TableHead>
                <TableHead>Quantité</TableHead>
                <TableHead>Catégorie</TableHead>
                <TableHead>Priorité</TableHead>
                <TableHead>Statut</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDemandes.length > 0 ? (
                filteredDemandes.map((demande) => (
                  <TableRow key={demande.id}>
                    <TableCell>{formDate(demande.createdAt)}</TableCell>
                    <TableCell className="font-medium">{demande.titre}</TableCell>
                    <TableCell>{demande.quantite} {demande.unite}</TableCell>
                    <TableCell>{demande.categorie}</TableCell>
                    <TableCell>
                      <span className={getPriorityColor(demande.priorite)}>
                        {demande.priorite.toUpperCase()}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={
                        demande.statut === 'terminee' ? 'success' :
                          demande.statut === 'en_attente' ? 'secondary' :
                            demande.statut === 'en_cours' ? 'default' : 'outline'
                      }>
                        {demande.statut.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    Aucune demande trouvée.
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
