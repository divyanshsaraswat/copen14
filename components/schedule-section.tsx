"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { getConferencePhase } from "@/lib/conference-status"
import {
  Calendar,
  Clock,
  Sparkles,
  Layers,
  Table as TableIcon,
  ListFilter,
  ArrowRight,
  Info,
  CheckCircle2,
  MapPin,
  Mic,
} from "lucide-react"
import { Button } from "@/components/ui/button"

type CategoryStyle = "meal" | "ceremony" | "keynote" | "invited" | "oral"

interface TalkEntry {
  label: string
  speaker: string
  affiliation: string
  topic: string
}

interface ParallelRow {
  subTime?: string
  left: TalkEntry
  right?: TalkEntry
}

interface TableRowData {
  time: string
  title: string
  category: CategoryStyle
  subtitle?: string
  talks?: TalkEntry[]
  parallelRows?: ParallelRow[]
  subTracks?: string[]
}

interface DayScheduleData {
  id: string
  dayNumber: string
  weekday: string
  date: string
  dayHeading: string
  rows: TableRowData[]
}

const SCHEDULE_DATA: DayScheduleData[] = [
  {
    id: "day1",
    dayNumber: "Day 1",
    weekday: "Friday",
    date: "18 December 2026",
    dayHeading: "Day 1 – Friday, 18 December 2026",
    rows: [
      { time: "8:00 AM – 9:00 AM", title: "REGISTRATION", category: "ceremony" },
      { time: "8:00 AM – 9:00 AM", title: "BREAKFAST", category: "meal" },
      {
        time: "9:00 AM – 11:00 AM",
        title: "INAUGURAL FUNCTION – A.P.J. Abdul Kalam Hall, VLTC",
        subtitle: "Prof. Suhas S. Joshi, Director, IIT Indore – Guest of Honour",
        category: "ceremony",
      },
      { time: "11:00 AM – 11:30 AM", title: "HIGH TEA + PHOTO SESSION", category: "meal" },
      {
        time: "11:30 AM – 1:00 PM",
        title: "KEYNOTE SESSION 1 – A.P.J. Abdul Kalam Hall, VLTC",
        category: "keynote",
        talks: [
          {
            label: "Keynote Talk 1:",
            speaker: "Prof. Suhas S. Joshi",
            affiliation: "Director, IIT Indore",
            topic: "Translational Research Pathways for Academia",
          },
          {
            label: "Keynote Talk 2:",
            speaker: "Dr. Srinivasan Chandrasekar",
            affiliation: "Purdue University, USA",
            topic: "The Structure of Machined Surfaces",
          },
          {
            label: "Keynote Talk 3:",
            speaker: "Dr. Murali Sundaram",
            affiliation: "University of Cincinnati, USA",
            topic:
              "Toward Smart Micromachining: Lessons and Open Data Challenges from Machine Learning in Electrochemical Discharge Machining",
          },
        ],
      },
      { time: "1:00 PM – 2:00 PM", title: "LUNCH and EXHIBITION VISIT", category: "meal" },
      {
        time: "2:00 PM – 2:40 PM",
        title: "INVITED SESSION 1 (Parallel) – VLTC-L104 & VLTC-L106",
        category: "invited",
        parallelRows: [
          {
            subTime: "2:00 PM – 2:20 PM",
            left: {
              label: "Invited Talk 1 (VLTC-L104):",
              speaker: "Prof. Aravindan S",
              affiliation: "IIT Delhi",
              topic: "Microwave Processing of Advanced Materials",
            },
            right: {
              label: "Invited Talk 3 (VLTC-L106):",
              speaker: "Prof. J. Ramkumar",
              affiliation: "IIT Kanpur",
              topic: "Teleoperating Dentistry: A Design-Driven Engineering Approach",
            },
          },
          {
            subTime: "2:20 PM – 2:40 PM",
            left: {
              label: "Invited Talk 2 (VLTC-L104):",
              speaker: "Prof. G. L. Samuel",
              affiliation: "IIT Madras",
              topic: "Smart Manufacturing and Metrology",
            },
            right: {
              label: "Invited Talk 4 (VLTC-L106):",
              speaker: "Prof. Ramesh Singh",
              affiliation: "IIT Bombay",
              topic: "Interdisciplinary Research in Engineering for Solving Industrial Problems",
            },
          },
        ],
      },
      {
        time: "2:40 PM – 5:00 PM",
        title: "ORAL PRESENTATION SESSIONS – 7 Parallel Technical Tracks",
        category: "oral",
        subTracks: [
          "Session-1",
          "Session-2",
          "Session-3",
          "Session-4",
          "Session-5",
          "Session-6",
          "Session-7",
        ],
      },
      { time: "5:00 PM – 5:30 PM", title: "TEA BREAK", category: "meal" },
      {
        time: "5:30 PM – 6:30 PM",
        title: "INDUSTRY SPONSORS’ TALKS",
        subtitle: "National Engineering Industries Ltd. | Mitutoyo | Gravita India Ltd.",
        category: "keynote",
      },
      { time: "6:30 PM – 7:00 PM", title: "NAC MEETING", category: "keynote" },
      { time: "7:00 PM – 8:30 PM", title: "CULTURAL PROGRAMME", category: "meal" },
      { time: "7:00 PM – 10:00 PM", title: "GALA DINNER", category: "meal" },
    ],
  },
  {
    id: "day2",
    dayNumber: "Day 2",
    weekday: "Saturday",
    date: "19 December 2026",
    dayHeading: "Day 2 – Saturday, 19 December 2026",
    rows: [
      { time: "8:00 AM – 9:00 AM", title: "BREAKFAST", category: "meal" },
      {
        time: "9:00 AM – 10:00 AM",
        title: "KEYNOTE SESSION 2 – A.P.J. Abdul Kalam Hall, VLTC",
        category: "keynote",
        talks: [
          {
            label: "Keynote Talk 4:",
            speaker: "Prof. V. K. Jain",
            affiliation: "Former Professor, IIT Kanpur",
            topic: "Micromanufacturing and Sustainability: An Overview",
          },
          {
            label: "Keynote Talk 5:",
            speaker: "Dr. Srinidhi Nagaraja",
            affiliation: "Senior Technical Fellow, G. RAU Inc., USA",
            topic: "Nitinol Manufacturing and Testing for Medical Device Applications",
          },
        ],
      },
      {
        time: "10:00 AM – 10:20 AM",
        title: "INVITED SESSION 2 (Parallel) – VLTC-L104 & VLTC-L106",
        category: "invited",
        parallelRows: [
          {
            left: {
              label: "Invited Talk 5 (VLTC-L104):",
              speaker: "Prof. Alakesh Manna",
              affiliation: "PEC Chandigarh",
              topic:
                "Advance Materials and Fabrication of Bioabsorbable Cardiovascular Stent Minitube on Developed Setup",
            },
            right: {
              label: "Invited Talk 6 (VLTC-L106):",
              speaker: "Prof. Chuan-Pu Liu",
              affiliation: "National Cheng Kung University, Taiwan",
              topic:
                "Development of SiC-based Aerogels for Thermal Insulation and Electromagnetic Wave Management",
            },
          },
        ],
      },
      {
        time: "10:20 AM – 12:00 Noon",
        title: "ORAL PRESENTATION SESSIONS – 7 Parallel Technical Tracks",
        category: "oral",
        subTracks: [
          "Session-8",
          "Session-9",
          "Session-10",
          "Session-11",
          "Session-12",
          "Session-13",
          "Session-14",
        ],
      },
      { time: "12:00 Noon – 12:15 PM", title: "TEA BREAK", category: "meal" },
      {
        time: "12:15 PM – 1:15 PM",
        title: "KEYNOTE SESSION 3 – A.P.J. Abdul Kalam Hall, VLTC",
        category: "keynote",
        talks: [
          {
            label: "Keynote Talk 6:",
            speaker: "Prof. M. S. Shunmugam",
            affiliation: "Former Professor, IIT Madras",
            topic: "Integrated Metrology in Virtual Engineering",
          },
          {
            label: "Keynote Talk 7:",
            speaker: "Prof. Ramesh Babu",
            affiliation: "IIT Madras",
            topic: "Transformation Approaches towards Realising Precision Manufacturing Technologies",
          },
        ],
      },
      { time: "1:15 PM – 2:15 PM", title: "LUNCH", category: "meal" },
      {
        time: "2:15 PM – 2:55 PM",
        title: "INVITED SESSION 3 (Parallel) – VLTC-L104 & VLTC-L106",
        category: "invited",
        parallelRows: [
          {
            left: {
              label: "Invited Talk 7 (2:15–2:35 PM, VLTC-L104):",
              speaker: "Prof. Akshay Dvivedi",
              affiliation: "IIT Roorkee",
              topic:
                "Architecting a Precision Manufacturing Innovation Ecosystem in Academia: Experiential Learning from Lab Bench to Shop Floor",
            },
            right: {
              label: "Invited Talk 9 (2:15–2:35 PM, VLTC-L106):",
              speaker: "Prof. I. A. Palani",
              affiliation: "IIT Indore",
              topic:
                "From Functional Materials to Field-Ready Technologies: Precision Manufacturing for Strategic Applications",
            },
          },
          {
            left: {
              label: "Invited Talk 8 (2:35–2:55 PM, VLTC-L104):",
              speaker: "Dr. Rakesh Kumar Bhardwaj",
              affiliation: "Scientist G and Group Director (MD&EG), DRDO",
              topic:
                "Micro and Nano Fabrication of Electromechanical Components for Defence Applications",
            },
            right: {
              label: "Invited Talk 10 (2:35–2:55 PM, VLTC-L106):",
              speaker: "Prof. Tetjana Tomášková",
              affiliation: "University of West Bohemia, Czech Republic",
              topic:
                "Thermal Management and Numerical Modelling of High-Voltage Turbogenerator Insulation Systems",
            },
          },
        ],
      },
      {
        time: "2:55 PM – 4:45 PM",
        title: "ORAL PRESENTATION SESSIONS – 7 Parallel Technical Tracks",
        category: "oral",
        subTracks: [
          "Session-15",
          "Session-16",
          "Session-17",
          "Session-18",
          "Session-19",
          "Session-20",
          "Session-21",
        ],
      },
      { time: "5:00 PM – 5:30 PM", title: "TEA BREAK", category: "meal" },
      { time: "7:00 PM – 10:00 PM", title: "DINNER", category: "meal" },
    ],
  },
  {
    id: "day3",
    dayNumber: "Day 3",
    weekday: "Sunday",
    date: "20 December 2026",
    dayHeading: "Day 3 – Sunday, 20 December 2026",
    rows: [
      { time: "8:00 AM – 9:00 AM", title: "BREAKFAST", category: "meal" },
      {
        time: "9:00 AM – 10:00 AM",
        title: "KEYNOTE SESSION 4 – A.P.J. Abdul Kalam Hall, VLTC",
        category: "keynote",
        talks: [
          {
            label: "Keynote Talk 8:",
            speaker: "Prof. Manish Paliwal",
            affiliation: "The College of New Jersey, USA",
            topic:
              "Why Joint Replacements Fail: Interactions Among Design, Materials, and Mechanics",
          },
          {
            label: "Keynote Talk 9:",
            speaker: "Dr. Frank Brückner",
            affiliation: "Fraunhofer Institute for Material and Beam Technology IWS, Dresden",
            topic:
              "Enhancing Material Performance and Design Freedom through Tailored Energy Coupling in Laser-Based Additive Manufacturing",
          },
        ],
      },
      {
        time: "10:00 AM – 10:20 AM",
        title: "INVITED SESSION 4 – VLTC-L104",
        category: "invited",
        talks: [
          {
            label: "Invited Talk 11 (VLTC-L104):",
            speaker: "Mr. Mayank Patel",
            affiliation: "CMTI Bangalore",
            topic:
              "Single Point Diamond Turning for Ultra-Precision Manufacturing: Fundamentals, Machine Development and Applications",
          },
        ],
      },
      {
        time: "10:20 AM – 11:45 AM",
        title: "ORAL PRESENTATION SESSIONS – 7 Parallel Technical Tracks",
        category: "oral",
        subTracks: [
          "Session-22",
          "Session-23",
          "Session-24",
          "Session-25",
          "Session-26",
          "Session-27",
          "Session-28",
        ],
      },
      { time: "11:45 AM – 12:00 Noon", title: "TEA BREAK", category: "meal" },
      { time: "12:00 Noon – 1:00 PM", title: "VALEDICTORY FUNCTION", category: "ceremony" },
      { time: "1:00 PM – 3:30 PM", title: "LUNCH", category: "meal" },
    ],
  },
]

function TalkLine({ talk }: { talk: TalkEntry }) {
  return (
    <div className="leading-snug text-xs sm:text-[13px] text-slate-900 dark:text-slate-100">
      <span className="font-bold text-[#9a3412] dark:text-amber-300">{talk.label} </span>
      <span className="font-bold text-[#1e3a8a] dark:text-sky-300">{talk.speaker}</span>
      {talk.affiliation && (
        <span className="text-slate-700 dark:text-slate-300">, {talk.affiliation}</span>
      )}
      <span className="text-slate-700 dark:text-slate-300"> – </span>
      <span className="italic text-slate-800 dark:text-slate-200">“{talk.topic}”</span>
    </div>
  )
}

export function ScheduleSection() {
  const [activeTab, setActiveTab] = useState<string>("day1")
  const [viewMode, setViewMode] = useState<"auto" | "table" | "cards">("auto")

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const dayParam = params.get("day")
    if (dayParam === "day1" || dayParam === "day2" || dayParam === "day3") {
      setActiveTab(dayParam)
      return
    }
    const phase = getConferencePhase(Date.now())
    if (phase === "day1" || phase === "day2" || phase === "day3") {
      setActiveTab(phase)
    }
  }, [])

  const currentDay = SCHEDULE_DATA.find((d) => d.id === activeTab) || SCHEDULE_DATA[0]

  const getHeaderCellStyling = (category: CategoryStyle) => {
    switch (category) {
      case "meal":
        return "bg-[#fde8e8] text-[#b91c1c] font-bold dark:bg-rose-950/50 dark:text-rose-300"
      case "ceremony":
        return "bg-[#f1f5f9] text-[#1e3a8a] font-bold dark:bg-slate-800/80 dark:text-sky-200"
      case "keynote":
        return "bg-[#fef3c7] text-[#1b365d] font-bold dark:bg-amber-950/60 dark:text-amber-200"
      case "invited":
        return "bg-[#e2efda] text-[#1b365d] font-bold dark:bg-emerald-950/60 dark:text-emerald-200"
      case "oral":
        return "bg-[#dbeafe] text-[#1e3a8a] font-bold dark:bg-sky-950/60 dark:text-sky-200"
    }
  }

  const getDetailRowBg = (category: CategoryStyle) => {
    switch (category) {
      case "keynote":
        return "bg-[#fffdf2] dark:bg-amber-950/20"
      case "invited":
        return "bg-[#f6fbf2] dark:bg-emerald-950/20"
      default:
        return "bg-white dark:bg-slate-900"
    }
  }

  const getBadgeStyling = (category: CategoryStyle) => {
    switch (category) {
      case "meal":
        return "bg-[#fde8e8] text-[#b91c1c] border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800"
      case "ceremony":
        return "bg-[#f1f5f9] text-[#1e3a8a] border-slate-300 dark:bg-slate-800 dark:text-sky-200 dark:border-slate-700"
      case "keynote":
        return "bg-[#fef3c7] text-[#78350f] border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800"
      case "invited":
        return "bg-[#e2efda] text-[#14532d] border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-800"
      case "oral":
        return "bg-[#dbeafe] text-[#1e3a8a] border-sky-300 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800"
    }
  }

  return (
    <section
      id="schedule"
      className="py-10 md:py-16 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100"
    >
      <div className="container mx-auto px-3 sm:px-4 max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-semibold mb-3">
            <Calendar className="w-4 h-4" />
            <span>18 – 20 December 2026 • VLTC, MNIT Jaipur</span>
          </div>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-slate-900 dark:text-white tracking-tight mb-3">
            COPEN 14 – Programme Schedule
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            14th International Conference on Precision, Meso, Micro and Nano Engineering (COPEN 14)
          </p>

          <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-amber-900 bg-amber-100/80 border border-amber-300 px-3 py-1 rounded-md">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>
              Venue: Vivekananda Lecture Theatre Complex (VLTC), MNIT Jaipur • Tentative programme, subject to minor adjustments
            </span>
          </div>
        </div>

        {/* Pre-Conference Workshop Highlight Card */}
        <div className="mb-6 p-4 md:p-5 rounded-xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-md relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 relative z-10">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300 bg-amber-400/20 px-2 py-0.5 rounded border border-amber-400/30">
                <Sparkles className="w-3 h-3" />
                Pre-Conference Workshop
              </div>
              <h3 className="text-base md:text-lg font-bold text-white">
                Pre-Conference Workshop on Precision Engineering & Manufacturing
              </h3>
              <p className="text-xs text-slate-200">
                Thursday, 17 December 2026 • 02:00 PM – 05:45 PM • Hands-on masterclasses and certificate included.
              </p>
            </div>
            <div className="shrink-0">
              <Button
                asChild
                size="sm"
                variant="secondary"
                className="bg-white text-slate-900 hover:bg-slate-100 font-semibold text-xs shadow"
              >
                <Link href="/workshops/pre" className="flex items-center gap-1">
                  Workshop Details <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Controls: Day Selectors + View Mode Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          {/* Day Tabs */}
          <div className="flex items-center p-1 bg-slate-200 dark:bg-slate-800 rounded-xl shadow-inner max-w-md w-full sm:w-auto">
            {SCHEDULE_DATA.map((day) => {
              const isActive = activeTab === day.id
              return (
                <button
                  key={day.id}
                  onClick={() => setActiveTab(day.id)}
                  className={`flex-1 sm:flex-initial py-2 px-3 sm:px-5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-white dark:bg-slate-900 text-primary shadow font-bold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <span>{day.dayNumber}</span>
                  <span className="hidden sm:inline ml-1.5 font-normal opacity-80">
                    ({day.weekday})
                  </span>
                </button>
              )
            })}
          </div>

          {/* View Mode Toggle: Auto / Table / Cards */}
          <div className="flex items-center gap-1 self-end sm:self-auto bg-slate-200/90 dark:bg-slate-800 p-1 rounded-lg text-xs">
            <button
              onClick={() => setViewMode("auto")}
              className={`px-2.5 py-1.5 rounded-md font-semibold transition-all ${
                viewMode === "auto"
                  ? "bg-white dark:bg-slate-900 text-primary shadow-xs font-bold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
              }`}
              title="Automatically shows Cards on mobile, Table on desktop"
            >
              <span>Auto</span>
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md font-semibold transition-all ${
                viewMode === "table"
                  ? "bg-white dark:bg-slate-900 text-primary shadow-xs font-bold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              <span>Table</span>
            </button>
            <button
              onClick={() => setViewMode("cards")}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md font-semibold transition-all ${
                viewMode === "cards"
                  ? "bg-white dark:bg-slate-900 text-primary shadow-xs font-bold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
              }`}
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span>Cards</span>
            </button>
          </div>
        </div>

        {/* ============================================================== */}
        {/* TABLE VIEW: Displays on Desktop (and forced when Table selected) */}
        {/* ============================================================== */}
        <div
          className={`rounded-xl border border-slate-400 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl overflow-hidden ${
            viewMode === "auto"
              ? "hidden md:block"
              : viewMode === "table"
              ? "block"
              : "hidden"
          }`}
        >
          {/* Scroll hint if viewed on small screen */}
          <div className="block md:hidden bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-[11px] text-slate-500 text-center border-b border-slate-300 dark:border-slate-700">
            Swipe horizontally to view full table columns
          </div>

          {/* Official Sheet Header Banner */}
          <div className="px-4 py-4 bg-white dark:bg-slate-900 border-b border-slate-300 dark:border-slate-700 text-center space-y-1">
            <div className="text-lg md:text-2xl font-bold text-[#15803d] dark:text-emerald-400">
              COPEN 14 – Programme Schedule
            </div>
            <div className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
              14th International Conference on Precision, Meso, Micro and Nano Engineering
            </div>
            <div className="text-sm sm:text-base font-extrabold text-[#9a3412] dark:text-amber-400">
              {currentDay.dayHeading}
            </div>
            <div className="text-[11px] sm:text-xs italic text-slate-600 dark:text-slate-400">
              Venue: Vivekananda Lecture Theatre Complex (VLTC), MNIT Jaipur • Tentative programme, subject to minor adjustments
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] table-fixed border-collapse">
              <colgroup>
                <col className="w-[19%]" />
                <col className="w-[11.57%]" />
                <col className="w-[11.57%]" />
                <col className="w-[11.57%]" />
                <col className="w-[11.57%]" />
                <col className="w-[11.57%]" />
                <col className="w-[11.57%]" />
                <col className="w-[11.58%]" />
              </colgroup>
              <thead>
                <tr className="bg-[#1b365d] text-white text-xs sm:text-sm">
                  <th className="border border-slate-400/70 py-2.5 px-3 font-bold text-center">
                    Time
                  </th>
                  <th
                    colSpan={7}
                    className="border border-slate-400/70 py-2.5 px-3 font-bold text-center"
                  >
                    Programme
                  </th>
                </tr>
              </thead>

              <tbody>
                {currentDay.rows.map((row, idx) => {
                  const hasTalks = Boolean(row.talks && row.talks.length > 0)
                  const hasParallel = Boolean(row.parallelRows && row.parallelRows.length > 0)
                  const hasSubTracks = Boolean(row.subTracks && row.subTracks.length > 0)
                  const hasSeparateSubTimes =
                    hasParallel && row.parallelRows!.some((pr) => Boolean(pr.subTime))

                  // Determine rowSpan for the main Time cell
                  let timeRowSpan = 1
                  if (hasTalks) timeRowSpan = 1 + row.talks!.length
                  else if (hasParallel && !hasSeparateSubTimes)
                    timeRowSpan = 1 + row.parallelRows!.length
                  else if (hasSubTracks) timeRowSpan = 2

                  return (
                    <React.Fragment key={idx}>
                      {/* Primary Event / Session Header Row */}
                      <tr>
                        <td
                          rowSpan={timeRowSpan}
                          className="border border-slate-300 dark:border-slate-700 py-2.5 px-3 font-bold text-xs sm:text-[13px] text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 text-center align-middle whitespace-nowrap"
                        >
                          {row.time}
                        </td>

                        <td
                          colSpan={7}
                          className={`border border-slate-300 dark:border-slate-700 py-2 px-3 text-center text-xs sm:text-sm tracking-wide ${getHeaderCellStyling(
                            row.category
                          )}`}
                        >
                          <span>{row.title}</span>
                          {row.subtitle && (
                            <span className="font-bold text-slate-800 dark:text-slate-100">
                              {" "}
                              – {row.subtitle}
                            </span>
                          )}
                        </td>
                      </tr>

                      {/* Stacked Full-Width Talk Detail Rows (Keynotes / Single Invited Session) */}
                      {hasTalks &&
                        row.talks!.map((talk, tIdx) => (
                          <tr key={`talk-${tIdx}`}>
                            <td
                              colSpan={7}
                              className={`border border-slate-300 dark:border-slate-700 py-2 px-3.5 text-left ${getDetailRowBg(
                                row.category
                              )}`}
                            >
                              <TalkLine talk={talk} />
                            </td>
                          </tr>
                        ))}

                      {/* Parallel Invited Talk Rows */}
                      {hasParallel &&
                        row.parallelRows!.map((pr, pIdx) => (
                          <tr key={`parallel-${pIdx}`}>
                            {hasSeparateSubTimes && (
                              <td className="border border-slate-300 dark:border-slate-700 py-2 px-3 font-bold text-xs text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 text-center align-middle whitespace-nowrap">
                                {pr.subTime}
                              </td>
                            )}
                            <td
                              colSpan={7}
                              className={`border border-slate-300 dark:border-slate-700 p-0 align-top ${getDetailRowBg(
                                row.category
                              )}`}
                            >
                              <div className="grid grid-cols-2 divide-x divide-slate-300 dark:divide-slate-700">
                                <div className="py-2 px-3 text-left">
                                  <TalkLine talk={pr.left} />
                                </div>
                                <div className="py-2 px-3 text-left">
                                  {pr.right && <TalkLine talk={pr.right} />}
                                </div>
                              </div>
                            </td>
                          </tr>
                        ))}

                      {/* 7 Parallel Oral Session Tracks Sub-Row */}
                      {hasSubTracks && row.subTracks && (
                        <tr>
                          {row.subTracks.map((sess, sIdx) => (
                            <td
                              key={sIdx}
                              className="border border-slate-300 dark:border-slate-700 py-2 px-1 text-center text-xs sm:text-[13px] font-bold bg-[#eff6ff] text-[#1e40af] dark:bg-sky-950/40 dark:text-sky-300"
                            >
                              {sess}
                            </td>
                          ))}
                        </tr>
                      )}
                    </React.Fragment>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Table Footer / Summary Bar */}
          <div className="p-3 md:p-4 bg-slate-100 dark:bg-slate-800/80 border-t border-slate-300 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>
                Showing official tentative timetable for{" "}
                <strong>
                  {currentDay.weekday}, {currentDay.date}
                </strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>Vivekananda Lecture Theatre Complex (VLTC), MNIT Jaipur</span>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* CARDS VIEW: Automatically shown on mobile / small screens */}
        {/* ============================================================== */}
        <div
          className={`space-y-3 ${
            viewMode === "auto"
              ? "block md:hidden"
              : viewMode === "cards"
              ? "block"
              : "hidden"
          }`}
        >
          {/* Day Title Ribbon for Mobile */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center shadow-xs space-y-1">
            <div className="text-sm font-extrabold text-[#9a3412] dark:text-amber-400 tracking-wide">
              {currentDay.dayHeading}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Venue: Vivekananda Lecture Theatre Complex (VLTC), MNIT Jaipur
            </div>
          </div>

          {currentDay.rows.map((row, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 shadow-xs space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded shrink-0">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  <span>{row.time}</span>
                </div>
                <span
                  className={`inline-block px-2.5 py-1 rounded text-xs font-bold tracking-wide border ${getBadgeStyling(
                    row.category
                  )}`}
                >
                  {row.title}
                </span>
              </div>

              {row.subtitle && (
                <div
                  className={`text-xs font-semibold text-slate-700 dark:text-slate-200 rounded-lg px-3 py-2 border ${
                    row.category === "ceremony"
                      ? "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700"
                      : "bg-[#fffdf2] dark:bg-amber-950/20 border-amber-200/70 dark:border-amber-800/50"
                  }`}
                >
                  {row.subtitle}
                </div>
              )}

              {/* Keynote / Invited Individual Talks on Mobile */}
              {row.talks && row.talks.length > 0 && (
                <div className="space-y-2 pt-1.5 border-t border-slate-100 dark:border-slate-800">
                  {row.talks.map((talk, tIdx) => (
                    <div
                      key={tIdx}
                      className={`p-2.5 rounded-lg border border-slate-200/70 dark:border-slate-700/70 ${getDetailRowBg(
                        row.category
                      )}`}
                    >
                      <TalkLine talk={talk} />
                    </div>
                  ))}
                </div>
              )}

              {/* Parallel Invited Sessions on Mobile */}
              {row.parallelRows && row.parallelRows.length > 0 && (
                <div className="space-y-2.5 pt-1.5 border-t border-slate-100 dark:border-slate-800">
                  {row.parallelRows.map((pr, pIdx) => (
                    <div key={pIdx} className="space-y-2">
                      {pr.subTime && (
                        <div className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                          <Mic className="w-3 h-3" />
                          <span>{pr.subTime}</span>
                        </div>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div
                          className={`p-2.5 rounded-lg border border-slate-200/80 dark:border-slate-700/70 ${getDetailRowBg(
                            row.category
                          )}`}
                        >
                          <TalkLine talk={pr.left} />
                        </div>
                        {pr.right && (
                          <div
                            className={`p-2.5 rounded-lg border border-slate-200/80 dark:border-slate-700/70 ${getDetailRowBg(
                              row.category
                            )}`}
                          >
                            <TalkLine talk={pr.right} />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 7 Parallel Tracks Chips */}
              {row.subTracks && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-[11px] font-semibold text-sky-800 dark:text-sky-300 mb-1.5 flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5" />
                    <span>7 Parallel Technical Tracks:</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {row.subTracks.map((track, tIdx) => (
                      <div
                        key={tIdx}
                        className="py-1 px-2 rounded bg-[#dbeafe] text-[#1e40af] dark:bg-sky-950/60 dark:text-sky-200 border border-sky-200 dark:border-sky-800 text-center text-xs font-bold"
                      >
                        {track}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Legend / Color Codes matching Official Sheet */}
        <div className="mt-8 p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Programme Schedule Legend
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-xs">
            <div className="flex items-center gap-2 p-2 rounded bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <span className="w-3.5 h-3.5 rounded-xs bg-[#eab308] border border-amber-500 shrink-0" />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Keynote / Sponsors / NAC
              </span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <span className="w-3.5 h-3.5 rounded-xs bg-[#65a30d] border border-emerald-600 shrink-0" />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Invited Sessions
              </span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <span className="w-3.5 h-3.5 rounded-xs bg-[#3b82f6] border border-blue-600 shrink-0" />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Oral Presentation Sessions
              </span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <span className="w-3.5 h-3.5 rounded-xs bg-[#dc2626] border border-red-700 shrink-0" />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Breakfast / Lunch / Tea / Dinner
              </span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 col-span-2 sm:col-span-1">
              <span className="w-3.5 h-3.5 rounded-xs bg-[#64748b] border border-slate-600 shrink-0" />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Inaugural / Registration / Valedictory
              </span>
            </div>
          </div>
        </div>

        {/* Quick Links Footer Card */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
          <div>
            <span className="font-bold text-slate-900 dark:text-white">
              Have questions about the parallel sessions or speakers?
            </span>
            <span className="block text-slate-500 text-xs">
              Explore detailed speaker profiles or complete your conference registration.
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button asChild variant="outline" size="sm" className="bg-white dark:bg-slate-900 text-xs h-8">
              <Link href="/speakers">Invited Speakers</Link>
            </Button>
            <Button asChild size="sm" className="text-xs h-8">
              <Link href="/registration">Register Now</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
