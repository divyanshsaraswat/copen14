"use client"

import React, { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Download, FileSpreadsheet, Search, X } from "lucide-react"
import scheduleData from "@/lib/oral-schedule-data.json"

interface Paper {
  time: string
  id: string
  title: string
  author: string
  tag: string
}

interface Session {
  n: number
  track: string
  hall: string
  papers: Paper[]
}

interface ScheduleBlock {
  id: string
  day: string
  date: string
  part: string
  time: string
  sessions: Session[]
}

const TRACK_COLORS: Record<string, string> = {
  "Additive Manufacturing": "#2563eb",
  "Advancements in Machining": "#b45309",
  "Processing of Advanced Materials": "#0f766e",
  "Advancement in Material Joining": "#9333ea",
  "CAD/CAM, Industry 4.0/5.0, Product Development": "#c2410c",
  "Robotics, Automation and Intelligent Systems": "#be123c",
  "Simulation, Modelling and Optimisation Techniques": "#4338ca",
  "UG Projects": "#15803d",
}

const TRACK_KEYS = Object.keys(TRACK_COLORS)

function getBaseTrack(track: string): string {
  return TRACK_KEYS.find((k) => track.startsWith(k)) || track
}

const DAYS = [
  { key: "all", label: "All days", sub: "" },
  { key: "Day 1", label: "Day 1", sub: "Fri, 18 Dec" },
  { key: "Day 2", label: "Day 2", sub: "Sat, 19 Dec" },
  { key: "Day 3", label: "Day 3", sub: "Sun, 20 Dec" },
]

function HighlightText({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>
  const idx = text.toLowerCase().indexOf(query)
  if (idx < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-[#ffe58a] text-inherit rounded-[3px] px-[1px]">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  )
}

export function OralScheduleView() {
  const blocks = scheduleData as ScheduleBlock[]

  const [dayFilter, setDayFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [trackFilter, setTrackFilter] = useState<string>("")

  const { totalPapers, totalSessions, totalHalls } = useMemo(() => {
    let papers = 0
    let sessions = 0
    const halls = new Set<string>()
    for (const blk of blocks) {
      sessions += blk.sessions.length
      for (const ses of blk.sessions) {
        halls.add(ses.hall)
        papers += ses.papers.length
      }
    }
    return {
      totalPapers: papers,
      totalSessions: sessions,
      totalHalls: halls.size,
    }
  }, [blocks])

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const isFiltered =
    dayFilter !== "all" || normalizedQuery !== "" || trackFilter !== ""

  const filteredBlocks = useMemo(() => {
    return blocks
      .filter((blk) => dayFilter === "all" || blk.day === dayFilter)
      .map((blk) => {
        const visibleSessions = blk.sessions
          .filter((ses) => !trackFilter || getBaseTrack(ses.track) === trackFilter)
          .map((ses) => {
            const visiblePapers = normalizedQuery
              ? ses.papers.filter((p) =>
                  `${p.id} ${p.title} ${p.author} ${p.tag}`
                    .toLowerCase()
                    .includes(normalizedQuery)
                )
              : ses.papers
            return { ...ses, visiblePapers }
          })
          .filter((ses) => ses.visiblePapers.length > 0)

        return { ...blk, visibleSessions }
      })
      .filter((blk) => blk.visibleSessions.length > 0)
  }, [blocks, dayFilter, trackFilter, normalizedQuery])

  const shownCount = useMemo(() => {
    return filteredBlocks.reduce(
      (sum, blk) =>
        sum +
        blk.visibleSessions.reduce(
          (sSum, ses) => sSum + ses.visiblePapers.length,
          0
        ),
      0
    )
  }, [filteredBlocks])

  // Ensure direct links like #s12 reveal the session even when filters are active
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash
      if (!/^#s\d+$/.test(hash)) return
      const targetId = hash.slice(1)
      const targetEl = document.getElementById(targetId)
      if (!targetEl) {
        setDayFilter("all")
        setSearchQuery("")
        setTrackFilter("")
        requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" })
        })
      }
    }

    handleHash()
    window.addEventListener("hashchange", handleHash)
    return () => window.removeEventListener("hashchange", handleHash)
  }, [])

  const resetFilters = () => {
    setDayFilter("all")
    setSearchQuery("")
    setTrackFilter("")
  }

  return (
    <div className="flex-1 bg-[#f6f7fb] text-[#0f172a]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1f2a4d] via-[#2b3a67] to-[#3b4f8a] text-white py-9 md:py-10 print:bg-white print:text-black print:py-2 print:border-b-2 print:border-black">
        <div className="max-w-[1200px] mx-auto px-5">
          <p className="text-[13px] tracking-[0.12em] uppercase text-white/80 mb-2">
            <Link
              href="/program/schedule"
              className="text-[#cfd6ee] hover:text-white hover:underline transition-colors print:hidden"
            >
              ← Brochure &amp; Templates
            </Link>
            <span className="mx-2 print:hidden">·</span>
            <span>COPEN 14 · MNIT Jaipur</span>
          </p>

          <h1 className="font-serif text-[28px] sm:text-[36px] md:text-[42px] font-bold leading-[1.15] text-white print:text-black mb-2.5">
            Oral Presentation Schedule (Final)
          </h1>

          <p className="text-[15px] sm:text-[16px] text-white/90 print:text-black/80 m-0">
            Session-wise, track-wise schedule with paper slots and hall numbers · VLTC, MNIT Jaipur · 18–20 December 2026
          </p>

          <div className="flex flex-wrap gap-2.5 mt-[22px]">
            {[
              { value: totalPapers, label: "Oral papers" },
              { value: totalSessions, label: "Sessions" },
              { value: TRACK_KEYS.length, label: "Technical tracks" },
              { value: totalHalls, label: "Parallel halls (VLTC)" },
              { value: "10 min", label: "Per talk incl. Q&A" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/10 border border-white/20 rounded-xl px-3.5 py-2.5 min-w-[120px] print:border-slate-400"
              >
                <b className="block font-serif text-[24px] leading-[1.1] font-bold">
                  {stat.value}
                </b>
                <span className="text-[12.5px] text-white/85 print:text-slate-700">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Download Toolbar (sticks cleanly below the h-16 Header navbar) */}
      <nav
        aria-label="Schedule filters"
        className="md:sticky md:top-16 z-30 bg-white/95 backdrop-blur-md border-b border-[#e2e8f0] print:hidden"
      >
        <div className="max-w-[1200px] mx-auto px-5 py-3 flex flex-wrap items-center gap-2.5">
          {/* Day Tabs */}
          <div className="flex flex-wrap gap-1.5" role="tablist">
            {DAYS.map((d) => {
              const selected = dayFilter === d.key
              return (
                <button
                  key={d.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setDayFilter(d.key)}
                  className={`rounded-full px-3.5 py-2 text-[14px] font-semibold border transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#2b3a67] border-[#2b3a67] text-white"
                      : "bg-white border-[#e2e8f0] text-[#0f172a] hover:bg-[#f1f4fb]"
                  }`}
                >
                  {d.label}
                  {d.sub && (
                    <small
                      className={`ml-1 font-medium text-[12px] ${
                        selected ? "text-[#cfd6ee]" : "text-[#64748b]"
                      }`}
                    >
                      {d.sub}
                    </small>
                  )}
                </button>
              )
            })}
          </div>

          <div className="hidden md:block flex-1" />

          {/* Search Input */}
          <div className="relative flex-1 min-w-[220px] md:max-w-[320px]">
            <Search className="w-4 h-4 text-[#64748b] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search paper ID, author or title…"
              aria-label="Search paper ID, author or title"
              autoComplete="off"
              className="w-full border border-[#e2e8f0] rounded-[10px] pl-8 pr-8 py-2 text-[14px] bg-white focus:outline-2 focus:outline-[#b9c4ea] focus:border-[#2b3a67]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#0f172a]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Track Select */}
          <select
            value={trackFilter}
            onChange={(e) => setTrackFilter(e.target.value)}
            aria-label="Filter by track"
            className="border border-[#e2e8f0] rounded-[10px] px-2.5 py-2 text-[14px] bg-white max-w-[210px] focus:outline-2 focus:outline-[#b9c4ea] focus:border-[#2b3a67]"
          >
            <option value="">All tracks</option>
            {TRACK_KEYS.map((track) => (
              <option key={track} value={track}>
                {track}
              </option>
            ))}
          </select>

          {/* Downloads */}
          <a
            href="/downloads/COPEN14-Oral-Schedule.pdf"
            download
            className="inline-flex items-center gap-1.5 border border-[#e2e8f0] bg-white hover:bg-[#f1f4fb] rounded-[10px] px-3 py-2 text-[14px] font-semibold text-[#2b3a67] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>

          <a
            href="/downloads/COPEN14-Oral-Schedule.xlsx"
            download
            className="inline-flex items-center gap-1.5 border border-[#e2e8f0] bg-white hover:bg-[#f1f4fb] rounded-[10px] px-3 py-2 text-[14px] font-semibold text-[#2b3a67] transition-colors"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Download Excel</span>
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-5 pt-[22px] pb-[50px]">
        {/* Presenter Note */}
        <div className="bg-[#fff6db] border border-[#f3dc9a] rounded-xl px-4 py-3 mb-[22px] text-[14px] leading-relaxed">
          <b className="text-[#8a5a00]">Note for presenters:</b> Each oral presentation is allotted a maximum of{" "}
          <b>10 minutes including Q&amp;A</b>. All halls are in <b>VLTC, MNIT Jaipur</b>. Use the search box to find
          your slot by paper ID or name.
        </div>

        {/* Result Count Info */}
        <div
          className="text-[#64748b] text-[14px] -mt-1.5 mb-4 min-h-[20px] flex items-center justify-between gap-3 print:hidden"
          aria-live="polite"
        >
          <span>
            {isFiltered
              ? `Showing ${shownCount} of ${totalPapers} papers`
              : ""}
          </span>
          {isFiltered && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-[#2b3a67] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Day Blocks */}
        {filteredBlocks.length > 0 ? (
          <div className="space-y-9">
            {filteredBlocks.map((blk) => (
              <section key={blk.id} id={blk.id} className="print:break-before-page first:print:break-before-auto">
                {/* Block Header */}
                <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1.5 border-b-2 border-[#2b3a67] pb-2 mb-3.5">
                  <h2 className="font-serif text-[24px] font-bold text-[#2b3a67] m-0">
                    {blk.day} · {blk.part}
                  </h2>
                  <span className="text-[#64748b] text-[15px]">{blk.date}</span>
                  <span className="sm:ml-auto bg-[#2b3a67] text-white rounded-lg px-2.5 py-1 text-[13.5px] font-semibold">
                    {blk.time}
                  </span>
                </div>

                {/* Quick-Jump Glance Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-4 print:hidden">
                  {blk.visibleSessions.map((ses) => (
                    <a
                      key={ses.n}
                      href={`#s${ses.n}`}
                      className="flex items-center gap-2.5 bg-white border border-[#e2e8f0] hover:border-[#2b3a67] hover:shadow-[0_2px_8px_rgba(43,58,103,0.08)] rounded-[10px] px-2.5 py-2 text-[13.5px] text-[#0f172a] transition-all"
                    >
                      <span className="font-bold text-white bg-[#2b3a67] rounded-md px-1.5 py-0.5 text-[12.5px] whitespace-nowrap">
                        {ses.hall.replace("VLTC-", "")}
                      </span>
                      <span className="font-bold text-[#2b3a67] whitespace-nowrap">
                        S{ses.n}
                      </span>
                      <span className="truncate text-[#334155]">{ses.track}</span>
                    </a>
                  ))}
                </div>

                {/* 2-Column Session Cards Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 print:block">
                  {blk.visibleSessions.map((ses) => {
                    const baseTrack = getBaseTrack(ses.track)
                    const color = TRACK_COLORS[baseTrack] || "#2b3a67"

                    return (
                      <article
                        key={ses.n}
                        id={`s${ses.n}`}
                        className="bg-white border border-[#e2e8f0] rounded-[14px] overflow-hidden scroll-mt-36 print:break-inside-avoid print:mb-3 print:border-slate-400"
                      >
                        {/* Colored Card Header */}
                        <div
                          className="px-4 pt-3.5 pb-3 flex gap-3 items-start border-t-[5px]"
                          style={{ borderTopColor: color }}
                        >
                          <div
                            className="shrink-0 text-center text-white rounded-[10px] px-2.5 py-1.5 min-w-[62px]"
                            style={{ backgroundColor: color }}
                          >
                            <small className="block text-[10.5px] tracking-[0.08em] uppercase opacity-90">
                              Session
                            </small>
                            <b className="font-serif text-[22px] leading-none font-bold">
                              {ses.n}
                            </b>
                          </div>

                          <div className="min-w-0">
                            <h3 className="m-0 mb-1.5 text-[16.5px] font-bold leading-[1.3] text-[#0f172a]">
                              {ses.track}
                            </h3>
                            <div className="flex flex-wrap gap-1.5 text-[12.5px]">
                              <span className="rounded-full px-2.5 py-0.5 font-semibold bg-[#e6f2fb] text-[#1d6fa5]">
                                Hall: {ses.hall}
                              </span>
                              <span className="rounded-full px-2.5 py-0.5 font-semibold bg-[#fff6db] text-[#8a5a00]">
                                {blk.time}
                              </span>
                              <span className="rounded-full px-2.5 py-0.5 font-semibold bg-[#f1f5f9] text-[#334155]">
                                {ses.visiblePapers.length} {ses.visiblePapers.length === 1 ? "paper" : "papers"}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Papers Table */}
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-[13.5px]">
                            <thead>
                              <tr>
                                <th className="bg-[#f8fafc] text-[#64748b] text-left font-semibold text-[11.5px] tracking-[0.06em] uppercase px-2.5 py-[7px] border-y border-[#e2e8f0]">
                                  Time
                                </th>
                                <th className="bg-[#f8fafc] text-[#64748b] text-left font-semibold text-[11.5px] tracking-[0.06em] uppercase px-2.5 py-[7px] border-y border-[#e2e8f0] whitespace-nowrap">
                                  Paper ID
                                </th>
                                <th className="bg-[#f8fafc] text-[#64748b] text-left font-semibold text-[11.5px] tracking-[0.06em] uppercase px-2.5 py-[7px] border-y border-[#e2e8f0]">
                                  Title &amp; presenting author
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {ses.visiblePapers.map((p, idx) => (
                                <tr
                                  key={`${p.id}-${idx}`}
                                  className="border-b border-[#eef2f7] last:border-b-0"
                                >
                                  <td className="px-2.5 py-2 align-top whitespace-nowrap text-[#334155] tabular-nums w-[1%]">
                                    {p.time}
                                  </td>
                                  <td className="px-2.5 py-2 align-top text-center w-[1%]">
                                    <span className="inline-block min-w-[40px] font-bold text-[#2b3a67] bg-[#eef1fa] rounded-md px-1.5 py-0.5 tabular-nums">
                                      <HighlightText text={p.id} query={normalizedQuery} />
                                    </span>
                                  </td>
                                  <td className="px-2.5 py-2 align-top">
                                    <div className="text-[#0f172a]">
                                      <HighlightText text={p.title} query={normalizedQuery} />
                                    </div>
                                    <div className="text-[#64748b] text-[12.8px] mt-0.5">
                                      <b className="text-[#1e293b] font-semibold">
                                        <HighlightText text={p.author} query={normalizedQuery} />
                                      </b>
                                      {p.tag && (
                                        <span
                                          className={`inline-block ml-1.5 text-[11px] font-bold rounded-[5px] px-1.5 align-[1px] ${
                                            /online/i.test(p.tag)
                                              ? "bg-[#e7f6ec] text-[#16794a]"
                                              : "bg-[#fde7e7] text-[#b42318]"
                                          }`}
                                        >
                                          {p.tag}
                                        </span>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="text-center text-[#64748b] py-12 bg-white border border-[#e2e8f0] rounded-2xl">
            <p className="text-base font-medium mb-3">No papers match your search.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-[#2b3a67] text-white text-sm font-semibold hover:bg-[#1f2a4d] transition-colors cursor-pointer"
            >
              Show all 255 papers
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
