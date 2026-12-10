import { Copilot } from "@/components/Copilot";
import { Hero } from "@/components/Hero";
import { ScrollFallback } from "@/components/ScrollFallback";
import { Career, Contact, Infra, Manifesto, Marquee, Nav, Preloader, Projects } from "@/components/Sections";
import { Work } from "@/components/Work";

export default function Page() {
  return (
    <div id="top" className="page">
      <a className="skip" href="#trabajo">
        Saltar al contenido
      </a>
      <Preloader />
      <Nav />
      <Hero />
      <main>
        <Marquee />
        <Manifesto />
        <Work />
        <Copilot />
        <Projects />
        <Infra />
        <Career />
      </main>
      <Contact />
      <ScrollFallback />
    </div>
  );
}
