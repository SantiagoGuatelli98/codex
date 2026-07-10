import type { Metadata } from "next";
import {
  ArrowDown,
  CalendarCheck,
  ChevronRight,
  Clock3,
  Instagram,
  MapPin,
  MessageCircle,
  Sparkles,
  Waves
} from "lucide-react";

const whatsappUrl =
  "https://wa.me/5491170615700?text=Hola%20NUR%20Pilates%2C%20quiero%20consultar%20horarios%20para%20una%20clase.";

const studioMoments = [
  {
    kicker: "01",
    title: "Reformer cuidado",
    text: "Clases guiadas para trabajar fuerza, postura y movilidad sin perder suavidad."
  },
  {
    kicker: "02",
    title: "Primeras veces",
    text: "Un inicio claro para quienes quieren empezar Pilates sin sentirse perdidas."
  },
  {
    kicker: "03",
    title: "Pilates & Brunch",
    text: "Encuentros especiales donde el estudio se vuelve plan, pausa y comunidad."
  }
];

const rituals = ["Llegás", "Respirás", "Alineás", "Activás", "Soltás"];

export const metadata: Metadata = {
  metadataBase: new URL("http://127.0.0.1:3000"),
  title: "NUR Pilates Lomas | Pilates Reformer en Lomas de Zamora",
  description:
    "Landing creativa para NUR Pilates: estudio de Pilates Reformer en Lomas de Zamora con reservas por WhatsApp.",
  openGraph: {
    title: "NUR Pilates Lomas",
    description: "Movimiento, energía y calma en Lomas de Zamora.",
    images: [{ url: "/nur/storefront.jpg" }]
  }
};

function NurLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "nur-logo nur-logo-compact" : "nur-logo"} aria-label="NUR Pilates">
      <span className="nur-logo-word">nur</span>
      <span className="nur-logo-sub">pilates</span>
    </div>
  );
}

export default function Home() {
  return (
    <main className="nur-page">
      <div className="nur-noise" aria-hidden="true" />
      <div className="nur-orbit nur-orbit-one" aria-hidden="true" />
      <div className="nur-orbit nur-orbit-two" aria-hidden="true" />

      <header className="nur-header">
        <a className="nur-header-brand" href="#top" aria-label="Volver al inicio">
          <NurLogo compact />
        </a>
        <nav className="nur-nav" aria-label="Secciones">
          <a href="#estudio">Estudio</a>
          <a href="#ritual">Ritual</a>
          <a href="#clases">Clases</a>
          <a href="#reservar">Reserva</a>
        </nav>
        <a className="nur-mini-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
          <MessageCircle aria-hidden="true" size={18} />
          <span>Reservar</span>
        </a>
      </header>

      <section className="nur-hero" id="top">
        <div className="nur-hero-copy">
          <div className="nur-badge nur-reveal">Lomas de Zamora / Pilates Reformer</div>
          <h1 className="nur-reveal">
            Movimiento con calma.
            <span> Fuerza con presencia.</span>
          </h1>
          <p className="nur-hero-lead nur-reveal">
            Un estudio boutique para entrenar en reformer, volver al cuerpo y reservar tu clase sin vueltas.
          </p>
          <div className="nur-hero-actions nur-reveal">
            <a className="nur-primary-button" href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" size={20} />
              Quiero mi clase
            </a>
            <a className="nur-ghost-button" href="#estudio">
              <ArrowDown aria-hidden="true" size={18} />
              Conocer el espacio
            </a>
          </div>
        </div>

        <div className="nur-hero-stage" aria-label="Foto del frente de NUR Pilates">
          <div className="nur-logo-disc nur-reveal">
            <NurLogo />
          </div>
          <figure className="nur-hero-photo nur-reveal">
            <img src="/nur/storefront.jpg" alt="Frente del estudio NUR Pilates en Lomas de Zamora" />
          </figure>
          <div className="nur-floating-note nur-reveal">
            <span>Av. Hipólito Yrigoyen 9792</span>
            <MapPin aria-hidden="true" size={18} />
          </div>
        </div>
      </section>

      <section className="nur-marquee" aria-label="Servicios destacados">
        <div className="nur-marquee-track">
          <span>reformer</span>
          <span>postura</span>
          <span>respiración</span>
          <span>movilidad</span>
          <span>brunch</span>
          <span>calma</span>
          <span>reformer</span>
          <span>postura</span>
          <span>respiración</span>
          <span>movilidad</span>
          <span>brunch</span>
          <span>calma</span>
        </div>
      </section>

      <section className="nur-studio" id="estudio">
        <div className="nur-section-label">El espacio</div>
        <div className="nur-studio-grid">
          <div className="nur-studio-image-wrap">
            <img src="/nur/studio-brunch.jpg" alt="Interior del estudio NUR Pilates con equipamiento y brunch" />
            <div className="nur-image-glow" aria-hidden="true" />
          </div>
          <div className="nur-studio-copy">
            <p className="nur-eyebrow">Luz cálida, madera, arcos y pausa.</p>
            <h2>Una estética que ya existe en el local, llevada a web.</h2>
            <p>
              La página toma el lenguaje visual del cartel circular, los espejos altos y los halos de luz para construir
              una experiencia más sensorial: menos plantilla, más marca.
            </p>
            <div className="nur-studio-signature">
              <Sparkles aria-hidden="true" size={22} />
              <span>Entrenar también puede sentirse como entrar a un lugar lindo.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="nur-ritual" id="ritual">
        <div className="nur-ritual-copy">
          <p className="nur-eyebrow">Ritual de clase</p>
          <h2>No es solo hacer ejercicios. Es bajar el ruido.</h2>
        </div>
        <div className="nur-ritual-line" aria-label="Secuencia de una clase">
          {rituals.map((ritual) => (
            <div className="nur-ritual-step" key={ritual}>
              <span />
              <p>{ritual}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="nur-classes" id="clases">
        <div className="nur-section-heading">
          <p className="nur-eyebrow">Formas de empezar</p>
          <h2>Clases con cuerpo, ritmo y personalidad.</h2>
        </div>
        <div className="nur-moment-grid">
          {studioMoments.map((moment) => (
            <article className="nur-moment" key={moment.title}>
              <span>{moment.kicker}</span>
              <h3>{moment.title}</h3>
              <p>{moment.text}</p>
              <ChevronRight aria-hidden="true" size={22} />
            </article>
          ))}
        </div>
      </section>

      <section className="nur-split">
        <div className="nur-split-copy">
          <Waves aria-hidden="true" size={30} />
          <h2>Para empezar no necesitás experiencia. Necesitás una primera clase clara.</h2>
        </div>
        <div className="nur-split-list">
          <p>Grupos cuidados</p>
          <p>Correcciones simples</p>
          <p>Trabajo postural</p>
          <p>Reserva por WhatsApp</p>
        </div>
      </section>

      <section className="nur-reserve" id="reservar">
        <div className="nur-reserve-card">
          <div>
            <p className="nur-eyebrow">Reserva directa</p>
            <h2>Consultá horarios y guardá tu lugar.</h2>
            <p>
              Escribí por WhatsApp para coordinar tu primera clase o preguntar por próximos encuentros de Pilates &
              Brunch.
            </p>
          </div>
          <div className="nur-contact-stack">
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" size={22} />
              <span>+54 9 11 7061-5700</span>
            </a>
            <a href="https://www.instagram.com/nurpilateslomas/" target="_blank" rel="noreferrer">
              <Instagram aria-hidden="true" size={22} />
              <span>@nurpilateslomas</span>
            </a>
            <p>
              <MapPin aria-hidden="true" size={22} />
              <span>Av. Hipólito Yrigoyen 9792, Lomas de Zamora</span>
            </p>
            <p>
              <Clock3 aria-hidden="true" size={22} />
              <span>Horarios disponibles por consulta</span>
            </p>
          </div>
          <a className="nur-reserve-button" href={whatsappUrl} target="_blank" rel="noreferrer">
            <CalendarCheck aria-hidden="true" size={21} />
            Reservar clase
          </a>
        </div>
      </section>

      <footer className="nur-footer">
        <NurLogo compact />
        <p>Demo creativa para NUR Pilates Lomas.</p>
      </footer>
    </main>
  );
}
