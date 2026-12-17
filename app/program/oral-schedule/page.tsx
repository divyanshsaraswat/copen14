import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { OralScheduleView } from "@/components/oral-schedule-view"

export const metadata = {
  title: "Oral Presentation Schedule (Final) | COPEN 14",
  description:
    "Final session-wise, track-wise Oral Presentation Schedule with paper slots and hall numbers at VLTC, MNIT Jaipur (18–20 December 2026).",
}

export default function OralSchedulePage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#f6f7fb]">
      <Header />
      <OralScheduleView />
      <Footer />
    </main>
  )
}
