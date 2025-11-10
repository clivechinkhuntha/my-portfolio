// src/app/page.tsx
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import ProjectsSection from '@/components/ProjectsSection'
import Skills from '@/components/Skills'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <About />
      <ProjectsSection />
      <Skills />
      <ContactSection />
      <Footer />
    </main>
  )
}