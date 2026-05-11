import { useState } from "react"
import {
  Search,
  BriefcaseBusiness,
  Crown,
  SquareCheck,
  Users,
  Plus,
  PanelLeft,
  ChevronRight,
} from "lucide-react"
import { Sidebar } from "@/components/Sidebar"
import { StatCards } from "@/components/StatCards"
import { CandidatesTable } from "@/components/CandidatesTable"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { candidates } from "@/data/candidates"
import { cn } from "@/lib/utils"

export function Dashboard() {
  const [search, setSearch] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const filtered = candidates.filter(
    (c) =>
      c.handle.toLowerCase().includes(search.toLowerCase()) ||
      c.fullName.toLowerCase().includes(search.toLowerCase()) ||
      c.primarySkills.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white">
      {sidebarOpen && <Sidebar />}
      <main className="flex flex-col flex-1 min-w-0 overflow-hidden border-l border-neutral-200">
        <header className="flex items-center gap-3 px-4 h-12 border-b border-neutral-200 bg-white shrink-0">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <PanelLeft className="h-4 w-4 text-neutral-500" />
          </Button>
          <Separator orientation="vertical" className="h-5" />
          <nav className="flex items-center gap-1 text-sm">
            <span className="text-neutral-500">Dashboard</span>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <span className="text-neutral-900 font-medium">Candidates</span>
          </nav>
        </header>
        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-1">
                <div className="relative w-[250px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                  <Input type="text" placeholder="Search" className="pl-9 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <BriefcaseBusiness className="h-4 w-4" />
                  Primary Skill
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Crown className="h-4 w-4" />
                  Score Range
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <SquareCheck className="h-4 w-4" />
                  Status
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Users className="h-4 w-4" />
                  Groups
                </Button>
              </div>
              <Button size="sm" className="gap-1.5">
                <Plus className="h-4 w-4" />
                Add
              </Button>
            </div>
            <StatCards />
            <CandidatesTable candidates={filtered} />
            {filtered.length === 0 && (
              <div className={cn("text-center py-12 text-neutral-500 text-sm")}>
                No candidates found matching "{search}"
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
