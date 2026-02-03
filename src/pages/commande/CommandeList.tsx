import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import { CommandeForm } from "./CommandeForm";
import { CommandeDetailsModal } from "./CommandeDetailsModal";
import { commandeService } from "@/services/commandeService";
import { useToast } from "@/components/ui/use-toast";

export function CommandeList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [commandes, setCommandes] = useState<any[]>([]);
  const [selectedDetails, setSelectedDetails] = useState<any | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadCommandes();
  }, []);

  const loadCommandes = async () => {
    try {
      const data = await commandeService.getAll();
      setCommandes(data);
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de charger les commandes.",
        variant: "destructive",
      });
    }
  };

  const addCommande = async () => {
    // Cette fonction semble incomplète dans le code original (ajoute manuellement)
    // Pour l'instant on laisse vide ou on connecte au formulaire si besoin
    loadCommandes();
  };

  const changeStatus = async (commandeId: string, status: string) => {
    try {
      await commandeService.update(parseInt(commandeId), { statut: status as any });

      setCommandes((prev) =>
        prev.map((commande) => (commande.id === commandeId ? { ...commande, statut: status } : commande))
      );
      toast({
        title: "Succès",
        description: "Statut mis à jour.",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour le statut.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardContent>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between m-6">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher une commande..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrer par statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="En cours">En cours</SelectItem>
                <SelectItem value="Livrée">Livrée</SelectItem>
                <SelectItem value="Annulée">Annulée</SelectItem>
              </SelectContent>
            </Select>
            <CommandeForm onAddCommande={addCommande} />
          </div>
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Référence</TableHead>
                <TableHead>Titre</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Prix</TableHead>
                <TableHead>Statut Actuel</TableHead>
                <TableHead>Modifier le Statut</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {commandes
                .filter((commande) => statusFilter === "all" || commande.statut === statusFilter)
                //.filter((commande) => commande.title.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((commande) => (
                  <TableRow key={commande.id} onClick={() => setSelectedDetails(commande)}>
                    <TableCell className="font-medium">{commande.reference}</TableCell>
                    <TableCell>{commande.demande?.titre || "Commande directe"}</TableCell>
                    <TableCell>{commande.notes || "-"}</TableCell>
                    <TableCell>{commande.montant} €</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          commande.statut === "livree"
                            ? "success"
                            : commande.statut === "en_cours" || commande.statut === "validee"
                              ? "default"
                              : commande.statut === "annulee"
                                ? "destructive"
                                : "secondary"
                        }
                      >{commande.statut}</Badge>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={commande.statut}
                        onValueChange={(newStatus) => changeStatus(commande.id, newStatus)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en_attente">En attente</SelectItem>
                          <SelectItem value="validee">Validée</SelectItem>
                          <SelectItem value="en_cours">En cours</SelectItem>
                          <SelectItem value="livree">Livrée</SelectItem>
                          <SelectItem value="annulee">Annulée</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </div>

        <CommandeDetailsModal selectedDetails={selectedDetails} onClose={() => setSelectedDetails(null)} />
      </CardContent>
    </Card>
  );
}
