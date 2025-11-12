import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { AppLayout } from "@/pages/layout/AppLayout";
import { ValidationAttente } from "./ValidationAttente";
import { StatistiqueAcheteur } from "./StatistiqueAcheteur";
import { CommandeAttente } from "./CommandeAttente";
import { StatFournisseur } from "./StatFournisseur";
import { StatValidation } from "./StatValidation";
import { StatCommande } from "./StatCommande";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import axiosInstance from "@/utils/axiosInstance";

interface Validations {
  total: number;
  enAttente: number;
  valide: number;
  rejete: number;
}

export default function DashboardAcheteur() {
  const form = useForm({
    defaultValues: {
      date: new Date().toISOString().split("T")[0], // Date par défaut (aujourd'hui)
    },
  });

  const [data, setData] = useState(null);
  const [commandes, setCommandes] = useState({
    total: 0,
    enAttente: 0,
    valide: 0,
    rejete: 0
  });
  const [validations, setValidations] = useState({
    total: 0,
    enAttente: 0,
    valide: 0,
    rejete: 0
  });
  const [frCount, setFrCount] = useState(0);
  const [loading, setLoading] = useState(false); // Ajout de l'état de chargement
  const [error, setError] = useState<string | null>(null); // Ajout de l'état d'erreur
  const selectedDate = form.watch("date");

  useEffect(() => {
    if (!selectedDate) return;

    const fetchData = async () => {
      setLoading(true); // Début du chargement
      setError(null); // Réinitialiser l'erreur avant chaque nouvelle requête

      try {
        const response = await axiosInstance.post("/responsable/dashboard", { date: selectedDate });
        const result = response.data;

        setData(result);
        setCommandes(result.commandes);
        setValidations(result.validations);
        setFrCount(result.fournisseurCount);
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
        setError("Erreur lors de la récupération des données"); // Gestion de l'erreur
      } finally {
        setLoading(false); // Fin du chargement
      }
    };

    fetchData();
  }, [selectedDate]);

  return (
    <AppLayout title="Tableau de bord">
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground">Bienvenue sur votre plateforme de gestion d'achat</p>

          {/* Sélection de la date */}
          <Form {...form}>
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input id="date" type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Form>
        </div>

        {/* Affichage de l'erreur */}
        {error && <div className="text-red-500 mb-4">{error}</div>}

        {/* Affichage du chargement */}
        {loading ? (
          <div className="text-primary">Chargement...</div>
        ) : (
          <>
            <span className="text-primary">Validations</span>
            <StatValidation data={validations} />

            <span className="text-primary">Commandes</span>
            <StatCommande data={commandes} />

            <StatFournisseur data={frCount} />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <ValidationAttente />
              <CommandeAttente />
            </div>

            {/* <StatistiqueAcheteur /> */}
          </>
        )}
      </div>
    </AppLayout>
  );
}
