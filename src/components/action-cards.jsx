import { Card } from "@/components/ui/card"
import { Disc, Users, ChevronRight } from "lucide-react"
import { Link } from "react-router-dom"

function ActionCard({ icon: Icon, title, subtitle, href, onClick }) {
  const card = (
    <>
      <div className="flex flex-col gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary">
          <Icon className="h-3.5 w-3.5 text-foreground" strokeWidth={1.75} />
        </div>
        <div>
          <p className="text-[13px] font-semibold text-foreground">{title}</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <ChevronRight className="mt-1 h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </>
  )

  if (href) {
    return (
      <Link
        to={href}
        onClick={onClick}
        className="block text-inherit no-underline"
      >
        <Card className="group flex w-55 min-w-0 cursor-pointer items-start justify-between p-3.5 transition-colors hover:bg-card/70">
          {card}
        </Card>
      </Link>
    )
  }

  return (
    <Card
      onClick={onClick}
      className="group flex w-55 min-w-0 cursor-pointer items-start justify-between p-3.5 transition-colors hover:bg-card/70"
    >
      {card}
    </Card>
  )
}

function ActionCards() {
  return (
    <div className="flex gap-2 items-start">
      <ActionCard icon={Disc} title="Free Singing" subtitle="Practice vocals realtime" href="/free-singing" />
      <ActionCard icon={Users} title="Invite Team" subtitle="Invite users to use your account" />
    </div>
  )
}

export { ActionCards }
