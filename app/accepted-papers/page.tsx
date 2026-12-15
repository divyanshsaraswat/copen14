import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AcceptedPapersView } from "@/components/accepted-papers-view"
import acceptedPapers from "@/lib/accepted-papers.json"

export const metadata = {
  title: "COPEN 14 – Tentative List of Accepted Papers for Presentation",
  description:
    `Tentative list of ${acceptedPapers.length} accepted papers for presentation at the 14th International Conference on Precision, Meso, Micro and Nano Engineering (COPEN 14), MNIT Jaipur.`,
}

export default function AcceptedPapersPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F4F7FB]">
      <Header />
      <div className="flex-grow">
        <AcceptedPapersView />
      </div>
      <Footer />
    </main>
  )
}
