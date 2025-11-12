import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { CommandeForm } from "./CommandeForm";
import { CommandeDetailsModal } from "./CommandeDetailsModal";

// Type pour une commande
type Commande = {
  id: string;
  title: string;
  description: string;
  status: "En cours" | "Livrée" | "Annulée";
  price: number;
  items: { name: string; quantity: number }[];
};

const initialCommandes: Commande[] = [
  {
    id: "CMD001",
    title: "Commande de PC portables",
    description: "10 PC portables pour l'équipe IT",
    status: "En cours",
    price: 5000,
    items: [{ name: "PC portable", quantity: 10 }],
  },
  {
    id: "CMD002",
    title: "Commande de fournitures de bureau",
    description: "Papeterie et consommables",
    status: "Livrée",
    price: 300,
    items: [
      { name: "Stylos", quantity: 100 },
      { name: "Carnets", quantity: 50 },
    ],
  },
  {
    id: "CMD003",
    title: "Commande de chaises ergonomiques",
    description: "Chaises pour le nouvel espace de travail",
    status: "Annulée",
    price: 1200,
    items: [{ name: "Chaise ergonomique", quantity: 15 }],
  },
];

export function CommandeList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [commandes, setCommandes] = useState(initialCommandes);
  const [newPrice, setNewPrice] = useState<number | "">("");
  const [selectedCommande, setSelectedCommande] = useState<string | null>(null);
  const [selectedDetails, setSelectedDetails] = useState<Commande | null>(null); // Pour afficher les détails

  // Fonction pour ajouter une nouvelle commande
  const addCommande = () => {
    if (selectedCommande && newPrice !== "") {
      const newCommande: Commande = {
        id: `CMD${commandes.length + 1}`,
        title: selectedCommande,
        description: "Nouvelle commande ajoutée manuellement",
        status: "En cours",
        price: Number(newPrice),
        items: [],
      };
      setCommandes((prev) => [...prev, newCommande]);
      setNewPrice("");
      setSelectedCommande(null);
    }
  };

  // Fonction pour changer le statut d'une commande
  const changeStatus = (commandeId: string, status: "Livrée" | "Annulée") => {
    setCommandes((prev) =>
      prev.map((commande) => (commande.id === commandeId ? { ...commande, status } : commande))
    );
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
            <CommandeForm onAddCommande={addCommande}/>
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
                .filter((commande) => statusFilter === "all" || commande.status === statusFilter)
                .filter((commande) => commande.title.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((commande) => (
                  <TableRow key={commande.id} onClick={() => setSelectedDetails(commande)}>
                    <TableCell className="font-medium">{commande.id}</TableCell>
                    <TableCell>{commande.title}</TableCell>
                    <TableCell>{commande.description}</TableCell>
                    <TableCell>{commande.price} €</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          commande.status === "Livrée"
                            ? "success"
                            : commande.status === "En cours"
                              ? "default"
                              : commande.status === "Annulée"
                                ? "destructive"
                                : "secondary"
                        }
                      >{commande.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={commande.status}
                        onValueChange={(newStatus) => changeStatus(commande.id, newStatus as "Livrée" | "Annulée")}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="En cours">En cours</SelectItem>
                          <SelectItem value="Livrée">Livrée</SelectItem>
                          <SelectItem value="Annulée">Annulée</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </div>

        <CommandeDetailsModal selectedDetails={selectedDetails}  onClose={() => setSelectedDetails(null)}/>
      </CardContent>
    </Card>
  );
}
