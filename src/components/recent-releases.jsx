import { Card } from "@/components/ui/card"

const releases = [
  {
    title: "Surány Izabella",
    artist: "Varga Boglárka",
    gradient: "linear-gradient(160deg, #c4b5fd 0%, #8b5cf6 45%, #4c1d95 100%)",
  },
  {
    title: "Pikes Peak Gamers",
    artist: "Pick a Flower",
    gradient: "linear-gradient(160deg, #fde68a 0%, #f59e0b 45%, #b45309 100%)",
  },
  {
    title: "Animazement",
    artist: "Aoyama",
    gradient: "linear-gradient(160deg, #67e8f9 0%, #0891b2 45%, #1e1b4b 100%)",
  },
  {
    title: "ADA",
    artist: "Sound of you",
    gradient: "linear-gradient(160deg, #fefce8 0%, #e5e7eb 45%, #6b7280 100%)",
  },
]

function RecentReleases() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[13px] font-semibold text-foreground">Recent Releases</h2>
        <button className="rounded-md bg-secondary px-2 py-1 text-[10px] text-muted-foreground hover:text-foreground">
          Show All
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-5 gap-4 px-0">
        {releases.map((r) => (
          <Card key={r.title} className="overflow-hidden p-0">
            <div className="aspect-square w-full rounded-lg" style={{ background: r.gradient }} />
            <div className="px-3 py-2">
              <p className="truncate text-sm font-semibold text-foreground">{r.title}</p>
              <p className="truncate text-xs text-muted-foreground">{r.artist}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export { RecentReleases }
