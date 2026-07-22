import { Navbar } from "@/components/shared/navbar"
import { Footer } from "@/components/shared/footer"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
import { Community } from "@/components/sections/community"
import { Skills } from "@/components/sections/skills"
import { Education } from "@/components/sections/education"
import { Hobbies } from "@/components/sections/hobbies"
import { Contact } from "@/components/sections/contact"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Community />
        <Skills />
        <Education />
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
