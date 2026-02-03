import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, useFieldArray } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card" // Utilisation de react-icons
import { Plus, Trash } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { demandeService } from "@/services/demandeService"

// Définir le schéma de validation avec Zod
const formSchema = z.object({
  title: z.string().min(5, {
    message: "Le titre doit contenir au moins 5 caractères.",
  }),
  description: z.string().min(10, {
    message: "La description doit contenir au moins 10 caractères.",
  }),
  urgency: z.string({
    required_error: "Veuillez sélectionner un niveau d'urgence.",
  }),
  products: z.array(
    z.object({
      name: z.string().min(3, { message: "Le nom du produit est requis." }),
      quantity: z.string().min(1, { message: "La quantité doit être positive." }),
      unit: z.string({ required_error: "L'unité doit être sélectionnée." }),
      type: z.string().min(3, { message: "Le type du produit est requis." }),
    })
  ).min(1, { message: "Veuillez ajouter au moins un produit." }),
})

export function DemandeForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      urgency: "",
      description: "",
      products: [
        {
          name: "",
          quantity: "",
          unit: "",
          type: ""
        }
      ],
    },
  })

  // Utilisation de useFieldArray pour gérer les produits dynamiques
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "products", // Le champ produit est un tableau
  })

  // Fonction pour soumettre le formulaire
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (!user.id) {
        toast({
          title: "Erreur",
          description: "Utilisateur non identifié. Veuillez vous reconnecter.",
          variant: "destructive",
        });
        return;
      }

      // Mapping pour la priorité
      const priorityMap: Record<string, string> = {
        'Faible': 'basse',
        'Moyen': 'moyenne',
        'Élevé': 'haute',
        'Critique': 'urgente'
      };

      // Créer une demande pour chaque produit
      const promises = values.products.map(product =>
        demandeService.create({
          titre: `${values.title} - ${product.name}`,
          description: values.description,
          quantite: parseInt(product.quantity),
          unite: product.unit,
          priorite: priorityMap[values.urgency] as any || 'moyenne',
          categorie: product.type,
          userId: user.id
        })
      );

      await Promise.all(promises);

      toast({
        title: "Succès",
        description: "Demandes enregistrées avec succès.",
      });
      form.reset();

    } catch (error: any) {
      console.error(error);
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Une erreur s'est produite lors de l'enregistrement.",
        variant: "destructive",
      });
    }
  };

  // Vérifier si le premier produit est bien rempli
  const isFirstProductFilled = form.watch("products.0.name") && form.watch("products.0.quantity");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-2 gap-4 mb-8 ">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Titre de la demande</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: Achat de matériel informatique" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={`urgency`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Niveau d'urgence</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Faible">Faible</SelectItem>
                        <SelectItem value="Moyen">Moyen</SelectItem>
                        <SelectItem value="Élevé">Élevé</SelectItem>
                        <SelectItem value="Critique">Critique</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description détaillée</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Décrivez votre besoin en détail..." className="min-h-[100px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

          </CardContent>
        </Card>
        <div className="space-y-4">
          {fields.map((item, index) => (
            <Card key={item.id}>
              <CardContent>
                <div className="grid gap-4 mt-4 md:grid-cols-3 relative">
                  <FormField
                    control={form.control}
                    name={`products.${index}.name`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nom</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: Ordinateur" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex items-center gap-4 w-full">
                    <div className="flex-1">
                      <FormField
                        control={form.control}
                        name={`products.${index}.quantity`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Quantité</FormLabel>
                            <FormControl className="flex-1">
                              <Input placeholder="0" {...field} />
                            </FormControl>


                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="flex-1">
                      <FormField
                        control={form.control}
                        name={`products.${index}.unit`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Unité</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Pièce" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="piece">Pièce</SelectItem>
                                <SelectItem value="box">Boîte</SelectItem>
                                <SelectItem value="carton">Carton</SelectItem>
                                <SelectItem value="set">Lot</SelectItem>
                                <SelectItem value="pack">Paquet</SelectItem>
                                <SelectItem value="unit">Unité</SelectItem>
                                <SelectItem value="bundle">Regroupement</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <FormField
                    control={form.control}
                    name={`products.${index}.type`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Categorie</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: Plus d'info sur la produit" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />


                  {/* Icône de suppression */}
                  <Button
                    type="button"
                    onClick={() => remove(index)}
                    className="self-center text-red-500 hover:bg-white absolute right-[-15px] top-[-10px] py-2 bg-transparent"
                  >
                    <Trash size={20} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Affichage du bouton d'ajout uniquement si le premier produit est bien rempli */}
          {fields.length == 0 && (
            <Button
              type="button"
              onClick={() => append({ name: "", quantity: "", unit: "", type: "" })}
              className="flex items-center justify-center space-x-2 mt-4"
            >
              <Plus size={20} />
              Ajouter une materiel
            </Button>
          )}
          {/* Affichage du bouton d'ajout uniquement si le premier produit est bien rempli */}
          {isFirstProductFilled && (
            <Button
              type="button"
              onClick={() => append({ name: "", quantity: "", unit: "", type: "" })}
              className="flex items-center justify-center space-x-2 mt-4"
            >
              <Plus size={20} />
              Ajouter une materiel
            </Button>
          )}
        </div>

        <div className="fixed right-4 bottom-4">
          <Button type="submit" >Soumettre la demande</Button>
        </div>
      </form>
    </Form>
  )
}
