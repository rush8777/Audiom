import { Route, Routes } from "react-router-dom"
import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { StatsRow } from "@/components/stats-row"
import { WelcomeBanner } from "@/components/welcome-banner"
import { ActionCards } from "@/components/action-cards"
import { RecentReleases } from "@/components/recent-releases"
import { StatWidget } from "@/components/stat-widget"
import { TotalStreams } from "@/components/total-streams"
import VocalMonitor from "@/vocal-monitor/pages/VocalMonitor"

function Dashboard() {
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <Sidebar />

      <div className="flex h-full flex-1 flex-col overflow-y-auto">
        <Navbar />

        <main className="grid flex-1 grid-cols-[1fr_350px] gap-3 px-15 pb-5 pt-1">
          {/* Left / main column */}
          <div className="flex flex-col gap-3">
            <StatsRow />
            <WelcomeBanner />
            <ActionCards />
            <RecentReleases />
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-3">
            <StatWidget
              label="Top Retailer"
              badge="Spotify"
              badgeDot
              badgeColor="#1ed760"
              currentLabel="Current"
              currentValue="887,323"
              trend="up"
              pctOfGlobal="38%"
              value={38}
            />
            <StatWidget
              label="Top Territory"
              badge="Brazil"
              currentLabel="Current"
              currentValue="245,905"
              trend="up"
              pctOfGlobal="63%"
              value={63}
            />
            <StatWidget
              label="Listener Behaviour"
              badge="Passive"
              currentLabel="Active"
              currentValue="77%"
              trend="down"
              pctOfGlobal="23%"
              value={77}
            />
            <TotalStreams />
          </div>
        </main>
      </div>
    </div>
  )
}

function BrowserChrome() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-[#000] p-6">
      <div className="flex h-[760px] w-full max-w-[1180px] flex-col overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] shadow-2xl">
        {/* Title bar */}
        <div className="flex h-9 shrink-0 items-center gap-3 border-b border-[#1f1f1f] bg-[#161616] px-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-2 text-[#6b6b6b]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="16" rx="2"/></svg>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
          </div>
          <div className="flex flex-1 items-center justify-center" />
          <div className="flex items-center gap-2.5 text-[#6b6b6b]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/></svg>
          </div>
        </div>
        <div className="flex-1 overflow-hidden">
          <Dashboard />
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/free-singing" element={<VocalMonitor />} />
    </Routes>
  )
}

export default App
