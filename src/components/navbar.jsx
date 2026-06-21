import { Search, Disc3 } from "lucide-react"

function Navbar() {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between px-5">
      <div className="flex items-center gap-1.5">
        <Disc3 className="h-4 w-4 text-foreground" strokeWidth={1.75} />
        <span className="text-[13px] font-semibold tracking-tight">beatclap</span>
      </div>

      <div className="flex flex-1 items-center justify-end gap-3">
        <div className="relative w-full max-w-[220px]">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search"
            className="h-7 w-full rounded-md border border-border bg-card pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
        <div className="h-6 w-6 shrink-0 overflow-hidden rounded-full ring-1 ring-border">
          <img
            src="https://i.pravatar.cc/64?img=12"
            alt="User avatar"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </header>
  )
}

export { Navbar }
