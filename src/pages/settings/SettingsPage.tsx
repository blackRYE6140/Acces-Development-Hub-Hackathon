import { useEffect, useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/theme-toggle"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useTheme } from "@/components/theme-provider"

export function SettingsPage() {
  const { theme } = useTheme()
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [language, setLanguage] = useState("fr")
  const [user, setUser] = useState({
    name: "",
    email: "",
    role: "",
    departement: ""
  });

  const takeUser = () => {
    const user = JSON.parse(localStorage.getItem("user") || "")
    if (user) setUser(user);
  }

  useEffect(() => {
    takeUser();
  }, [])

  return (
    <Tabs defaultValue="general" className="w-full">
      <TabsList className="grid w-full grid-cols-4 mb-8">
        <TabsTrigger value="general">Général</TabsTrigger>
        <TabsTrigger value="appearance">Apparence</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
        <TabsTrigger value="account">Compte</TabsTrigger>
      </TabsList>

      <TabsContent value="general" className="space-y-6">
        <Card>
          <CardHeader>
            <CardDescription>Configurez les paramètres généraux de l'application</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="language">Langue</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger id="language" className="w-full">
                    <SelectValue placeholder="Sélectionner une langue" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                  </SelectContent>
                </Select>
              </div>

            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button>Enregistrer les modifications</Button>
          </CardFooter>
        </Card>
      </TabsContent>

      <TabsContent value="appearance" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Apparence</CardTitle>
            <CardDescription>Personnalisez l'apparence de l'application</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Thème</Label>
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                  <div className="font-medium">Thème de l'application</div>
                  <div className="text-sm text-muted-foreground">
                    {theme === "dark" ? "Mode sombre" : theme === "light" ? "Mode clair" : "Système"}
                  </div>
                </div>
                <ThemeToggle />
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Densité d'affichage</Label>
              <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" className="justify-start">
                  Compacte
                </Button>
                <Button variant="secondary" className="justify-start">
                  Normale
                </Button>
                <Button variant="outline" className="justify-start">
                  Confortable
                </Button>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Animations</Label>
              <div className="flex items-center space-x-2">
                <Switch id="animations" defaultChecked />
                <Label htmlFor="animations">Activer les animations</Label>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button>Enregistrer les modifications</Button>
          </CardFooter>
        </Card>
      </TabsContent>

      <TabsContent value="notifications" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Paramètres de notifications</CardTitle>
            <CardDescription>Configurez comment et quand vous recevez des notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="notifications">Notifications</Label>
                <Switch id="notifications" checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
              </div>
              <p className="text-sm text-muted-foreground">Activez ou désactivez toutes les notifications</p>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-sm font-medium">Canaux de notification</h3>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="email-notifications">Notifications par email</Label>
                  <p className="text-sm text-muted-foreground">Recevez des notifications par email</p>
                </div>
                <Switch
                  id="email-notifications"
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                  disabled={!notificationsEnabled}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="push-notifications">Notifications push</Label>
                  <p className="text-sm text-muted-foreground">Recevez des notifications dans l'application</p>
                </div>
                <Switch
                  id="push-notifications"
                  checked={pushNotifications}
                  onCheckedChange={setPushNotifications}
                  disabled={!notificationsEnabled}
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-sm font-medium">Types de notification</h3>

              <div className="grid gap-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="new-requests">Nouvelles demandes</Label>
                  <Switch id="new-requests" defaultChecked disabled={!notificationsEnabled} />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="approvals">Approbations</Label>
                  <Switch id="approvals" defaultChecked disabled={!notificationsEnabled} />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="deliveries">Livraisons</Label>
                  <Switch id="deliveries" defaultChecked disabled={!notificationsEnabled} />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="system">Système</Label>
                  <Switch id="system" defaultChecked disabled={!notificationsEnabled} />
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button>Enregistrer les modifications</Button>
          </CardFooter>
        </Card>
      </TabsContent>

      <TabsContent value="account" className="space-y-6">
        {user && <Card>
          <CardHeader>
            <CardTitle>Informations du compte</CardTitle>
            <CardDescription>Mettez à jour vos informations personnelles</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nom complet</Label>
                <Input id="name" defaultValue={user.name} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue={user.email} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Rôle</Label>
                <Input id="title" defaultValue={user.role} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Département</Label>
                <Select defaultValue="achats">
                  <SelectTrigger id="department">
                    <SelectValue placeholder={user.departement}/>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="it">IT</SelectItem>
                    <SelectItem value="achats">Achats</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="rh">RH</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

          </CardContent>
          <CardFooter className="flex justify-end">
            <Button>Enregistrer les modifications</Button>
          </CardFooter>
        </Card>}

        <Card>
          <CardHeader>
            <CardTitle>Sécurité</CardTitle>
            <CardDescription>Mettez à jour votre mot de passe et les paramètres de sécurité</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Mot de passe actuel</Label>
                  <Input id="current-password" type="password" />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="new-password">Nouveau mot de passe</Label>
                    <Input id="new-password" type="password" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirmer le mot de passe</Label>
                    <Input id="confirm-password" type="password" />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Authentification à deux facteurs</Label>
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <div className="font-medium">Authentification à deux facteurs</div>
                    <div className="text-sm text-muted-foreground">
                      Protégez votre compte avec une couche de sécurité supplémentaire
                    </div>
                  </div>
                  <Button variant="outline">Configurer</Button>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button>Mettre à jour le mot de passe</Button>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  )
}

