import { Card } from "@/components/ui/card"

const stats = [
  { label: "Total Releases", value: "24,953" },
  { label: "Total Tracks", value: "129,831" },
  { label: "Total Videos", value: "11,321" },
]

function StatsRow() {
  return (
    <Card className="flex divide-x divide-border p-0">
      {stats.map((s) => (
        <div key={s.label} className="flex-1 px-4 py-2.5">
          <p className="text-[11px] text-muted-foreground">{s.label}</p>
          <p className="mt-1 text-base font-semibold text-teal-bright">{s.value}</p>
        </div>
      ))}
    </Card>
  )
}

export { StatsRow }
