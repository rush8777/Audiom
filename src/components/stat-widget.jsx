import { Card } from "@/components/ui/card"
import { RadialProgress } from "@/components/ui/radial-progress"
import { TrendingUp, TrendingDown } from "lucide-react"

function StatWidget({ label, badge, badgeColor, badgeDot, currentLabel, currentValue, trend, pctOfGlobal, value }) {
  return (
    <Card className="p-3">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-[11px] text-muted-foreground">{label}</p>
          <div className="mt-1.5 flex items-center gap-1.5">
            {badgeDot && <span className="h-1.5 w-1.5 rounded-full" style={{ background: badgeColor }} />}
            <span className="text-[11px] font-medium text-foreground">{badge}</span>
          </div>

          <p className="mt-2.5 text-[9px] uppercase tracking-wide text-muted-foreground">
            {currentLabel}
          </p>
          <div className="mt-0.5 flex items-center gap-0.5">
            <span className="text-xs font-semibold text-teal-bright">{currentValue}</span>
            {trend === "up" ? (
              <TrendingUp className="h-2.5 w-2.5 text-teal-bright" />
            ) : (
              <TrendingDown className="h-2.5 w-2.5 text-pink" />
            )}
          </div>
        </div>

        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
          <RadialProgress value={value} size={44} stroke={4} />
        </div>
      </div>
      <div className="-mt-1 flex justify-end">
        <div className="text-right">
          <p className="text-[8px] leading-tight text-muted-foreground">% OF GLOBAL</p>
          <p className="text-[11px] font-semibold text-teal-bright">{pctOfGlobal}</p>
        </div>
      </div>
    </Card>
  )
}

export { StatWidget }
