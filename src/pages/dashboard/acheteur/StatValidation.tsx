import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart, Clock, CheckCircle, AlertTriangle } from "lucide-react"
import { Badge } from "@/components/ui/badge" // Assurez-vous d'importer la composante Badge
import { useState } from "react";

interface StatCardProps {
  title: string;
  value: number;
  percentage: number;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, percentage, icon }) => {
  // Déterminer la couleur du badge en fonction du pourcentage
  const isPositive = percentage >= 0;
  const badgeColor = isPositive ? "success" : "destructive";
  const iconDiv = isPositive ? <CheckCircle className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="mt-4 flex justify-between items-center">
          <div className="text-2xl font-bold">{value}</div>
          <Badge variant={badgeColor} className="mt-2 flex w-max items-center">
            {iconDiv}
            <span className={`ml-1 text-xs $(colorText)`}>{percentage}% </span>
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export function StatValidation({ data }: { data: any }) {

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total"
        value={data.total || 0}
        percentage={1}
        icon={<ShoppingCart className="h-4 w-4 text-muted-foreground" />}
      />
      <StatCard
        title="En attente"
        value={data.enAttente || 0}
        percentage={2}
        icon={<Clock className="h-4 w-4 text-muted-foreground" />}
      />
      <StatCard
        title="Approuvées"
        value={data.valide || 0}
        percentage={3}
        icon={<CheckCircle className="h-4 w-4 text-muted-foreground" />}
      />
      <StatCard
        title="Rejetées"
        value={data.rejete || 0}
        percentage={4}
        icon={<AlertTriangle className="h-4 w-4 text-muted-foreground" />}
      />
    </div>
  );
}
