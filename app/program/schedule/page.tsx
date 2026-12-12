import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Award,
  Calendar,
  Clock,
  Download,
  FileText,
  Info,
  Layers,
  LayoutTemplate,
  MapPin,
  Presentation,
  BookOpen,
  ArrowRight,
  Image as ImageIcon,
} from "lucide-react"

export const metadata = {
  title: "Brochure & Templates | COPEN 14",
  description:
    "Conference brochure, presentation templates, Program in a Nutshell, Oral & Poster presentation schedules, and guidelines for COPEN 14 at MNIT Jaipur.",
}

export default function ProgramSchedulePage() {
  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Hero Banner matching COPEN 14 Design Theme */}
      <div className="relative bg-gradient-to-br from-slate-900 via-primary to-slate-900 text-white py-14 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />

        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs md:text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>Brochures, Templates & Presenter Guidelines</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white mb-4">
            Brochure & Templates
          </h1>

          <p className="text-base md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
            14th International Conference on Precision, Meso, Micro and Nano Engineering (COPEN 14)
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs md:text-sm text-slate-300">
            <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-full border border-white/10">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>18 – 20 December 2026</span>
            </div>
            <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-full border border-white/10">
              <MapPin className="w-4 h-4 text-rose-400" />
              <span>VLTC, MNIT Jaipur, Rajasthan, India</span>
            </div>
            <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-full border border-white/10">
              <Clock className="w-4 h-4 text-sky-400" />
              <span>Oral & Poster Presentation Resources</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow bg-slate-50 dark:bg-slate-950 py-10 md:py-16">
        <div className="container mx-auto px-4 max-w-5xl space-y-8">
          {/* 1. Featured Top Highlight Banner (Springer / Accepted Papers) */}
          <Card className="border-primary/25 bg-gradient-to-r from-primary/10 via-white to-sky-50 dark:from-primary/20 dark:via-slate-900 dark:to-sky-950/30 shadow-sm overflow-hidden">
            <CardContent className="p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                  <Award className="w-4 h-4" />
                  <span>COPEN 14 · Accepted Papers & Springer Proceedings</span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-foreground">
                  List of Accepted Papers (233 Papers) & Best Paper Awards in Association with Springer
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Verify your Paper ID in the official accepted list or review Springer publication guidelines.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
                <Button asChild size="sm" className="font-semibold">
                  <Link href="/accepted-papers" className="inline-flex items-center gap-1.5">
                    <span>Accepted Papers</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </Button>
                <Button asChild size="sm" variant="outline" className="font-semibold bg-white dark:bg-slate-900">
                  <Link href="/publications">Springer Proceedings</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 2. Presentation Templates (Oral + Poster) */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-primary flex items-center gap-2">
                <LayoutTemplate className="w-5 h-5" />
                <span>Presentation Templates</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Card className="border border-border/70 hover:border-primary/40 transition-all shadow-xs bg-white dark:bg-slate-900">
                <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        <Presentation className="w-5 h-5" />
                      </div>
                      <Badge className="bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/20 text-xs font-semibold">
                        Available Now
                      </Badge>
                    </div>
                    <h3 className="text-lg font-bold text-foreground pt-1">
                      Oral Presentation Template
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      Official COPEN 14 PowerPoint presentation template (.pptx) for speakers presenting in the 7 parallel technical tracks.
                    </p>
                  </div>
                  <Button asChild className="w-full justify-center text-xs sm:text-sm font-semibold">
                    <a
                      href="/0-COPEN_14_Oral_Presentation_Template_7_%20Minutes.pptx"
                      download="COPEN_14_Oral_Presentation_Template_7_Minutes.pptx"
                      className="inline-flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Oral Template (.pptx)</span>
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border border-border/70 hover:border-primary/40 transition-all shadow-xs bg-white dark:bg-slate-900">
                <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        <ImageIcon className="w-5 h-5" />
                      </div>
                      <Badge variant="secondary" className="text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/60">
                        To Be Uploaded Soon
                      </Badge>
                    </div>
                    <h3 className="text-lg font-bold text-foreground pt-1">
                      Poster Presentation Template
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      Official A0 size poster layout template designed for COPEN 14 poster sessions at VLTC, MNIT Jaipur.
                    </p>
                  </div>
                  <Button disabled variant="outline" className="w-full justify-center text-xs sm:text-sm font-semibold">
                    Template Link Will Be Updated Soon
                  </Button>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* 3. Final Oral & Poster Schedules */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-primary flex items-center gap-2">
                <FileText className="w-5 h-5" />
                <span>Session-Wise Presentation Schedules</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Card className="border border-border/70 hover:border-primary/40 transition-all shadow-xs bg-white dark:bg-slate-900">
                <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge className="bg-sky-600/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-600/20">
                        7 Parallel Technical Tracks
                      </Badge>
                      <Badge variant="secondary" className="text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/60">
                        To Be Announced Soon
                      </Badge>
                    </div>
                    <h3 className="text-lg font-bold text-foreground pt-1">
                      ORAL PRESENTATION SCHEDULE (Final)
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      Final track-wise oral presentation schedule, paper slots, and hall numbers for accepted oral authors across Sessions 1–28 at VLTC, MNIT Jaipur.
                    </p>
                  </div>
                  <Button disabled variant="outline" className="w-full justify-center text-xs sm:text-sm font-semibold">
                    Oral Schedule Will Be Updated Soon
                  </Button>
                </CardContent>
              </Card>

              <Card className="border border-border/70 hover:border-primary/40 transition-all shadow-xs bg-white dark:bg-slate-900">
                <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge className="bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/20">
                        A0 Poster Display
                      </Badge>
                      <Badge variant="secondary" className="text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/60">
                        To Be Announced Soon
                      </Badge>
                    </div>
                    <h3 className="text-lg font-bold text-foreground pt-1">
                      POSTER PRESENTATION (Final)
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      Final poster presentation schedule, board numbers, and evaluation slots for accepted poster authors at VLTC, MNIT Jaipur.
                    </p>
                  </div>
                  <Button disabled variant="outline" className="w-full justify-center text-xs sm:text-sm font-semibold">
                    Poster Schedule Will Be Updated Soon
                  </Button>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* 5. Important Presentation Notes (Matching Screenshot Guidelines) */}
          <Card className="border border-amber-300/80 dark:border-amber-800/60 bg-white dark:bg-slate-900 shadow-xs">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-destructive font-bold text-base sm:text-lg">
                <Info className="w-5 h-5 shrink-0" />
                <span>Note for Presenters:</span>
              </div>

              <div className="space-y-3 text-sm sm:text-base leading-relaxed">
                <p className="text-foreground">
                  <span className="font-bold text-primary">Oral presentations: </span>
                  The maximum time allotted for oral presentations including Q&amp;A is{" "}
                  <strong>15 minutes</strong>.
                </p>

                <p className="text-foreground">
                  <span className="font-bold text-primary">Poster presentation: </span>
                  Please bring printed posters in <strong>A0 size</strong>. Posters must be displayed at the designated poster display area during{" "}
                  <strong>18–20 December 2026</strong> at VLTC, MNIT Jaipur; exact display and evaluation timings will be notified shortly.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 6. Program Brochure Card */}
          <Card className="border border-border/70 bg-white dark:bg-slate-900 shadow-xs">
            <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-foreground">
                    Program Brochure
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Downloadable complete COPEN 14 Conference Program Booklet & Technical Tracks Directory.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
                <Badge variant="secondary" className="text-xs sm:text-sm font-semibold px-3 py-1.5 bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/60">
                  Brochure Will Be Uploaded Soon
                </Badge>
                <Button asChild size="sm" variant="outline" className="font-semibold">
                  <Link href="/program/brochure" className="inline-flex items-center gap-1.5">
                    <span>Brochure Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 6. Program in a Nutshell CTA */}
          <Card className="border-2 border-primary/30 bg-gradient-to-br from-slate-900 via-primary to-slate-900 text-white shadow-lg overflow-hidden">
            <CardContent className="p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 bg-amber-400/20 px-2.5 py-0.5 rounded border border-amber-400/30">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Master Conference Timetable</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  PROGRAM IN A NUTSHELL
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
                  View the complete 3-day session-by-session conference schedule (18–20 December 2026) including all Keynote Talks, Invited Sessions, Industry Sponsors’ Talks, and 7 Parallel Technical Tracks.
                </p>
              </div>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="bg-white text-slate-900 hover:bg-slate-100 font-bold shadow-md shrink-0 px-6"
              >
                <Link href="/program" className="inline-flex items-center gap-2">
                  <span>View Program in a Nutshell</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </main>
  )
}
