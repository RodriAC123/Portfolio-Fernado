import { Hero } from "./components/hero";
import { SiteHeader } from "./components/site-header";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#inicio">Saltar al contenido</a>
      <SiteHeader />
      <main>
        <Hero />
      </main>
    </>
  );
}
