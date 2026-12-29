import { ArrowUpRight, Plus } from "lucide-react";
import ProjectShowcase from "./ProjectShowcase";
import VerticalCarousel, { FilmSequence } from "./VerticalCarousel";
import Hero from "./Hero";
import MobileMenu from "./MobileMenu";

const expertise = [
  ["01", "Prima di girare", "Dove si vedrà il video? È una delle prime cose che ti chiedo. Cambia il modo in cui scrivo le scene, scelgo le location e preparo le inquadrature."],
  ["02", "Regia e riprese", "Giro in prima persona. Per alcuni lavori bastiamo io e la camera, per altri metto insieme una squadra e seguo la regia sul set."],
  ["03", "Montaggio, suono e colore", "Monto le scene e ti mando una prima versione. Una volta scelto insieme il taglio, lavoro sui suoni, sulla musica e sul colore."],
  ["04", "Consegna", "Ti consegno il master e le versioni concordate. Per i tagli verticali rivedo le singole inquadrature e il ritmo del montaggio."],
];

function Brand() {
  return <><img src="/logo-mattia-dal-ben.png" width="48" height="48" alt="" /><span>DAL BEN MATTIA<span className="brand-sub">VIDEOMAKER</span></span></>;
}

export default function Home() {
  return (
    <main id="top">
      <a className="skip-link" href="#work">Vai ai lavori</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Dal Ben Mattia, home"><Brand /></a>
        <nav aria-label="Navigazione principale"><a href="#work">Lavori <sup>06</sup></a><a href="#profile">Profilo</a><a href="#expertise">Approccio</a></nav>
        <a className="header-cta" href="#contact">Parliamone <ArrowUpRight size={18} /></a>
        <MobileMenu />
      </header>
      <Hero />
      <section className="work" id="work" aria-labelledby="work-title">
        <h2 className="collection-title" id="work-title">Selected work</h2>
        <ProjectShowcase />
      </section>
      <VerticalCarousel />
      <div className="studio">
        <section className="profile" id="profile" aria-labelledby="profile-title">
          <p className="kicker">Dietro la camera</p>
          <h2 id="profile-title">Mattia Dal Ben</h2>
          <p className="bio">Sono un videomaker indipendente della provincia di Venezia. Giro e monto spot, video di eventi e film di matrimonio, in Italia e all’estero.</p>
          <FilmSequence />
        </section>
        <section id="expertise" aria-labelledby="expertise-title">
          <h2 className="kicker" id="expertise-title">Come lavoro</h2>
          <div className="expertise-list">
            {expertise.map(([number, title, copy]) => (
              <details key={number} name="production" open={number === "01"}>
                <summary>
                  <span className="step-number">{number}</span>
                  <span>{title}</span>
                  <Plus size={19} aria-hidden="true" />
                </summary>
                <p>{copy}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div>
          <h2 className="kicker" id="contact-title">Contatti</h2>
          <a className="email" href="mailto:creative@dalbenmattia.com">
            creative@dalbenmattia.com <ArrowUpRight strokeWidth={1.5} />
          </a>
        </div>
        <a className="phone" href="tel:+393420727868">+39 342 072 7868</a>
      </section>
      <footer><a className="brand footer-brand" href="#top"><Brand /></a><div className="socials" aria-label="Social"><a href="https://www.instagram.com/mattia.dalben/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a><a href="https://vimeo.com/dalbenmattia" target="_blank" rel="noreferrer">Vimeo <ArrowUpRight size={14} /></a><a href="https://www.youtube.com/@dalbenmattia" target="_blank" rel="noreferrer">YouTube <ArrowUpRight size={14} /></a><a href="https://www.linkedin.com/in/mattia-dal-ben-6a33241b0/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a></div><p>© {new Date().getFullYear()} Dal Ben Mattia</p></footer>
    </main>
  );
}
