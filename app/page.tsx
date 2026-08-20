import { Hero } from "./components/hero";
import { SiteHeader } from "./components/site-header";
import { AboutFernando } from "./components/about-fernando";
import { Education } from "./components/education";
import { Contact } from "./components/contact";
import { FinalCta } from "./components/final-cta";
import { SiteFooter } from "./components/site-footer";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#inicio">Saltar al contenido</a>
      <SiteHeader />
      <main>
        <Hero />
        <AboutFernando />
        <Education />
        <Contact />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
