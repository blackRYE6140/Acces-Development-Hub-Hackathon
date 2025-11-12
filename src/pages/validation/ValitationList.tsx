import { useState, useEffect } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import React from "react";

export function ValidationList() {
  const [purchaseRequests, setPurchaseRequests] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [activeRow, setActiveRow] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false); // Contrôle de l’ouverture du dialogue
  const [currentId, setCurrentId] = useState<string>(""); // Stocke l’ID de la demande sélectionnée
  const [newStatus, setNewStatus] = useState<string>(""); // Nouveau statut sélectionné

  // Récupération des données via API
  useEffect(() => {
    axiosInstance
      .get("/demande")
      .then((response) => {
        const filteredRequests = response.data.filter((request: any) => request.status !== "Validé");
        setPurchaseRequests(filteredRequests);
        console.log(filteredRequests) // Afficher uniquement les demandes avec statut ≠ "Validé"
      })
      .catch((error) => console.error("Erreur lors de la récupération des données:", error));
  }, [isDialogOpen]);

  const toggleDetails = (id: string) => {
    setActiveRow((prev) => (prev === id ? null : id));
  };


  // Fonction pour ouvrir le dialogue avec l’ID et le statut sélectionné
  const openConfirmationDialog = (id: string, status: string) => {
    setCurrentId(id);
    setNewStatus(status);
    setIsDialogOpen(true); // Ouvrir le dialogue
  };

  // Fonction pour mettre à jour le statut après confirmation
  const updateStatus = () => {
    axiosInstance
      .patch(`/demande/${currentId}/status`, { status: newStatus })
      .then(() => {
        setPurchaseRequests((prevRequests) =>
          prevRequests.map((request) =>
            request.id === currentId ? { ...request, status: newStatus } : request
          )
        );
        setIsDialogOpen(false); // Fermer le dialogue après mise à jour
      })
      .catch((error) => console.error("Erreur lors de la mise à jour du statut:", error));
  };

  return (
    <>
      <Dialog.Root open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed z-50 inset-0 bg-black bg-opacity-30" />
          <Dialog.Content className="fixed z-50 top-1/2 left-1/2 w-[90%] max-w-md transform -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg">
            <Dialog.Title className="text-lg font-medium">
              Confirmer la modification
            </Dialog.Title>
            <p className="py-2">Voulez-vous vraiment changer le statut de cette demande à "{newStatus}" ?</p>
            <div className="mt-4 flex justify-end gap-4">
              <Button
                onClick={() => setIsDialogOpen(false)}
                className="bg-gray-500 text-white hover:bg-gray-600"
              >
                Annuler
              </Button>
              <Button
                onClick={updateStatus}
                className="bg-blue-500 text-white hover:bg-blue-600"
              >
                Confirmer
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <Card>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between m-6">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher une demande..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filtrer par statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="En attente">En attente</SelectItem>
                  <SelectItem value="Rejeté">Rejeté</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Référence</TableHead>
                  <TableHead>Titre</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Modifier le statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {purchaseRequests.length > 0 ? (
                  purchaseRequests
                    .filter((request) =>
                      statusFilter === "all" || request.status === statusFilter
                    )
                    .filter((request) =>
                      request.title.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .filter((request) => request.status !== "Validé")
                    .map((request) => (
                      <React.Fragment key={request.id}>
                        <TableRow
                          onClick={() => toggleDetails(request.id)}
                          className="cursor-pointer hover:bg-muted"
                        >
                          <TableCell className="font-medium">{request.id}</TableCell>
                          <TableCell>{request.title}</TableCell>
                          <TableCell>{request.description}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                request.status === "Rejeté"
                                  ? "destructive"
                                  : "secondary"
                              }
                            >
                              {request.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Select
                              value={request.status}
                              onValueChange={(newStatus) => openConfirmationDialog(request.id, newStatus)}
                            >
                              <SelectTrigger className="w-[120px]">
                                <SelectValue placeholder="Changer" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="En attente">En attente</SelectItem>
                                <SelectItem value="Rejeté">Rejeté</SelectItem>
                                <SelectItem value="Validé">Validé</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                        {activeRow === request.id && request.materiels && 
                          (<TableRow>
                            <TableCell colSpan={5} className="bg-background">
                              <h3 className="text-md text-primary text-center font-bold py-4">Détails de la demande</h3>
                              <Table>
                                <TableHeader>
                                  <TableRow className="bg-muted/50">
                                    <TableHead>Produit</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Quantité</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {request.materiels.map((pro: any, index: number) => (
                                    <TableRow key={index}>
                                      <TableCell>{pro.name}</TableCell>
                                      <TableCell>{pro.type}</TableCell>
                                      <TableCell>{pro.quantity + " " + pro.unit}</TableCell>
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
                    <TableCell colSpan={5} className="h-24 text-center">
                      Aucune demande trouvée.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </>
  );
} 