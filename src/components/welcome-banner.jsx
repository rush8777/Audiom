import { Card } from "@/components/ui/card"

function WelcomeBanner() {
  return (
    <Card
      className="relative overflow-hidden border-0 p-4 h-[20vh] "
      style={{
        background:
          "radial-gradient(120% 160% at 15% 30%, #8b3df0 0%, #5b2ea3 28%, #2a1d4a 58%, #15121f 100%)",
      }}
    >
      <div className="flex items-center justify-between pt-8">
        <div className="flex align-items-center gap-3">
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-white/10">
            <img
              src="https://i.pravatar.cc/120?img=12"
              alt="Paul"
              className="h-full w-full object-cover grayscale"
            />
          </div>
          <div>
            <p className="text-[11px] text-white/60">19 July, 2024</p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              Welcome to Beatclap, Paul!
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-white">$3245.00</p>
          <p className="mt-0.5 text-[10px] text-white/60">Credit Available</p>
        </div>
      </div>
    </Card>
  )
}

export { WelcomeBanner }
