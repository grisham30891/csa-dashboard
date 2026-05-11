import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Bot,
  UsersRound,
  Trophy,
  Medal,
  ChevronRight,
} from "lucide-react"

interface NavItem {
  label: string
  icon: React.ComponentType<{ className?: string }>
  href: string
  active?: boolean
}

const navItems: NavItem[] = [
  { label: "Dashboards", icon: LayoutDashboard, href: "#dashboards" },
  { label: "Candidates", icon: Bot, href: "#candidates", active: true },
  { label: "Groups", icon: UsersRound, href: "#groups" },
  { label: "Competitions", icon: Trophy, href: "#competitions" },
  { label: "National Squad", icon: Medal, href: "#national-squad" },
]

export function Sidebar() {
  return (
    <aside className="flex flex-col h-screen w-48 bg-[#FAFAFA] border-r border-neutral-200 shrink-0">
      {/* Header */}
      <div className="flex flex-col gap-4 px-3 pt-3 pb-0">
        <div className="flex items-center gap-2 px-2 py-2">
          {/* Logo */}
          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-neutral-900 text-white shrink-0">
            <span className="text-xs font-bold">CO</span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-bold text-neutral-900 leading-tight truncate">CYBER</span>
            <span className="text-xs font-bold text-neutral-900 leading-tight truncate">OLYMPIANS</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 pt-2">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-normal transition-colors",
                    item.active
                      ? "bg-neutral-100 text-neutral-900 font-medium"
                      : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                  {item.label === "Dashboards" && (
                    <ChevronRight className="ml-auto h-3 w-3 text-neutral-400" />
                  )}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="px-3 pb-3 pt-2 border-t border-neutral-200 mt-auto">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-neutral-500 font-medium">Powered by</span>
          <span className="text-xs font-bold text-neutral-900 tracking-wider">CYBERPROAI</span>
        </div>
      </div>
    </aside>
  )
}
