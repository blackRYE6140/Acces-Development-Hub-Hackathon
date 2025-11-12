import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Edit, Trash, Grid, List } from "lucide-react";
import axiosInstance from "@/utils/axiosInstance";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/components/ui/use-toast";

export function UserList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState<any[]>([
    { id: 1, name: "Alice Dupont", email: "alice@example.com", departement: "IT", role: "Admin", status: "Actif", image: "" },
    { id: 2, name: "Jean Martin", email: "jean@example.com", departement: "RH", role: "Utilisateur", status: "Inactif", image: "" },
    { id: 3, name: "Sophie Durant", email: "sophie@example.com", departement: "Finance", role: "Utilisateur", status: "Actif", image: "" }
  ]);
  const [viewMode, setViewMode] = useState("list");
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);

  const handleUserClick = (user: any) => {
    setSelectedUser(user);
    setIsRoleModalOpen(true);
  };

  const handleRoleChange = (newRole: string) => {
    setUsers(users.map(user => user.id === selectedUser.id ? { ...user, role: newRole } : user));
    setIsRoleModalOpen(false);
    setSelectedUser(null);
    toast({
      title: "Succès",
      description: "Changement de rôle avec succès.",
    });
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.departement.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card>
      <CardContent>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between m-6">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un utilisateur..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline">
            <Grid className="h-5 w-5" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4 ">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              onClick={() => handleUserClick(user)}
              className="bg-background border rounded-lg p-4 flex flex-col gap-2 items-center text-center cursor-pointer hover:bg-muted/50 transition-all"
            >
              <img src={user.image || "/placeholder-user.png"} className="w-20 h-20 rounded-full mb-2" />
              <h3 className="font-semibold text-lg">{user.name}</h3>
              <p className="text-sm text-gray-500">{user.email}</p>
              <p className="text-sm">{user.departement}</p>
              <p className="text-primary font-light">{user.role}</p>
              <span className={`mt-2 sm:mt-0 px-2 py-1 text-xs rounded-full text-white ${user.status === "Actif" ? "bg-green-500" : "bg-red-500"}`}>
                {user.status}
              </span>
            </div>
          ))}
        </div>

        {isRoleModalOpen && selectedUser && (
          <div className="fixed z-50 inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="min-w-[350px] bg-background p-6 rounded-lg shadow-lg">
              <h3 className="text-center text-primary py-2 font-semibold mb-2">{selectedUser.name}</h3>
              <Select onValueChange={(value) => handleRoleChange(value)} defaultValue={selectedUser.role}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ADMIN">Administrateur</SelectItem>
                  <SelectItem value="EMPLOYE">Employe</SelectItem>
                  <SelectItem value="ACHETEUR">Résponsable d'achats</SelectItem>
                  <SelectItem value="COMPTABLE">Comptable</SelectItem>
                  <SelectItem value="LOGISTIQUE">Logistique</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={() => setIsRoleModalOpen(false)} className="mt-4 w-full">Annuler</Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card >
  );
}
