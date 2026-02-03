import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Plus, X } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { commandeService } from "@/services/commandeService";
import { fournisseurService } from "@/services/fournisseurService";
import { demandeService } from "@/services/demandeService";

const commandeSchema = z.object({
  fournisseurId: z.string().min(1, "Veuillez sélectionner un fournisseur"),
  demandeId: z.string().optional(),
  montant: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: "Le montant doit être supérieur à 0",
  }),
  dateLivraisonPrevue: z.string().optional(),
  notes: z.string().optional(),
});

type CommandeFormData = z.infer<typeof commandeSchema>;

export function CommandeForm({ onAddCommande }: { onAddCommande: () => void }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fournisseurs, setFournisseurs] = useState<any[]>([]);
  const [demandes, setDemandes] = useState<any[]>([]);

  const form = useForm<CommandeFormData>({
    resolver: zodResolver(commandeSchema),
    defaultValues: {
      fournisseurId: "",
      demandeId: "",
      montant: "",
      dateLivraisonPrevue: "",
      notes: ""
    }
  });

  useEffect(() => {
    if (isDialogOpen) {
      loadData();
    }
  }, [isDialogOpen]);

  const loadData = async () => {
    try {
      const [fournisseursData, demandesData] = await Promise.all([
        fournisseurService.getAll(),
        demandeService.getAll()
      ]);
      setFournisseurs(fournisseursData);
      // Filtrer les demandes qui peuvent être commandées (ex: en_attente ou approuvee)
      setDemandes(demandesData.filter((d: any) => d.statut === 'en_attente' || d.statut === 'approuvee'));
    } catch (error) {
      console.error("Erreur chargement données", error);
    }
  };

  const onSubmit = async (data: CommandeFormData) => {
    setIsLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (!user.id) {
        toast({ title: "Erreur", description: "Utilisateur non identifié", variant: "destructive" });
        return;
      }

      await commandeService.create({
        fournisseurId: parseInt(data.fournisseurId),
        demandeId: data.demandeId ? parseInt(data.demandeId) : undefined,
        montant: parseFloat(data.montant),
        dateLivraisonPrevue: data.dateLivraisonPrevue,
        notes: data.notes,
        userId: user.id
      });

      toast({ title: "Succès", description: "Commande ajoutée avec succès." });
      setIsDialogOpen(false);
      form.reset();
      onAddCommande();
    } catch (error) {
      toast({ title: "Erreur", description: "Une erreur est survenue lors de la création.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <DialogPrimitive.Root open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogPrimitive.Trigger asChild>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Ajouter une commande
          </Button>
        </DialogPrimitive.Trigger>

        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
          <DialogPrimitive.Content className="fixed top-1/2 left-1/2 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 bg-background rounded-lg shadow-lg p-6 z-50">
            <DialogPrimitive.Close asChild>
              <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </DialogPrimitive.Close>

            <DialogPrimitive.Title className="text-lg font-semibold">
              Nouvelle commande
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="text-sm text-gray-500 mb-4">
              Liez une demande ou créez une commande directe.
            </DialogPrimitive.Description>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <div className="grid gap-4 py-2">
                  <FormField
                    control={form.control}
                    name="fournisseurId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Fournisseur</FormLabel>
                        <FormControl>
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Sélectionner un fournisseur" />
                            </SelectTrigger>
                            <SelectContent>
                              {fournisseurs.map(fournisseur => (
                                <SelectItem key={fournisseur.id} value={fournisseur.id.toString()}>
                                  {fournisseur.nom}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="demandeId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Demande (Optionnel)</FormLabel>
                        <FormControl>
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Lier à une demande" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="0">Aucune (Commande directe)</SelectItem>
                              {demandes.map(demande => (
                                <SelectItem key={demande.id} value={demande.id.toString()}>
                                  {demande.titre} ({demande.quantite} {demande.unite})
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="montant"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Montant Total (€)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="Ex: 500" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="dateLivraisonPrevue"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date de livraison prévue</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex justify-end gap-2 mt-6">
                  <DialogPrimitive.Close asChild>
                    <Button variant="outline" disabled={isLoading}>Annuler</Button>
                  </DialogPrimitive.Close>
                  <Button type="submit" disabled={isLoading}>{isLoading ? "Création..." : "Commander"}</Button>
                </div>
              </form>
            </Form>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </div>
  );
}
