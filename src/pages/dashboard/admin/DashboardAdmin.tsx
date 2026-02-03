import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { AppLayout } from "@/pages/layout/AppLayout";
import { ValidationAttente } from "@/pages/dashboard/acheteur/ValidationAttente";
import { StatistiqueAcheteur } from "@/pages/dashboard/acheteur/StatistiqueAcheteur";
import { CommandeAttente } from "@/pages/dashboard/acheteur/CommandeAttente";
import { StatFournisseur } from "@/pages/dashboard/acheteur/StatFournisseur";
import { StatValidation } from "@/pages/dashboard/acheteur/StatValidation";
import { StatCommande } from "@/pages/dashboard/acheteur/StatCommande";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

export default function DashboardAdmin() {
  const form = useForm({
    defaultValues: {
      date: new Date().toISOString().split("T")[0], // Date par défaut (aujourd'hui)
    },
  });

  const [data, setData] = useState<any>(null);
  const selectedDate = form.watch("date"); // Récupère la date sélectionnée

  useEffect(() => {
    if (!selectedDate) return;

    const fetchData = async () => {
      try {
        const response = await fetch(`/api/dashboard?date=${selectedDate}`);
        if (!response.ok) throw new Error("Problème de réponse serveur");
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      }
    };

    fetchData();
  }, [selectedDate]); // Déclenche useEffect quand la date change

  return (
    <AppLayout title="Tableau de bord">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground">Bienvenue sur votre plateforme de gestion d'achat</p>
          <Form {...form}>
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date de la demande</FormLabel>
                  <FormControl>
                    <Input id="date" type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Form>
        </div>

        <span className="text-primary">Validations</span>
        <StatValidation data={data?.validations || {}} />
        <span className="text-primary">Commandes</span>
        <StatCommande data={data?.commandes || {}} />
        <StatFournisseur data={data?.fournisseurCount || 0} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ValidationAttente />
          <CommandeAttente />
        </div>

        <StatistiqueAcheteur />
      </div>
    </AppLayout>
  );
}
