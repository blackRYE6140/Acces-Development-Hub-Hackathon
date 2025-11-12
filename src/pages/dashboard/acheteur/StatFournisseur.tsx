import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart, Clock, CheckCircle, AlertTriangle } from "lucide-react"
import { Badge } from "@/components/ui/badge" // Assurez-vous d'importer la composante Badge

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

export function StatFournisseur({data} : {data : number}) {
  return (
    <div className="grid">
      <StatCard
        title="Total des fournisseurs"
        value={data || 0}
        percentage={14}
        icon={<ShoppingCart className="h-4 w-4 text-muted-foreground" />}
      />
      
    </div>
  );
}