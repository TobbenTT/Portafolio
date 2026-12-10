import { Fragment } from "react";
import { certs, infra, manifesto, marquee, nav, projects, site, timeline, type Shot } from "@/lib/content";
import { MagLink } from "./MagLink";
import { TiltCard } from "./TiltCard";

// Secciones sin estado: se renderizan en el servidor y no envían JavaScript propio.

/** Telón de carga. Es CSS puro: sin animaciones (o con movimiento reducido) nunca se muestra. */
export function Preloader() {
  return (
    <div className="pre" aria-hidden="true">
      <span className="pre__top">David Cabezas · portafolio</span>
      <div className="pre__row">
        <span className="pre__n" />
        <span className="pre__msg">despertando agentes…</span>
      </div>
      <div className="pre__bar" />
    </div>
  );
}

export function Nav() {
  return (
    <nav className="nav" aria-label="Principal">
      <div className="nav__bar">
        <a href="#top" className="nav__brand">
          David Cabezas<span>.</span>
        </a>
        <div className="nav__links">
          {nav.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#contacto" className="nav__cta">
            Hablemos
          </a>
        </div>
      </div>
    </nav>
  );
}

export function Marquee() {
  // Cada fila lleva su lista repetida para que el bucle no tenga costura.
  const a = [...marquee.tech, ...marquee.tech];
  const b = [...marquee.disciplines, ...marquee.disciplines, ...marquee.disciplines, ...marquee.disciplines];
  return (
    <div className="mq" aria-hidden="true">
      <div className="mq__row mq__row--a">
        {a.map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>
      <div className="mq__row mq__row--b">
        {b.map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>
    </div>
  );
}

export function Manifesto() {
  return (
    <section className="sec sec--manifesto" aria-label="Cómo trabajo">
      <p className="fx-p">
        <span className="fx">{manifesto}</span>
      </p>
    </section>
  );
}

function Phone({ shot, back = false }: { shot: Shot; back?: boolean }) {
  return (
    <div className={back ? "phone phone--back" : "phone"} aria-hidden={back || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element -- capturas ya optimizadas a WebP en public/ */}
      <img src={shot.src} width={shot.w} height={shot.h} alt={shot.alt} loading="lazy" decoding="async" />
    </div>
  );
}

export function Projects() {
  return (
    <section id="propios" className="sec">
      <div className="sec__head rv">
        <h2 className="h2">Proyectos propios y de clientes</h2>
        <p className="sec__lead">
          Con TobbenCorp y por mi cuenta: tiendas, sitios y apps Android nativas, del diseño a la publicación.
        </p>
      </div>
      <div className="projs">
        {projects.map((p) => (
          <TiltCard key={p.title} className="proj rv">
            <div className={p.back ? "phones" : "phones phones--one"}>
              {p.back && <Phone shot={p.back} back />}
              <Phone shot={p.front} />
            </div>
            <div className="proj__txt">
              <span className={p.accent === "mint" ? "card__tag card__tag--mint" : "card__tag"}>{p.tag}</span>
              <h3 className="proj__t">{p.title}</h3>
              <p className="proj__d">{p.desc}</p>
              <span className="card__stack">{p.stack}</span>
              {p.link && (
                <a className="proj__link" href={p.link.href} rel="noopener">
                  {p.link.label} ↗
                </a>
              )}
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

export function Infra() {
  return (
    <section id="infra" className="sec">
      <div className="infra rv">
        <div className="sec__head">
          <h2 className="h2">Del commit a producción, en mi propia VPS</h2>
          <p className="sec__lead">
            Cada demo de TobbenCorp se publica sola en su subdominio. Este portafolio corre en la misma
            infraestructura.
          </p>
        </div>
        <ol className="pipeline" aria-label="Camino de un cambio hasta producción">
          {infra.pipeline.map((step) => (
            <Fragment key={step}>
              <li className="node">{step}</li>
              <li className="pipe" aria-hidden="true" />
            </Fragment>
          ))}
          <li className="node node--live">
            <span className="ping" aria-hidden="true" />
            {infra.target}
          </li>
        </ol>
        <div className="pillars">
          {infra.pillars.map((p) => (
            <div key={p.t} className="pillar">
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Career() {
  return (
    <section id="trayectoria" className="sec tray">
      <div className="tray__col rv">
        <h2 className="h2 h2--sm">Trayectoria</h2>
        <ol className="tl">
          <li className="tl__rail" aria-hidden="true">
            <i className="gr" />
          </li>
          {timeline.map((e) => (
            <li key={e.t} className="tl__item">
              <span className="tl__y">{e.y}</span>
              <h3 className="tl__t">{e.t}</h3>
              <p className="tl__d">{e.d}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="tray__col rv">
        <h2 className="h2 h2--sm">Certificaciones</h2>
        <ul className="certs">
          {certs.map((c) => (
            <li key={c.n} className="cert">
              {c.n}
              <span>{c.i}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <footer id="contacto" className="contact">
      <div className="orbits" aria-hidden="true">
        <div className="orb" />
        <div className="orb orb--2" />
      </div>
      <div className="contact__in rv">
        <span className="kicker">¿tienes un proceso que debería hacerse solo?</span>
        <h2 className="contact__h">Construyamos tu próximo agente.</h2>
        <div className="contact__cta">
          <MagLink href={`mailto:${site.email}`} className="btn btn--light btn--lg">
            Escríbeme
          </MagLink>
          <MagLink href={site.linkedin} className="btn btn--solid btn--lg" rel="noopener">
            LinkedIn
          </MagLink>
          <MagLink href={site.corp} className="btn btn--solid btn--lg" rel="noopener">
            TobbenCorp
          </MagLink>
        </div>
      </div>
      <div className="foot">
        <span>© 2026 David Cabezas · TobbenTT</span>
        <span>servido desde mi VPS</span>
      </div>
    </footer>
  );
}
