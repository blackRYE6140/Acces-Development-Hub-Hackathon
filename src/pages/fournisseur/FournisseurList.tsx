import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Edit, Trash } from "lucide-react";
import { FournisseurForm } from "./FournisseurForm";
import { fournisseurService } from "@/services/fournisseurService";
import { useToast } from "@/components/ui/use-toast";

export function FournisseurList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [suppliers, setSuppliers] = useState<any[]>([]); // Utilise un tableau vide au départ pour les fournisseurs
  const [isLoading, setIsLoading] = useState(false); // Pour indiquer le chargement des données
  const { toast } = useToast();

  // ✅ Fonction pour récupérer les fournisseurs depuis l'API
  const fetchSuppliers = async () => {
    try {
      setIsLoading(true);
      const data = await fournisseurService.getAll();
      setSuppliers(data); // Met à jour l'état avec les données récupérées
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite lors du chargement des fournisseurs.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Utilisation de useEffect pour charger les fournisseurs au premier rendu du composant
  useEffect(() => {
    fetchSuppliers();
  }, []);

  // ✅ Fonction pour ajouter un fournisseur
  const addSupplier = async (newSupplier: { nom: string; email: string; contact: string; categorie: string; adresse: string; }) => {
    try {
      await fournisseurService.create({
        nom: newSupplier.nom,
        email: newSupplier.email,
        telephone: newSupplier.contact, // Mapping
        adresse: newSupplier.adresse,
        pays: "France", // Default
      });
      fetchSuppliers();
      toast({
        title: "Succès",
        description: "Fournisseur ajouté.",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter le fournisseur.",
        variant: "destructive",
      });
    }
  };

  const deleteSupplier = async (id: number) => {
    try {
      await fournisseurService.delete(id);
      fetchSuppliers();
      toast({
        title: "Succès",
        description: "Fournisseur supprimé.",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de supprimer le fournisseur.",
        variant: "destructive",
      });
    }
  };


  // ✅ Filtrage des fournisseurs selon la recherche
  const filteredSuppliers = suppliers.filter(
    (supplier) =>
      supplier.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (supplier.telephone && supplier.telephone.includes(searchTerm))
  );

  return (
    <Card>
      <CardContent>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between m-6">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un fournisseur..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {/* ✅ On passe la fonction addSupplier au formulaire */}
          <FournisseurForm
            onAddSupplier={(fournisseur) =>
              addSupplier({
                nom: fournisseur.nom,
                email: fournisseur.email,
                contact: fournisseur.contact,
                categorie: "", // Pas dans le modèle actuel?
                adresse: fournisseur.adresse,
              })
            }
          />
        </div>

        {/* Affichage d'un indicateur de chargement */}
        {isLoading && <p className="text-center py-4">Chargement des fournisseurs...</p>}

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Nom</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Téléphone</TableHead>
                <TableHead>Adresse</TableHead>
                <TableHead>Ville</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSuppliers.map((supplier) => (
                <TableRow key={supplier.id}>
                  <TableCell>{supplier.nom}</TableCell>
                  <TableCell>{supplier.email}</TableCell>
                  <TableCell>{supplier.telephone || supplier.contact}</TableCell>
                  <TableCell>{supplier.adresse}</TableCell>
                  <TableCell>{supplier.ville}</TableCell>
                  <TableCell>{supplier.statut}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="icon">
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Modifier</span>
                      </Button>
                      <Button variant="outline" size="icon" onClick={() => deleteSupplier(supplier.id)}>
                        <Trash className="h-4 w-4 text-red-500" />
                        <span className="sr-only">Supprimer</span>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
