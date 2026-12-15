import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import acceptedPapers from "@/lib/accepted-papers.json"
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Download,
  FileText,
  Layers,
  MapPin,
  Mic,
  Users,
} from "lucide-react"

export const metadata = {
  title: "Conference Brochure | COPEN 14",
  description:
    "Official Conference Brochure, Pre-Conference Workshop Flyer, and Programme Highlights for COPEN 14 at MNIT Jaipur (18–20 December 2026).",
}

export default function ProgramBrochurePage() {
  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Hero Banner matching COPEN 14 Design Theme */}
      <div className="relative bg-gradient-to-br from-slate-900 via-primary to-slate-900 text-white py-14 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />

        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs md:text-sm font-medium mb-4">
            <BookOpen className="w-4 h-4 text-amber-300" />
            <span>Conference Publications & Brochures</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white mb-4">
            Conference Brochure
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
              <Layers className="w-4 h-4 text-sky-400" />
              <span>{acceptedPapers.length} Accepted Papers • 7 Parallel Tracks</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow bg-slate-50 dark:bg-slate-950 py-10 md:py-16">
        <div className="container mx-auto px-4 max-w-5xl space-y-8">
          {/* Conference Programme Booklet Highlight */}
          <Card className="border-2 border-primary/25 bg-white dark:bg-slate-900 shadow-md overflow-hidden">
            <CardContent className="p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                  <Badge className="bg-primary/10 text-primary border border-primary/25 hover:bg-primary/15">
                    COPEN 14 Official Booklet
                  </Badge>
                  <Badge variant="secondary" className="bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/60">
                    Final PDF Uploading Soon
                  </Badge>
                </div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-foreground">
                  COPEN 14 Conference Program Brochure & Souvenir
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                  The consolidated downloadable Conference Program Brochure containing complete session allocations, hall maps, keynote abstracts, and sponsor profiles is being finalized for release. Meanwhile, you can explore the full 3-day schedule and workshop flyer below.
                </p>
              </div>
              <Button asChild size="lg" className="font-semibold shrink-0 px-6">
                <Link href="/program" className="inline-flex items-center gap-2">
                  <span>View Programme Schedule</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Available Conference Flyers & Templates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Card className="border border-border/70 bg-white dark:bg-slate-900 shadow-xs">
              <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <FileText className="w-5 h-5" />
                    </div>
                    <Badge className="bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                      Available Now
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold text-foreground pt-1">
                    Pre-Conference Workshop Flyer
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Download the official flyer for the Pre-Conference Workshop on 17 December 2026 at MNIT Jaipur (02:00 PM – 05:45 PM).
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button asChild className="flex-1 text-xs sm:text-sm font-semibold">
                    <a
                      href="/flyer.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      download="COPEN14_Pre_Conference_Workshop_Flyer.pdf"
                      className="inline-flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Flyer (PDF)</span>
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="text-xs sm:text-sm font-semibold">
                    <Link href="/workshops/pre">Workshop Info</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/70 bg-white dark:bg-slate-900 shadow-xs">
              <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <Badge className="bg-sky-600/15 text-sky-700 dark:text-sky-300 border border-sky-500/30">
                      Schedules & Templates
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold text-foreground pt-1">
                    Presentation Schedules & Guidelines
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Access Program in a Nutshell, Oral Presentation schedule, slide templates, and presenter guidelines.
                  </p>
                </div>
                <Button asChild variant="outline" className="w-full text-xs sm:text-sm font-semibold">
                  <Link href="/program/schedule" className="inline-flex items-center justify-center gap-1.5">
                    <span>Open Schedule & Templates</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Conference Overview Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="border border-border/60 bg-white dark:bg-slate-900">
              <CardContent className="p-5 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-bold text-foreground">20 Expert Talks</div>
                  <div className="text-xs text-muted-foreground">9 Keynotes & 11 Invited Lectures</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/60 bg-white dark:bg-slate-900">
              <CardContent className="p-5 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-sky-500/10 text-sky-600 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-bold text-foreground">28 Sessions</div>
                  <div className="text-xs text-muted-foreground">Across 7 Parallel Technical Tracks</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/60 bg-white dark:bg-slate-900">
              <CardContent className="p-5 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-bold text-foreground">{acceptedPapers.length} Papers</div>
                  <div className="text-xs text-muted-foreground">Accepted for COPEN 14</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
