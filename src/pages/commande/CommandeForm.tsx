import { useState } from "react";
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

const commandeSchema = z.object({
  validation: z.string().min(1, "Veuillez sélectionner une validation"),
  prix: z.number().min(1, "Le prix doit être supérieur à 0"),
});

type CommandeFormData = z.infer<typeof commandeSchema>;

export function CommandeForm({ onAddCommande } : {onAddCommande : (data: CommandeFormData) => void }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<CommandeFormData>({
    resolver: zodResolver(commandeSchema),
  });

  const onSubmit = async (data: CommandeFormData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast({ title: "Succès", description: "Commande ajoutée avec succès." });
      setIsDialogOpen(false);
      form.reset();
      onAddCommande(data);
    } catch (error) {
      toast({ title: "Erreur", description: "Une erreur est survenue.", variant: "destructive" });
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
              Sélectionnez une validation et ajoutez un prix.
            </DialogPrimitive.Description>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <div className="grid gap-4 py-2">
                  <FormField
                    control={form.control}
                    name="validation"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Fournisseur</FormLabel>
                        <FormControl>
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Sélectionner une fournisseur" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="id 1">
                                <div className="flex py-4">
                                  <p>Finoana Hasina</p>
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="validation"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Demande validé</FormLabel>
                        <FormControl>
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Sélectionner une demande validé" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="id 1">Demande validé 1</SelectItem>
                              <SelectItem value="id 2">Demande validé 2</SelectItem>
                              <SelectItem value="id 3">Demande validé 3</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="prix"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Prix Total</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="Ajouter un prix" {...field} />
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
                  <Button type="submit" disabled={isLoading}>{isLoading ? "Commande..." : "Commander"}</Button>
                </div>
              </form>
            </Form>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </div>
  );
}
