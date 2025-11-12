import type React from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import {
  LayoutDashboard,
  FileText,
  History,
  Users,
  Settings,
  User,
  Bell,
  Check,
  Command,
  CopySlash
} from "lucide-react";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> { }

export function Sidebar({ className, ...props }: SidebarProps) {
  const location = useLocation();
  const { user } = useAuth();

  const routes = [
    {
      label: "Tableau de bord",
      icon: LayoutDashboard,
      href: "/",
      active: location.pathname === "/",
      allowedRoles: ["ADMIN", "EMPLOYE", "ACHETEUR", "COMPTABLE", "LOGISTIQUE"],
    },
    {
      label: "Demandes d'achat",
      icon: FileText,
      href: "/demandes",
      active: location.pathname === "/demandes",
      allowedRoles: ["EMPLOYE"],
    },
    {
      label: "Historique",
      icon: History,
      href: "/historiques",
      active: location.pathname === "/historiques",
      allowedRoles: ["EMPLOYE"],
    },
    {
      label: "Fournisseurs",
      icon: Users,
      href: "/fournisseurs",
      active: location.pathname === "/fournisseurs",
      allowedRoles: ["ADMIN", "ACHETEUR"],
    },
    {
      label: "Validation",
      icon: Check,
      href: "/validations",
      active: location.pathname === "/validations",
      allowedRoles: ["ACHETEUR", "ADMIN"],
    },
    {
      label: "Commandes",
      icon: Command,
      href: "/commandes",
      active: location.pathname === "/commandes",
      allowedRoles: ["ADMIN", "LOGISTIQUE", "ACHETEUR"],
    },
  
    {
      label: "Payements",
      icon: CopySlash,
      href: "/payements",
      active: location.pathname === "/payements",
      allowedRoles: ["ADMIN", "COMPTABLE"],
    },
    {
      label: "Utilisateurs",
      icon: User,
      href: "/utilisateurs",
      active: location.pathname === "/utilisateurs",
      allowedRoles: ["ADMIN"],
    },
    {
      label: "Notifications",
      icon: Bell,
      href: "/notifications",
      active: location.pathname === "/notifications",
      allowedRoles: ["ADMIN", "EMPLOYE", "ACHETEUR", "COMPTABLE", "LOGISTIQUE"],
    },
    {
      label: "Paramètres",
      icon: Settings,
      href: "/parametres",
      active: location.pathname === "/parametres",
      allowedRoles: ["ADMIN", "EMPLOYE", "ACHETEUR", "COMPTABLE", "LOGISTIQUE"],
    },
  ];

  // Filtrer les routes selon le rôle de l'utilisateur
  const filteredRoutes = routes.filter(route => user && route.allowedRoles.includes(user.role));

  return (
    <div className={cn("py-4 flex flex-col h-full", className)} {...props}>
      <div className="px-3 py-2 flex items-end gap-3">
        <img src="/favicon.ico" alt="Logo" width={40} height={40} />
        <h2 className="text-3xl font-semibold tracking-tight">Achat Flow</h2>
      </div>
      <div className="flex-1 px-3 py-2">
        <div className="space-y-1">
          {filteredRoutes.map((route) => (
            <Button
              key={route.href}
              variant={route.active ? "secondary" : "ghost"}
              className={cn("w-full justify-start", route.active ? "bg-secondary text-primary" : "")}
              asChild
            >
              <Link to={route.href}>
                <route.icon className="mr-2 h-4 w-4" />
                {route.label}
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
