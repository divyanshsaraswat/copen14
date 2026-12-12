"use client"

import React, { useMemo, useState } from "react"
import papersData from "@/lib/accepted-papers.json"

interface TextSegment {
  tag?: "sup" | "sub" | string
  text: string
}

interface AcceptedPaper {
  num: number
  id: string
  title: TextSegment[]
  authors: TextSegment[]
  affiliations: TextSegment[][]
}

const PAPERS = papersData as AcceptedPaper[]

function segmentsToText(segments: TextSegment[]): string {
  return segments.map((s) => s.text).join("")
}

function RichSegments({ segments }: { segments: TextSegment[] }) {
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.tag === "sup") {
          return (
            <sup key={idx} className="text-[0.72em] text-[#2E75B6] not-italic font-semibold">
              {seg.text}
            </sup>
          )
        }
        if (seg.tag === "sub") {
          return (
            <sub key={idx} className="text-[0.72em]">
              {seg.text}
            </sub>
          )
        }
        return <React.Fragment key={idx}>{seg.text}</React.Fragment>
      })}
    </>
  )
}

export function AcceptedPapersView() {
  const [query, setQuery] = useState("")

  const searchablePapers = useMemo(() => {
    return PAPERS.map((paper) => ({
      paper,
      searchText: [
        String(paper.num),
        paper.id,
        segmentsToText(paper.title),
        segmentsToText(paper.authors),
        ...paper.affiliations.map(segmentsToText),
      ]
        .join(" ")
        .toLowerCase(),
    }))
  }, [])

  const filteredPapers = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PAPERS
    return searchablePapers
      .filter((entry) => entry.searchText.includes(q))
      .map((entry) => entry.paper)
  }, [query, searchablePapers])

  const trimmedQuery = query.trim()

  return (
    <div className="bg-[#F4F7FB] text-[#1b2330] min-h-[calc(100vh-10rem)]">
      <div className="max-w-[1100px] mx-auto px-3.5 sm:px-[18px] pt-6 sm:pt-[26px] pb-12">
        {/* Header Box matching official HTML layout */}
        <div className="flex items-center gap-3 sm:gap-[18px] bg-white border border-[#D5DEE8] border-t-4 border-t-[#1F3864] rounded-lg px-3.5 py-3.5 sm:px-5 sm:py-4 shadow-xs">
          <img
            src="/images/mnit-logo.png"
            alt="MNIT Jaipur"
            className="h-11 sm:h-16 w-auto object-contain shrink-0"
          />
          <div className="flex-1 text-center min-w-0">
            <h1 className="m-0 text-[#1F3864] text-lg sm:text-[26px] font-bold leading-tight">
              Tentative List of Accepted Papers for Presentation
            </h1>
            <div className="text-[#C55A11] font-semibold text-xs sm:text-sm md:text-[15px] mt-1">
              COPEN 14 · 14th International Conference on Precision, Meso, Micro and Nano Engineering
            </div>
            <div className="text-[#666666] text-[11px] sm:text-[13px] mt-1">
              18–20 December 2026 · Malaviya National Institute of Technology Jaipur
            </div>
          </div>
          <img
            src="/images/copen.png"
            alt="COPEN 14"
            className="h-11 sm:h-16 w-auto object-contain shrink-0"
          />
        </div>

        {/* Search & Count Bar */}
        <div className="flex items-center flex-wrap gap-3 mt-[18px] mb-[10px]">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by Paper ID, title, author or institution…"
            aria-label="Search accepted papers by Paper ID, title, author or institution"
            className="flex-1 min-w-[220px] px-4 py-2.5 bg-white border border-[#b9c6d6] rounded-full text-sm sm:text-[15px] text-[#1b2330] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2E75B6]/40 focus:border-[#2E75B6]"
          />
          <span className="bg-[#1F3864] text-white rounded-full px-3.5 py-2 font-semibold text-xs sm:text-sm shrink-0">
            {trimmedQuery
              ? `${filteredPapers.length} of ${PAPERS.length} papers`
              : `${PAPERS.length} papers`}
          </span>
        </div>

        {/* Accepted Papers Table */}
        <div className="bg-white border border-[#D5DEE8] rounded-md overflow-x-clip shadow-xs">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="hidden sm:table-cell bg-[#1F3864] text-white text-[13px] sm:text-[14px] font-semibold p-2.5 text-center w-12 sticky top-16 z-10">
                  #
                </th>
                <th className="bg-[#1F3864] text-white text-[13px] sm:text-[14px] font-semibold p-2.5 text-left w-[108px] sm:w-[130px] sticky top-16 z-10">
                  Paper ID
                </th>
                <th className="bg-[#1F3864] text-white text-[13px] sm:text-[14px] font-semibold p-2.5 text-left sticky top-16 z-10">
                  Title, Author(s) and Affiliation(s)
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredPapers.map((paper, idx) => (
                <tr
                  key={paper.id}
                  className={idx % 2 === 1 ? "bg-[#F7FAFD]" : "bg-white"}
                >
                  <td className="hidden sm:table-cell border-t border-[#D5DEE8] px-3 py-2.5 align-top w-12 text-center text-[#888888] text-[13px]">
                    {paper.num}
                  </td>
                  <td className="border-t border-[#D5DEE8] px-2.5 sm:px-3 py-2.5 align-top sm:w-[130px] font-bold text-[#2E75B6] sm:whitespace-nowrap text-xs sm:text-[14px]">
                    {paper.id}
                  </td>
                  <td className="border-t border-[#D5DEE8] px-2.5 sm:px-3 py-2.5 align-top">
                    <div className="font-bold text-[#1F3864] text-sm sm:text-[15.5px] leading-[1.35]">
                      <RichSegments segments={paper.title} />
                    </div>
                    <div className="mt-1.5 text-xs sm:text-[14.5px] text-[#1b2330]">
                      <RichSegments segments={paper.authors} />
                    </div>
                    {paper.affiliations.length > 0 && (
                      <div className="mt-1 text-[11.5px] sm:text-[12.8px] text-[#555555] italic leading-[1.4] space-y-0.5">
                        {paper.affiliations.map((aff, aIdx) => (
                          <div key={aIdx}>
                            <RichSegments segments={aff} />
                          </div>
                        ))}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredPapers.length === 0 && (
            <div className="p-6 text-center text-[#777777] text-sm border-t border-[#D5DEE8]">
              No papers match your search.
            </div>
          )}
        </div>

        {/* Footer Note */}
        <p className="mt-4 text-[12.5px] sm:text-[13px] text-[#555555] text-center leading-relaxed">
          Papers are listed in order of Paper ID. Congratulations to all authors — see you at MNIT Jaipur! If you find an error in the listing please write to{" "}
          <a
            href="mailto:copen14@mnit.ac.in?cc=pankaj.mech@mnit.ac.in"
            className="text-[#2E75B6] font-medium underline hover:text-[#1F3864]"
          >
            copen14@mnit.ac.in
          </a>{" "}
          with cc:{" "}
          <a
            href="mailto:pankaj.mech@mnit.ac.in"
            className="text-[#2E75B6] font-medium underline hover:text-[#1F3864]"
          >
            pankaj.mech@mnit.ac.in
          </a>
        </p>
      </div>
    </div>
  )
}
