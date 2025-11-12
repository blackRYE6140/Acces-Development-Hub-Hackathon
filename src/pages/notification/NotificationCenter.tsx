import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Bell, CheckCircle, AlertTriangle, Info, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

type NotificationType = "info" | "warning" | "success" | "error"

type Notification = {
  id: string
  title: string
  description: string
  time: string
  date: string
  read: boolean
  type: NotificationType
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Nouvelle demande d'achat",
      description:
        "Sophie Martin a soumis une nouvelle demande d'achat pour du matériel informatique d'une valeur de 1 200 €.",
      time: "10:23",
      date: "Aujourd'hui",
      read: false,
      type: "info",
    },
    {
      id: "2",
      title: "Demande approuvée",
      description:
        "Votre demande d'achat #REQ-2023-047 pour une formation professionnelle a été approuvée par Thomas Dubois.",
      time: "09:15",
      date: "Aujourd'hui",
      read: false,
      type: "success",
    },
    {
      id: "3",
      title: "Rappel: Validation en attente",
      description:
        "3 demandes sont en attente de votre validation depuis plus de 48 heures. Veuillez les traiter rapidement.",
      time: "Hier",
      date: "17:30",
      read: true,
      type: "warning",
    },
    {
      id: "4",
      title: "Livraison confirmée",
      description:
        "La commande #PO-2023-002 pour des fournitures de bureau a été livrée et confirmée par le département Admin.",
      time: "Hier",
      date: "14:45",
      read: true,
      type: "info",
    },
    {
      id: "5",
      title: "Budget dépassé",
      description: "Le département Marketing a dépassé son budget mensuel alloué de 5%. Une révision est nécessaire.",
      time: "15/03/2023",
      date: "11:20",
      read: true,
      type: "error",
    },
    {
      id: "6",
      title: "Nouveau fournisseur ajouté",
      description: "Le fournisseur 'TechSolutions' a été ajouté à la liste des fournisseurs approuvés.",
      time: "14/03/2023",
      date: "16:05",
      read: true,
      type: "info",
    },
    {
      id: "7",
      title: "Mise à jour du système",
      description:
        "Une mise à jour du système est prévue ce weekend. Le système sera indisponible de samedi 22h à dimanche 2h.",
      time: "13/03/2023",
      date: "09:30",
      read: true,
      type: "warning",
    },
  ])

  const [activeTab, setActiveTab] = useState("all")

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((notification) => (notification.id === id ? { ...notification, read: true } : notification)),
    )
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map((notification) => ({ ...notification, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((notification) => notification.id !== id))
  }

  const clearAllNotifications = () => {
    setNotifications([])
  }

  const filteredNotifications = notifications.filter((notification) => {
    if (activeTab === "all") return true
    if (activeTab === "unread") return !notification.read
    return notification.type === activeTab
  })

  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case "info":
        return <Info className="h-5 w-5 text-blue-500" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-amber-500" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "error":
        return <AlertCircle className="h-5 w-5 text-red-500" />
    }
  }

  const unreadCount = notifications.filter((n) => !n.read).length
  const infoCount = notifications.filter((n) => n.type === "info").length
  const warningCount = notifications.filter((n) => n.type === "warning").length
  const successCount = notifications.filter((n) => n.type === "success").length

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardDescription>Consultez et gérez toutes vos notifications</CardDescription>
          </div>
          <div className="flex gap-2">
            {unreadCount > 0 && (
              <Button variant="outline" onClick={markAllAsRead}>
                Tout marquer comme lu
              </Button>
            )}
            <Button variant="outline" onClick={clearAllNotifications}>
              Effacer tout
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-4 grid w-full grid-cols-5">
            <TabsTrigger value="all" className="relative">
              Tous
              {notifications.length > 0 && <Badge className="ml-1">{notifications.length}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="unread" className="relative">
              Non lus
              {unreadCount > 0 && <Badge className="ml-1">{unreadCount}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="info" className="relative">
              Info
              {infoCount > 0 && <Badge className="ml-1">{infoCount}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="warning" className="relative">
              Alertes
              {warningCount > 0 && <Badge className="ml-1">{warningCount}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="success" className="relative">
              Succès
              {successCount > 0 && <Badge className="ml-1">{successCount}</Badge>}
            </TabsTrigger>
          </TabsList>
          <TabsContent value={activeTab}>
            <div className="space-y-4">
              {filteredNotifications.length > 0 ? (
                filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={cn("flex gap-4 rounded-lg border p-4", !notification.read && "bg-muted/50")}
                  >
                    <div className="mt-1">{getNotificationIcon(notification.type)}</div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium">{notification.title}</h4>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>
                            {notification.date} {notification.time}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{notification.description}</p>
                      <div className="flex gap-2 pt-2">
                        {!notification.read && (
                          <Button variant="outline" size="sm" onClick={() => markAsRead(notification.id)}>
                            Marquer comme lu
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" onClick={() => deleteNotification(notification.id)}>
                          Supprimer
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Bell className="mb-4 h-12 w-12 text-muted-foreground" />
                  <h3 className="mb-2 text-lg font-medium">Aucune notification</h3>
                  <p className="text-sm text-muted-foreground">Vous n'avez aucune notification dans cette catégorie.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

