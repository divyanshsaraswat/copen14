export type ConferencePhase = "countdown" | "day1" | "day2" | "day3" | "completed"

export interface LiveDayInfo {
  phase: "day1" | "day2" | "day3"
  dayId: "day1" | "day2" | "day3"
  dayLabel: string
  dateLabel: string
  highlights: string
  scheduleHref: string
}

/**
 * Target start timestamp configured for the landing countdown:
 * 18 December 2026, 09:00 AM IST (+05:30) — Inaugural Function of COPEN 14.
 */
export const COPEN_START_ISO = "2026-12-18T09:00:00+05:30"
export const COPEN_START_MS = new Date(COPEN_START_ISO).getTime()
export const DAY2_START_MS = new Date("2026-12-19T00:00:00+05:30").getTime()
export const DAY3_START_MS = new Date("2026-12-20T00:00:00+05:30").getTime()
export const COPEN_END_MS = new Date("2026-12-21T00:00:00+05:30").getTime()

export const LIVE_DAYS: Record<"day1" | "day2" | "day3", LiveDayInfo> = {
  day1: {
    phase: "day1",
    dayId: "day1",
    dayLabel: "Day 1",
    dateLabel: "Friday, 18 December 2026",
    highlights:
      "Registration, Inaugural Function, Keynote Session 1, Invited Session 1, 7 Parallel Oral Tracks, Industry Sponsors' Talks & Gala Dinner",
    scheduleHref: "/program?day=day1#schedule",
  },
  day2: {
    phase: "day2",
    dayId: "day2",
    dayLabel: "Day 2",
    dateLabel: "Saturday, 19 December 2026",
    highlights:
      "Keynote Talks (Sessions 4–7), Invited Sessions 2 & 3 (Parallel), 7 Parallel Technical Tracks (Sessions 8–21) & Dinner",
    scheduleHref: "/program?day=day2#schedule",
  },
  day3: {
    phase: "day3",
    dayId: "day3",
    dayLabel: "Day 3",
    dateLabel: "Sunday, 20 December 2026",
    highlights:
      "Keynote Talks (Sessions 8–9), Invited Session 4, 7 Parallel Technical Tracks (Sessions 22–28) & Valedictory Function",
    scheduleHref: "/program?day=day3#schedule",
  },
}

/** Determines the current conference phase for a given UTC epoch millisecond timestamp. */
export function getConferencePhase(nowMs: number): ConferencePhase {
  if (nowMs < COPEN_START_MS) return "countdown"
  if (nowMs < DAY2_START_MS) return "day1"
  if (nowMs < DAY3_START_MS) return "day2"
  if (nowMs < COPEN_END_MS) return "day3"
  return "completed"
}
