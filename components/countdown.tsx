"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Calendar, MapPin, Radio } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  COPEN_START_MS,
  ConferencePhase,
  LIVE_DAYS,
  getConferencePhase,
} from "@/lib/conference-status"

function format(n: number) {
  return n.toString().padStart(2, "0")
}

export function Countdown() {
  const [phase, setPhase] = useState<ConferencePhase>("countdown")
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 })

  useEffect(() => {
    const update = () => {
      const now = Date.now()
      const currentPhase = getConferencePhase(now)
      setPhase(currentPhase)

      const diff = Math.max(COPEN_START_MS - now, 0)
      const d = Math.floor(diff / (1000 * 60 * 60 * 24))
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24)
      const m = Math.floor((diff / (1000 * 60)) % 60)
      const s = Math.floor((diff / 1000) % 60)
      setTime({ d, h, m, s })
    }

    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  if (phase === "day1" || phase === "day2" || phase === "day3") {
    const info = LIVE_DAYS[phase]
    return (
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:from-emerald-950/30 dark:via-slate-900 dark:to-sky-950/30 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs sm:text-sm font-bold uppercase tracking-wider">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600" />
              </span>
              <Radio className="w-3.5 h-3.5" />
              <span>{info.dayLabel} is Live</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-foreground">
              COPEN 14 – {info.dayLabel} in Progress
            </h3>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm text-muted-foreground font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-primary" />
                <span>{info.dateLabel}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-primary" />
                <span>VLTC, MNIT Jaipur</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
              {info.highlights}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="font-semibold shadow-sm">
                <Link href={info.scheduleHref} className="inline-flex items-center gap-2">
                  <span>View {info.dayLabel} Program Schedule</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (phase === "completed") {
    return (
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <div className="rounded-2xl border border-border bg-muted/40 p-6 sm:p-8 shadow-xs space-y-3">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-foreground">
              COPEN 14 Concluded Successfully
            </h3>
            <p className="text-sm text-muted-foreground">
              18 – 20 December 2026 • Malaviya National Institute of Technology Jaipur
            </p>
            <div className="pt-2">
              <Button asChild size="default" className="font-semibold">
                <Link href="/program" className="inline-flex items-center gap-2">
                  <span>View Programme Schedule</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-2xl md:text-3xl font-semibold mb-8">COPEN 14 begins in</h3>
        <div className="flex justify-center gap-4 md:gap-6">
          {[
            { label: "Days", value: time.d },
            { label: "Hours", value: time.h },
            { label: "Minutes", value: time.m },
            { label: "Seconds", value: time.s },
          ].map((b) => (
            <div key={b.label} className="px-4 py-3 rounded bg-muted min-w-20">
              <div className="text-3xl md:text-4xl font-bold tabular-nums">{format(b.value)}</div>
              <div className="text-xs text-muted-foreground mt-1">{b.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
