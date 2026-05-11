import { Bot, ClipboardType, ListChecks, Medal } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { statCards } from "@/data/candidates"

const icons = {
  bot: Bot,
  clipboard: ClipboardType,
  listChecks: ListChecks,
  medal: Medal,
}

export function StatCards() {
  return (
    <div className="grid grid-cols-4 gap-4 w-full">
      {statCards.map((card) => {
        const Icon = icons[card.icon]
        return (
          <Card key={card.label} className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-neutral-900">{card.label}</span>
                <Icon className="h-4 w-4 text-neutral-500" />
              </div>
              <div className="text-2xl font-bold text-neutral-900">{card.value}</div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
