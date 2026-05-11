import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "destructive" | "black"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "border-transparent bg-neutral-900 text-white hover:bg-neutral-800": variant === "default" || variant === "black",
          "border-transparent bg-neutral-100 text-neutral-900 hover:bg-neutral-200": variant === "secondary",
          "border-neutral-200 bg-transparent text-neutral-700": variant === "outline",
          "border-transparent bg-red-500 text-white hover:bg-red-600": variant === "destructive",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
