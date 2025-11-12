import DashboardAcheteur from "./acheteur/DashboardAcheteur";
import DashboardAdmin from "./admin/DashboardAdmin";
import DashboardComptable from "./comptable/DashboardComptable";
import DashboardEmploye from "./employe/DashboardEmploye";
import DashboardLogistique from "./logistique/DashboardLogistique";

export default function Dashboard() {
  const userData = localStorage.getItem("user");

  if (!userData) {
    window.location.href = "/auth/login";
    return null;
  }

  let user;
  try {
    user = JSON.parse(userData);
  } catch (error) {
    console.error("Erreur lors du parsing des données utilisateur :", error);
    window.location.href = "/auth/login";
    return null;
  }

  switch (user.role) {
    case "EMPLOYE":
      return <DashboardEmploye />;
    case "ACHETEUR":
      return <DashboardAcheteur />;
    case "LOGISTIQUE":
      return <DashboardLogistique />;
    case "ADMIN":
      return <DashboardAdmin />;
    case "COMPTABLE":
      return <DashboardComptable />;
    default:
      console.error("Rôle inconnu :", user.role);
      window.location.href = "/auth/login";
      return null;
  }
}
