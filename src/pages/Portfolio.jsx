import Header from "@/components/portfolio/Header"
import Hero from "@/components/portfolio/Hero"
import Summary from "@/components/portfolio/Summary"
import Skills from "@/components/portfolio/Skills"
import Projects from "@/components/portfolio/Projects"
import Contact from "@/components/portfolio/Contact"
import Footer from "@/components/portfolio/Footer"

export default function Portfolio() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Summary />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
