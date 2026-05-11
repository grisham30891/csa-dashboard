import { TrendingUp, TrendingDown, Minus, MoreHorizontal } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Candidate } from "@/data/candidates"
import { cn } from "@/lib/utils"

interface CandidatesTableProps {
  candidates: Candidate[]
}

function RankIndicator({ change }: { change: Candidate["rankChange"] }) {
  if (change === "up") return <TrendingUp className="h-3.5 w-3.5 text-green-500 inline ml-1" />
  if (change === "down") return <TrendingDown className="h-3.5 w-3.5 text-red-500 inline ml-1" />
  return <Minus className="h-3.5 w-3.5 text-neutral-400 inline ml-1" />
}

function StatusBadge({ status }: { status: Candidate["status"] }) {
  return (
    <Badge
      variant={status === "National Squad" ? "default" : "outline"}
      className={cn(
        "font-medium",
        status === "National Squad" && "bg-neutral-900 text-white border-neutral-900",
        status !== "National Squad" && "text-neutral-600 border-neutral-300"
      )}
    >
      {status}
    </Badge>
  )
}

const MAX_VISIBLE_TAGS = 2

function TagList({ items, maxVisible = MAX_VISIBLE_TAGS }: { items: string[], maxVisible?: number }) {
  const visible = items.slice(0, maxVisible)
  const overflow = items.length - maxVisible
  return (
    <div className="flex flex-wrap gap-1">
      {visible.map((item) => (
        <Badge key={item} variant="outline" className="text-xs text-neutral-600 border-neutral-200">
          {item}
        </Badge>
      ))}
      {overflow > 0 && (
        <Badge variant="outline" className="text-xs text-neutral-500 border-neutral-200">+{overflow}</Badge>
      )}
    </div>
  )
}

export function CandidatesTable({ candidates }: CandidatesTableProps) {
  return (
    <div className="w-full rounded-lg border border-neutral-200 overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-neutral-200 bg-white">
            <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 w-16">Rank</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500">Handle</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500">Full Name</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500">Primary Skill</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500">Groups</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500">Status</th>
            <th className="px-4 py-3 text-right text-xs font-medium text-neutral-500">Total Score</th>
            <th className="px-4 py-3 w-10"></th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {candidates.map((candidate, index) => (
            <tr
              key={candidate.handle}
              className={cn(
                "border-b border-neutral-100 hover:bg-neutral-50 transition-colors",
                index === candidates.length - 1 && "border-b-0"
              )}
            >
              <td className="px-4 py-3">
                <span className="font-medium text-neutral-900">{candidate.rank}</span>
                <RankIndicator change={candidate.rankChange} />
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={candidate.avatarUrl} alt={candidate.handle} />
                    <AvatarFallback className="text-xs font-medium">{candidate.avatarFallback}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-neutral-900">{candidate.handle}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-neutral-700">{candidate.fullName}</td>
              <td className="px-4 py-3"><TagList items={candidate.primarySkills} /></td>
              <td className="px-4 py-3"><TagList items={candidate.groups} /></td>
              <td className="px-4 py-3"><StatusBadge status={candidate.status} /></td>
              <td className="px-4 py-3 text-right font-medium text-neutral-900">{candidate.totalScore.toLocaleString()}</td>
              <td className="px-4 py-3">
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <MoreHorizontal className="h-4 w-4 text-neutral-400" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
