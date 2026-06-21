import { Home, Folder, Search, Settings, Tv, DollarSign, Building2, Link2, HelpCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: Home, active: true },
  { icon: Folder, active: false },
  { icon: Search, active: false },
  { icon: Settings, active: false },
  { icon: Tv, active: false },
  { icon: DollarSign, active: false },
  { icon: Building2, active: false },
  { icon: Link2, active: false },
]

function Sidebar() {
  return (
    <aside className="flex h-full w-18 shrink-0 flex-col items-center justify-between border-r border-sidebar-border bg-sidebar py-3">
      <div className="flex flex-col items-center gap-1">
        <div className="mb-2.5 h-7 w-7 overflow-hidden rounded-full ring-1 ring-border">
          <img
            src="https://i.pravatar.cc/64?img=12"
            alt="User avatar"
            className="h-full w-full object-cover"
          />
        </div>
        {navItems.map((item, i) => (
          <button
            key={i}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
              item.active
                ? "bg-sidebar-active text-foreground"
                : "text-muted-foreground hover:bg-sidebar-active/60 hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4" strokeWidth={1.75} />
          </button>
        ))}
      </div>
      <button className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-sidebar-active/60 hover:text-foreground">
        <HelpCircle className="h-4 w-4" strokeWidth={1.75} />
      </button>
    </aside>
  )
}

export { Sidebar }
