import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Plus, X } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import axiosInstance from "@/utils/axiosInstance";

// Schéma Zod
const fournisseurSchema = z.object({
  nom: z.string().min(2, "Le nom est trop court"),
  contact: z
    .string()
    .regex(/^(?:\+?\d{1,3})?\d{9,12}$/, "Le numéro de téléphone est invalide"),
  email: z.string().email("L'email n'est pas valide"),
  adresse: z.string().min(5, "L'adresse est invalide"),
  categorie: z.string().min(2, "La catégorie est requise"),
});

type FournisseurFormData = z.infer<typeof fournisseurSchema>;

type FournisseurFormProps = {
  onAddSupplier: (fournisseur: FournisseurFormData) => void;
};

export function FournisseurForm({ onAddSupplier }: FournisseurFormProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FournisseurFormData>({
    resolver: zodResolver(fournisseurSchema),
  });

  const onSubmit = async (data: FournisseurFormData) => {
    try {
      await axiosInstance.post("/fournisseurs", data);
      toast({
        title: "Succès",
        description: "Le fournisseur a été ajouté avec succès.",
      });
      setIsDialogOpen(false);
      form.reset();
      onAddSupplier(data);
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite lors de l'enregistrement.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <DialogPrimitive.Root open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogPrimitive.Trigger asChild>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un fournisseur
          </Button>
        </DialogPrimitive.Trigger>

        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed z-50 inset-0 bg-black/50 backdrop-blur-sm" />

          <DialogPrimitive.Content className="fixed z-50 top-1/2 left-1/2 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 bg-background rounded-lg shadow-lg p-6">
            <DialogPrimitive.Close asChild>
              <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </DialogPrimitive.Close>

            <DialogPrimitive.Title className="text-lg font-semibold">
              Ajouter un fournisseur
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="text-sm text-gray-500 mb-4">
              Remplissez les informations du nouveau fournisseur
            </DialogPrimitive.Description>

            {/* Envelopper avec FormProvider */}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <div className="grid gap-4 py-2">
                  <FormField
                    control={form.control}
                    name="nom"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nom</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: Fournisseur ABC" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="contact"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Contact</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: +261 34 12 345 67" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: fournisseur@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="adresse"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Adresse</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: 123 Rue des Marchés" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="categorie"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Catégorie</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: Matériel informatique" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex justify-end gap-2 mt-6">
                  <DialogPrimitive.Close asChild>
                    <Button variant="outline" disabled={isLoading}>
                      Annuler
                    </Button>
                  </DialogPrimitive.Close>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? "Enregistrement..." : "Enregistrer"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </div>
  );
}
