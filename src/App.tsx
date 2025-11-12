import ProtectedRoute from "@/routes/ProtectedRoute";
import { ForgotPasswordForm } from "./pages/auth/login/ForgotPasswordForm";
import { ResetPasswordForm } from "./pages/auth/login/ResetPasswordForm";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import Dashboard from "@/pages/dashboard/Dashboard";
import Users from "@/pages/users/Users";
import Notifications from "@/pages/notification/Notifications";
import Settings from "@/pages/settings/Settings";
import Login from "@/pages/auth/login/Login";
import Register from "@/pages/auth/register/Register";
import Fournisseur from "./pages/fournisseur/Fournisseur";
import Demande from "@/pages/demande/Demande";
import Historique from "@/pages/historique/Historique";
import Commande from "./pages/commande/Commande";
import Validation from "./pages/validation/Validation";
import Payement from "./pages/payement/Payement";

function App() {
  const { isAuthenticated} = useAuth();

  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/auth/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/auth/register" element={isAuthenticated ? <Navigate to="/" replace /> : <Register />} />
      <Route
        path="/auth/forgot-password"
        element={isAuthenticated ? <Navigate to="/" replace /> : <ForgotPasswordForm />}
      />
      <Route path="/auth/reset-password" element={isAuthenticated ? <Navigate to="/" replace /> : <ResetPasswordForm />} />

      {/* Protected Routes avec des allowedRoles */}
      <Route
        path="/"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "EMPLOYE", "ACHETEUR", "COMPTABLE", "LOGISTIQUE"]}>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/demandes"
        element={
          <ProtectedRoute allowedRoles={["EMPLOYE"]}>
            <Demande />
          </ProtectedRoute>
        }
      />
      <Route
        path="/commandes"
        element={
          <ProtectedRoute allowedRoles={["ACHETEUR", "ADMIN","LOGISTIQUE"]}>
            <Commande />
          </ProtectedRoute>
        }
      />
      <Route
        path="/validations"
        element={
          <ProtectedRoute allowedRoles={["ACHETEUR", "ADMIN"]}>
            <Validation />
          </ProtectedRoute>
        }
      />
      <Route
        path="/historiques"
        element={
          <ProtectedRoute allowedRoles={["EMPLOYE"]}>
            <Historique />
          </ProtectedRoute>
        }
      />
      <Route
        path="/payements"
        element={
          <ProtectedRoute allowedRoles={["COMPTABLE", "ADMIN"]}>
            <Payement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/fournisseurs"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "ACHETEUR"]}>
            <Fournisseur />
          </ProtectedRoute>
        }
      />
     
      <Route
        path="/utilisateurs"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <Users />
          </ProtectedRoute>
        }
      />
      <Route
        path="/notifications"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "EMPLOYE", "ACHETEUR", "COMPTABLE", "LOGISTIQUE"]}>
            <Notifications />
          </ProtectedRoute>
        }
      />
      <Route
        path="/parametres"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "EMPLOYE", "ACHETEUR", "COMPTABLE", "LOGISTIQUE"]}>
            <Settings />
          </ProtectedRoute>
        }
      />

      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
