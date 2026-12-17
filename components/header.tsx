"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"

function useOutsideAlerter(refs: React.RefObject<HTMLElement>[], closeAll: () => void) {
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!refs.some(ref => ref.current && ref.current.contains(event.target as Node))) {
        closeAll()
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [refs, closeAll])
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<"about" | "program" | "workshops" | "more" | null>(null)
  const [activeAnnouncement, setActiveAnnouncement] = useState<0 | 1>(0)
  const [isAnnouncementPaused, setIsAnnouncementPaused] = useState(false)

  useEffect(() => {
    if (isAnnouncementPaused) return
    const timer = window.setInterval(() => {
      setActiveAnnouncement((prev) => (prev === 0 ? 1 : 0))
    }, 4500)
    return () => window.clearInterval(timer)
  }, [isAnnouncementPaused])

  const aboutRef = useRef<HTMLDivElement | null>(null)
  const programRef = useRef<HTMLDivElement | null>(null)
  const workshopsRef = useRef<HTMLDivElement | null>(null)
  const moreRef = useRef<HTMLDivElement | null>(null)
  const mobileMenuRef = useRef<HTMLDivElement | null>(null)

  // Close all dropdowns on outside click
  useOutsideAlerter(
    [aboutRef as React.RefObject<HTMLElement>, programRef as React.RefObject<HTMLElement>, workshopsRef as React.RefObject<HTMLElement>, moreRef as React.RefObject<HTMLElement>, mobileMenuRef as React.RefObject<HTMLElement>], 
    () => setOpenDropdown(null)
  )

  // Prevent background scroll on mobile menu open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "unset"
    return () => { document.body.style.overflow = "unset" }
  }, [isMobileMenuOpen])

  // Close menu on scroll/resize
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
      setOpenDropdown(null)
    }
    window.addEventListener("scroll", handleScroll)
    window.addEventListener("resize", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
    }
  }, [])

  const preProgramNavItems = [
    { name: "Committee", href: "/committee" },
    { name: "Publications", href: "/publications" },
    { name: "Sponsors", href: "/sponsors" },
    { name: "Speakers", href: "/speakers" },
  ]

  const postProgramNavItems = [
    { name: "Pre-Conference Workshop", href: "/workshops/pre" },
    { name: "Travel & Hospitality", href: "/hospitality" },
  ]

  const programMenuItems = [
    { name: "Schedule", href: "/program" },
    { name: "Brochure/Templates", href: "/program/schedule" },
  ]

  const aboutMenuItems = [
    { name: "COPEN", href: "/about/copen" },
    { name: "COPEN Comprehensive Portal", href: "/about/portal" },
    { name: "Pink City - Jaipur", href: "/about/jaipur" },
    
    
  
    // { name: "NIT Calicut", href: "/about/nit-calicut" },
    // { name: "IIT Palakkad", href: "/about/iit-palakkad" },
    // { name: "IIST Thiruvananthapuram", href: "/about/iist-thiruvananthapuram" },
    // { name: "NITK Surathkal", href: "/about/nitk-surathkal" },
  ]

  // const workshopsMenuItems = [
  //   { name: "Pre Conference Workshops", href: "/workshops/pre" },
  //   { name: "Post Conference Workshops", href: "/workshops/post" },
  // ]

  const moreMenuItems = [
    { name: "Call for Papers", href: "/call-for-papers" },
    { name: "MNIT Jaipur", href: "/about/mnit-jaipur" },
    // { name: "Travel & Hospitality", href: "/hospitality" },
    // { name: "Pre‑COPEN Events", href: "/pre-copen-events" },
    { name: "Contact Us", href: "/contact" },
  ]

  // Dropdown rendering helper
  const Dropdown = ({ open, children, refEl }: any) =>
    open && (
      <div
        ref={refEl}
        tabIndex={-1}
        className="absolute top-full left-0 mt-2 w-64 bg-white border rounded-md shadow-2xl z-40 p-2 ring-1 ring-black/5 animate-fade-in"
        role="menu"
      >
        {children}
      </div>
    )

  return (
    <>
      {/* Top Announcement Bar */}
      <div
        className="w-full bg-[#c94022] text-white border-b border-black/10"
        onMouseEnter={() => setIsAnnouncementPaused(true)}
        onMouseLeave={() => setIsAnnouncementPaused(false)}
        onFocus={() => setIsAnnouncementPaused(true)}
        onBlur={() => setIsAnnouncementPaused(false)}
      >
        <div className="max-w-[1536px] mx-auto px-4 py-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-center text-xs sm:text-sm">
          <div className="grid items-center justify-items-center">
            {/* Bubble 1: Oral Presentation Schedule */}
            <div
              aria-hidden={activeAnnouncement !== 0}
              className={`col-start-1 row-start-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 transition-all duration-700 ease-in-out ${
                activeAnnouncement === 0
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-1 pointer-events-none select-none"
              }`}
            >
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white text-[#c94022] text-[11px] font-bold uppercase tracking-wider shrink-0 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c94022] animate-pulse" />
                Live
              </span>
              <span className="font-medium tracking-wide">
                Oral Presentation Schedule (Final) for COPEN 14 (255 Papers) is now live!
              </span>
              <Link
                href="/program/oral-schedule"
                tabIndex={activeAnnouncement === 0 ? 0 : -1}
                className="inline-flex items-center justify-center px-3.5 py-1 border border-white/85 rounded-sm text-xs sm:text-sm font-medium text-white hover:bg-white hover:text-[#c94022] transition-colors shrink-0"
              >
                Click to view
              </Link>
            </div>

            {/* Bubble 2: Tentative List of Accepted Papers */}
            <div
              aria-hidden={activeAnnouncement !== 1}
              className={`col-start-1 row-start-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 transition-all duration-700 ease-in-out ${
                activeAnnouncement === 1
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 translate-y-1 pointer-events-none select-none"
              }`}
            >
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/15 border border-white/30 text-white text-[11px] font-semibold uppercase tracking-wider shrink-0">
                Papers
              </span>
              <span className="font-medium tracking-wide">
                Tentative List of Accepted Papers for COPEN 14 (248 Papers) is now announced!
              </span>
              <Link
                href="/accepted-papers"
                tabIndex={activeAnnouncement === 1 ? 0 : -1}
                className="inline-flex items-center justify-center px-3.5 py-1 border border-white/85 rounded-sm text-xs sm:text-sm font-medium text-white hover:bg-white hover:text-[#c94022] transition-colors shrink-0"
              >
                Click to view
              </Link>
            </div>
          </div>

          {/* Interactive Bubble Indicators */}
          <div className="flex items-center gap-1.5 shrink-0" role="tablist" aria-label="Announcements">
            <button
              type="button"
              role="tab"
              aria-selected={activeAnnouncement === 0}
              aria-label="Oral Presentation Schedule announcement"
              onClick={() => setActiveAnnouncement(0)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeAnnouncement === 0
                  ? "w-6 bg-white"
                  : "w-2 bg-white/45 hover:bg-white/80"
              }`}
            />
            <button
              type="button"
              role="tab"
              aria-selected={activeAnnouncement === 1}
              aria-label="Tentative List of Accepted Papers announcement"
              onClick={() => setActiveAnnouncement(1)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeAnnouncement === 1
                  ? "w-6 bg-white"
                  : "w-2 bg-white/45 hover:bg-white/80"
              }`}
            />
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 w-full">
      <div className={`transition ${isScrolled ? "bg-white/80 shadow-md backdrop-blur" : "bg-white"}`}>
        <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex justify-between items-center h-16 gap-3 lg:gap-4 xl:gap-8">
            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0 mr-2 xl:mr-4">
              <Image src="/images/copen.png" alt="MNIT Jaipur" width={40} height={40} className="rounded-full shrink-0" />
              <div className="ml-2.5 shrink-0 whitespace-nowrap">
                <p className="font-serif font-bold text-base xl:text-lg text-primary leading-tight">COPEN 14</p>
                <span className="text-[11px] xl:text-xs text-muted-foreground block leading-tight">MNIT Jaipur</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center justify-center flex-1 gap-1.5 xl:gap-2.5 2xl:gap-4 relative text-[11px] xl:text-[13px] 2xl:text-sm whitespace-nowrap">
              <Link href="/" className="font-medium hover:text-primary transition-colors py-1 px-1 xl:px-1.5">Home</Link>
              
              {/* About Dropdown */}
              <div className="relative" ref={aboutRef}>
                <button
                  className="flex items-center gap-0.5 xl:gap-1 font-medium hover:text-primary transition-colors py-1 px-1 xl:px-1.5"
                  aria-haspopup="menu"
                  aria-expanded={openDropdown === "about"}
                  onClick={() => setOpenDropdown(openDropdown === "about" ? null : "about")}
                  onFocus={() => setOpenDropdown("about")}
                  tabIndex={0}
                  onKeyDown={e => (e.key === "Enter" || e.key === " ") && setOpenDropdown(openDropdown === "about" ? null : "about")}
                >
                  About <ChevronDown className="w-3 h-3 xl:w-3.5 xl:h-3.5" />
                </button>
                <Dropdown open={openDropdown === "about"} refEl={aboutRef}>
                  {aboutMenuItems.map(item => (
                    <Link key={item.name} href={item.href} className="block px-4 py-2 rounded hover:bg-gray-100 text-sm" onClick={() => setOpenDropdown(null)}>
                      {item.name}
                    </Link>
                  ))}
                </Dropdown>
              </div>

              {preProgramNavItems.map(item => (
                <Link key={item.name} href={item.href} className="font-medium hover:text-primary transition-colors py-1 px-1 xl:px-1.5">
                  {item.name}
                </Link>
              ))}

              {/* Program Dropdown */}
              <div className="relative" ref={programRef}>
                <button
                  className="flex items-center gap-0.5 xl:gap-1 font-medium hover:text-primary transition-colors py-1 px-1 xl:px-1.5"
                  aria-haspopup="menu"
                  aria-expanded={openDropdown === "program"}
                  onClick={() => setOpenDropdown(openDropdown === "program" ? null : "program")}
                  tabIndex={0}
                  onKeyDown={e => (e.key === "Enter" || e.key === " ") && setOpenDropdown(openDropdown === "program" ? null : "program")}
                >
                  Program <ChevronDown className="w-3 h-3 xl:w-3.5 xl:h-3.5" />
                </button>
                <Dropdown open={openDropdown === "program"} refEl={programRef}>
                  {programMenuItems.map(item => (
                    <Link key={item.name} href={item.href} className="block px-4 py-2 rounded hover:bg-gray-100 text-sm" onClick={() => setOpenDropdown(null)}>
                      {item.name}
                    </Link>
                  ))}
                </Dropdown>
              </div>

              {postProgramNavItems.map(item => (
                <Link key={item.name} href={item.href} className="font-medium hover:text-primary transition-colors py-1 px-1 xl:px-1.5">
                  {item.name}
                </Link>
              ))}

              {/* Workshops Dropdown */}
              <div className="relative" ref={workshopsRef}>
                {/* <button
                  className="flex items-center gap-1 text-sm font-medium hover:text-primary"
                  aria-haspopup="menu"
                  aria-expanded={openDropdown === "workshops"}
                  onClick={() => setOpenDropdown(openDropdown === "workshops" ? null : "workshops")}
                  onFocus={() => setOpenDropdown("workshops")}
                  tabIndex={0}
                  onKeyDown={e => (e.key === "Enter" || e.key === " ") && setOpenDropdown(openDropdown === "workshops" ? null : "workshops")}
                >
                  Workshops <ChevronDown className="w-4 h-4" />
                </button> */}
                {/* <Dropdown open={openDropdown === "workshops"} refEl={workshopsRef}>
                  {workshopsMenuItems.map(item => (
                    <Link key={item.name} href={item.href} className="block px-4 py-2 rounded hover:bg-gray-100" onClick={() => setOpenDropdown(null)}>
                      {item.name}
                    </Link>
                  ))}
                </Dropdown> */}
              </div>

              {/* More Dropdown */}
              <div className="relative" ref={moreRef}>
                <button
                  className="flex items-center gap-0.5 xl:gap-1 font-medium hover:text-primary transition-colors py-1 px-1 xl:px-1.5"
                  aria-haspopup="menu"
                  aria-expanded={openDropdown === "more"}
                  onClick={() => setOpenDropdown(openDropdown === "more" ? null : "more")}
                  onFocus={() => setOpenDropdown("more")}
                  tabIndex={0}
                  onKeyDown={e => (e.key === "Enter" || e.key === " ") && setOpenDropdown(openDropdown === "more" ? null : "more")}
                >
                  More <ChevronDown className="w-3 h-3 xl:w-3.5 xl:h-3.5" />
                </button>
                <Dropdown open={openDropdown === "more"} refEl={moreRef}>
                  {moreMenuItems.map(item => (
                    <Link key={item.name} href={item.href} className="block px-4 py-2 rounded hover:bg-gray-100 text-sm" onClick={() => setOpenDropdown(null)}>
                      {item.name}
                    </Link>
                  ))}
                </Dropdown>
              </div>
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center space-x-2 shrink-0 ml-2">
              <Button className="hidden lg:inline-flex text-xs xl:text-sm px-3.5 xl:px-4 h-9 font-semibold shrink-0" asChild>
                <Link href="/registration">Register Now</Link>
              </Button>
              <button
                className="lg:hidden p-2 rounded-md hover:bg-gray-100"
                aria-label="Open menu"
                onClick={() => setIsMobileMenuOpen((v) => !v)}
              >
                {isMobileMenuOpen ? <X size={26}/> : <Menu size={26}/>}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div ref={mobileMenuRef} className="lg:hidden bg-white shadow-xl px-6 py-4 absolute top-16 left-0 right-0 z-50 border-t max-h-[calc(100vh-4rem)] overflow-y-auto">
            <Link href="/" className="block py-2 font-medium" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <button
              className="w-full flex items-center justify-between py-2 font-medium"
              onClick={() => setOpenDropdown(openDropdown === "about" ? null : "about")}
              aria-haspopup="menu"
              aria-expanded={openDropdown === "about"}
            >
              About <ChevronDown className="w-4 h-4" />
            </button>
            {openDropdown === "about" && (
              <div className="pl-3 mb-2">
                {aboutMenuItems.map(item => (
                  <Link key={item.name} href={item.href} className="block py-1 text-sm" onClick={() => { setIsMobileMenuOpen(false); setOpenDropdown(null); }}>
                    {item.name}
                  </Link>
                ))}
              </div>
            )}

            {preProgramNavItems.map(item => (
              <Link key={item.name} href={item.href} className="block py-2 font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                {item.name}
              </Link>
            ))}

            <button
              className="w-full flex items-center justify-between py-2 font-medium"
              onClick={() => setOpenDropdown(openDropdown === "program" ? null : "program")}
              aria-haspopup="menu"
              aria-expanded={openDropdown === "program"}
            >
              Program <ChevronDown className="w-4 h-4" />
            </button>
            {openDropdown === "program" && (
              <div className="pl-3 mb-2">
                {programMenuItems.map(item => (
                  <Link key={item.name} href={item.href} className="block py-1 text-sm" onClick={() => { setIsMobileMenuOpen(false); setOpenDropdown(null); }}>
                    {item.name}
                  </Link>
                ))}
              </div>
            )}

            {postProgramNavItems.map(item => (
              <Link key={item.name} href={item.href} className="block py-2 font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                {item.name}
              </Link>
            ))}

            {/* <button
              className="w-full flex items-center justify-between py-2 font-medium"
              onClick={() => setOpenDropdown(openDropdown === "workshops" ? null : "workshops")}
              aria-haspopup="menu"
              aria-expanded={openDropdown === "workshops"}
            >
              Workshops <ChevronDown className="w-4 h-4" />
            </button> */}
            {/* {openDropdown === "workshops" && (
              // <div className="pl-3 mb-2">
              //   {workshopsMenuItems.map(item => (
              //     <Link key={item.name} href={item.href} className="block py-1 text-sm" onClick={() => { setIsMobileMenuOpen(false); setOpenDropdown(null); }}>
              //       {item.name}
              //     </Link>
              //   ))}
              // </div>
            )} */}
            <button
              className="w-full flex items-center justify-between py-2 font-medium"
              onClick={() => setOpenDropdown(openDropdown === "more" ? null : "more")}
              aria-haspopup="menu"
              aria-expanded={openDropdown === "more"}
            >
              More <ChevronDown className="w-4 h-4" />
            </button>
            {openDropdown === "more" && (
              <div className="pl-3 mb-2">
                {moreMenuItems.map(item => (
                  <Link key={item.name} href={item.href} className="block py-1 text-sm" onClick={() => { setIsMobileMenuOpen(false); setOpenDropdown(null); }}>
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
            <Button className="mt-4 w-full" asChild>
              <Link href="/registration" onClick={() => setIsMobileMenuOpen(false)}>
                Register Now
              </Link>
            </Button>
          </div>
        )}
      </div>
    </header>
    </>
  )
}
