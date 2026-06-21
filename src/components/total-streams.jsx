import { Card } from "@/components/ui/card"
import { AreaChart, Area, ResponsiveContainer, YAxis } from "recharts"
import { ChevronRight } from "lucide-react"

const data = [
  { v: 20 },
  { v: 35 },
  { v: 25 },
  { v: 60 },
  { v: 45 },
  { v: 90 },
  { v: 70 },
  { v: 55 },
  { v: 75 },
  { v: 50 },
  { v: 30 },
  { v: 15 },
]

function TotalStreams() {
  return (
    <Card className="p-3">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold text-foreground">Total Streams</p>
          <p className="text-[10px] text-muted-foreground">Last 6 months</p>
        </div>
        <button className="flex items-center gap-0.5 text-[10px] text-muted-foreground hover:text-foreground">
          See Trends <ChevronRight className="h-2.5 w-2.5" />
        </button>
      </div>

      <div className="mt-1.5 h-24 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 0, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="streamGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2dd4bf" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#2dd4bf" stopOpacity={0} />
              </linearGradient>
            </defs>
            <YAxis hide domain={[0, 100]} />
            <Area
              type="monotone"
              dataKey="v"
              stroke="#2dd4bf"
              strokeWidth={2}
              fill="url(#streamGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-1.5 space-y-2 border-t border-border pt-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#1ed760]">
              <svg viewBox="0 0 24 24" className="h-2 w-2 fill-black">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.41c-.18.3-.57.39-.87.21-2.37-1.45-5.36-1.78-8.88-.97-.34.08-.68-.13-.76-.47-.08-.34.13-.68.47-.76 3.85-.88 7.16-.5 9.83 1.13.3.18.39.57.21.86zm1.22-2.72c-.23.37-.71.49-1.08.26-2.71-1.67-6.85-2.15-10.06-1.18-.42.13-.86-.11-.99-.52-.13-.42.11-.86.52-.99 3.67-1.11 8.24-.58 11.35 1.34.37.23.49.71.26 1.09zm.1-2.83C14.85 9.05 9.7 8.87 6.74 9.77c-.5.15-1.04-.13-1.19-.63-.15-.5.13-1.04.63-1.19 3.41-1.04 9.08-.83 12.66 1.27.45.27.6.85.33 1.3-.26.45-.85.6-1.26.34z"/>
              </svg>
            </span>
            <span className="text-[11px] text-foreground">Spotify</span>
          </div>
          <span className="text-[11px] text-muted-foreground">124,422</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-pink-600">
              <svg viewBox="0 0 24 24" className="h-2 w-2 fill-white">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/>
                <circle cx="12" cy="12" r="3.5"/>
              </svg>
            </span>
            <span className="text-[11px] text-foreground">Apple music</span>
          </div>
          <span className="text-[11px] text-muted-foreground">231,332</span>
        </div>
      </div>
    </Card>
  )
}

export { TotalStreams }
