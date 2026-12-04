import { LanguageProvider } from '@/context/LanguageContext'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Highlights from '@/components/Highlights'
import TechStack from '@/components/TechStack'
import Experience from '@/components/Experience'
import Education from '@/components/Education'
// import Projects from '@/components/Projects'  // ซ่อนไว้ก่อน — เปิดเมื่อมีข้อมูล My Project จริง

export default function Home() {
  return (
    <LanguageProvider>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <Highlights />
        <Experience />
        <TechStack />
        <Education />
        {/* <Projects /> */}
      </main>
    </LanguageProvider>
  )
}
