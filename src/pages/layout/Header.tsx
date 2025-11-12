import * as DialogPrimitive from "@radix-ui/react-dialog"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { Sidebar } from "@/pages/layout/Sidebar"
import { NotificationDropdown } from "./NotificationDropdown"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserNav } from "./UserNav"

export function Header({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background px-2 md:px-6">
      <div className="flex items-center lg:hidden">
        {/* Dialog as Drawer Trigger */}
        <DialogPrimitive.Root>
          <DialogPrimitive.Trigger asChild>
            <Button variant="outline" size="icon" className="mr-2">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </DialogPrimitive.Trigger>

          {/* Dialog Content as Drawer */}
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="fixed inset-0 bg-black/50 z-40" />
            <DialogPrimitive.Content
              className="fixed left-0 top-0 z-50 w-[300px] h-full bg-background  shadow-lg transition-all duration-300"
            >
              <DialogPrimitive.DialogTitle></DialogPrimitive.DialogTitle>
              <Sidebar />
              {/* Close Button */}
              <DialogPrimitive.Close className="absolute top-4 right-4 text-white">
                <span className="sr-only">Close</span>
              </DialogPrimitive.Close>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>

        {/* Title for mobile */}
        <span className="text-[3vw] md:text-2xl font-semibold">{title}</span>
      </div>

      {/* Title for desktop */}
      <div className="hidden lg:block">
        <span className="text-[3vw] md:text-2xl font-semibold">{title}</span>
      </div>

      {/* Right side controls (notifications, theme toggle, user nav) */}
      <div className="flex items-center gap-3">
        <NotificationDropdown />
        <ThemeToggle />
        <UserNav />
      </div>
    </header>
  )
}
