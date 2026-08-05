import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { StatsBar } from "@/components/sections/stats-bar";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { Services } from "@/components/sections/services";
import { About } from "@/components/sections/about";
import { WhyUs } from "@/components/sections/why-us";
import { Owner } from "@/components/sections/owner";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <StatsBar />
        {/* <LogoMarquee /> */}
        <Services />
        <About />
        <WhyUs />
        <Owner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
