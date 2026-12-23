import ArticleSection from "@/components/ArticleSection"
import { Footer } from "@/components/Footer"
import { HeroSection } from "@/components/HeroSection"
import { NavBar } from "@/components/NavBar"

// หน้าแรกของเว็บ ใช้โครงเดิมจากงานก่อนหน้า
function HomePage() {
  return (
    <div className="min-h-screen bg-white font-[Poppins,sans-serif] text-ink">
      <NavBar />
      <HeroSection />
      <ArticleSection />
      <Footer />
    </div>
  )
}

export default HomePage
