import Image from "next/image";

const phoneNumber = "992 704 054";
const imageSrc = (src: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;

const services = [
  {
    number: "01",
    title: "Remodelación de cocinas",
    description:
      "Renovamos tu cocina para que se vea mejor y funcione como necesitas.",
    icon: "kitchen",
  },
  {
    number: "02",
    title: "Remodelación de baños",
    description:
      "Mejoramos cada detalle con acabados cuidados y soluciones prácticas.",
    icon: "bath",
  },
  {
    number: "03",
    title: "Remodelación de interiores",
    description:
      "Transformamos tus ambientes con diseño, criterio y atención al detalle.",
    icon: "interior",
  },
  {
    number: "04",
    title: "Remodelación de fachadas",
    description:
      "Renovamos la imagen de tu inmueble con propuestas a la medida.",
    icon: "facade",
  },
  {
    number: "05",
    title: "Mantenimiento y reparaciones",
    description:
      "Mantenimiento preventivo y correctivo, instalaciones y reparaciones.",
    icon: "maintenance",
  },
  {
    number: "06",
    title: "Proyectos integrales",
    description:
      "Fabricación de mobiliarios a medida y soluciones para cada etapa de tu proyecto.",
    icon: "projects",
  },
];

const inspirations = [
  {
    title: "Cocinas",
    category: "Remodelación",
    src: imageSrc("/images/cocina-referencia.jpg"),
    alt: "Cocina moderna en tonos neutros con muebles oscuros y encimeras claras",
    className: "inspiration-wide",
  },
  {
    title: "Baños",
    category: "Remodelación",
    src: imageSrc("/images/bano-referencia.jpg"),
    alt: "Baño contemporáneo con bañera, lavamanos y acabados claros",
    className: "",
  },
  {
    title: "Interiores",
    category: "Diseño de ambientes",
    src: imageSrc("/images/interiores-referencia.jpg"),
    alt: "Sala luminosa con muebles contemporáneos, plantas y ventanales",
    className: "",
  },
  {
    title: "Fachadas",
    category: "Mejoramiento exterior",
    src: imageSrc("/images/fachada-referencia.jpg"),
    alt: "Fachada contemporánea con revestimiento de madera y grandes ventanales",
    className: "inspiration-wide",
  },
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      className={`brand${footer ? " brand-footer" : ""}`}
      href="#inicio"
      aria-label="SOMAL E.I.R.L., inicio"
    >
      <svg
        className="brand-roof"
        viewBox="0 0 62 37"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 28 30 6l27 17"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M4 28h12m14-12 9 7h15"
          stroke="var(--brand-gold)"
          strokeWidth="5"
          strokeLinecap="square"
        />
        <path d="M27 8v9" stroke="var(--brand-gold)" strokeWidth="4" />
      </svg>
      <span className="brand-word">SOMAL</span>
      <span className="brand-legal">E.I.R.L.</span>
    </a>
  );
}

function ServiceIcon({ name }: { name: string }) {
  const sharedProps = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
  };

  if (name === "kitchen") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...sharedProps}>
        <path d="M8 40V10h32v30M8 19h32M8 29h32M19 19v21m10-21v21" />
        <path d="M13 14h2m17 0h2m-21 10h2m17 0h2" />
        <path d="M5 40h38" />
      </svg>
    );
  }

  if (name === "bath") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...sharedProps}>
        <path d="M9 25h30l-2 10H11L9 25Zm4 10-2 5m24-5 2 5M8 25V14a5 5 0 0 1 10 0v2" />
        <path d="M18 16h10a4 4 0 0 1 4 4v5M7 21h2m30 0h2" />
      </svg>
    );
  }

  if (name === "interior") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...sharedProps}>
        <path d="M7 39V13l17-7 17 7v26M7 17h34M12 39V23h14v16m5-16h6v8h-6z" />
        <path d="M17 28h4m-4 5h4M5 39h38" />
      </svg>
    );
  }

  if (name === "facade") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...sharedProps}>
        <path d="M7 40V15L24 6l17 9v25M7 18h34M13 23h7v7h-7zm15 0h7v7h-7zM20 40V30h8v10" />
        <path d="M5 40h38m-19-34v12" />
      </svg>
    );
  }

  if (name === "maintenance") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...sharedProps}>
        <path d="M29 9a11 11 0 0 0-13 14L7 32a5 5 0 0 0 7 7l9-9a11 11 0 0 0 14-13l-7 7-7-2-2-7 8-6Z" />
        <circle cx="12" cy="34" r="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...sharedProps}>
      <path d="M8 40V12h32v28M8 19h32M15 19v21m18-21v21M5 40h38" />
      <path d="m18 9 6-5 6 5m-6-5v10" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <div className="topline">
        <div className="topline-inner">
          <span>Remodelación · Mantenimiento · Proyectos integrales</span>
          <span>Atención personalizada · Calidad · Cumplimiento</span>
        </div>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className="main-nav" aria-label="Navegación principal">
            <a href="#servicios">Servicios</a>
            <a href="#accesibilidad">Accesibilidad</a>
            <a href="#inspiracion">Inspiración</a>
            <a href="#somal">Nosotros</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <a className="header-cta" href="#contacto">
            Ver contacto <span aria-hidden="true">↘</span>
          </a>
        </div>
      </header>

      <main id="inicio">
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              Soluciones para tus espacios
            </p>
            <h1>
              Renueva, mejora
              <br />y <span>transforma</span>
              <br />
              tus espacios.
            </h1>
            <p className="hero-script">Con la experiencia y compromiso de SOMAL</p>
            <p className="hero-description">
              Remodelación, mejoramiento y mantenimiento para hogares, oficinas
              y espacios empresariales. Calidad, diseño y soluciones hechas a
              tu medida.
            </p>
            <div className="hero-actions">
              <button
                className="button button-primary"
                type="button"
              >
                <span className="whatsapp-icon" aria-hidden="true">
                  W
                </span>
                Cotiza por WhatsApp
              </button>
              <a className="text-link" href="#servicios">
                Explora nuestros servicios <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-contact">
              <span className="contact-rule" aria-hidden="true" />
              <span>Hablemos de tu próximo proyecto</span>
            </div>
          </div>

          <div className="hero-scene">
            <Image
              className="hero-photo"
              src={imageSrc("/images/interiores-referencia.jpg")}
              alt="Sala contemporánea con muebles y luz natural"
              fill
              priority
              sizes="(max-width: 700px) 100vw, 52vw"
            />
            <div className="hero-photo-shade" aria-hidden="true" />
            <div className="scene-topline">
              <span>Ideas para renovar</span>
              <span className="scene-spark" aria-hidden="true">
                ✳
              </span>
            </div>
            <div className="scene-badge">
              <span className="badge-stars" aria-hidden="true">
                ✦ ✦ ✦
              </span>
              <span>Calidad, diseño</span>
              <strong>y soluciones a tu medida</strong>
            </div>
            <div className="scene-number">FOTOGRAFÍA DE REFERENCIA</div>
          </div>
        </section>

        <section className="benefits-band" aria-label="Nuestro compromiso">
          <div className="benefits-inner">
            <p>Calidad, diseño y soluciones a tu medida</p>
            <span className="benefit-divider" aria-hidden="true" />
            <ul>
              <li>
                <span aria-hidden="true">✦</span> Atención personalizada
              </li>
              <li>
                <span aria-hidden="true">✦</span> Trabajo de calidad
              </li>
              <li>
                <span aria-hidden="true">✦</span> Cumplimiento en los plazos
              </li>
            </ul>
          </div>
        </section>

        <section
          className="services-section section-shell"
          id="servicios"
          aria-labelledby="services-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" aria-hidden="true" />
                Nuestros servicios
              </p>
              <h2 id="services-title">
                Cada espacio tiene
                <br />
                <span>su propia historia.</span>
              </h2>
            </div>
            <p className="section-intro">
              Te acompañamos desde una mejora puntual hasta un proyecto
              integral, con soluciones para espacios residenciales y
              empresariales.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-topline">
                  <span className="service-icon">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="service-number">{service.number}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a
                  className="service-link"
                  href="#contacto"
                  aria-label={`Consultar por ${service.title}`}
                >
                  Consultar servicio <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          className="accessibility-section"
          id="accesibilidad"
          aria-labelledby="accessibility-title"
        >
          <div className="accessibility-inner section-shell">
            <div className="accessibility-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-rule" aria-hidden="true" />
                  Viviendas, talleres y espacios privados
                </p>
                <h2 id="accessibility-title">
                  Adaptaciones pensadas para
                  <br />
                  <span>la vida diaria.</span>
                </h2>
              </div>
              <p>
                En casas, talleres y otros inmuebles podemos evaluar cambios
                para facilitar la entrada, el uso de los ambientes y la
                orientación de personas con distintas necesidades de movilidad
                o visión.
              </p>
            </div>

            <div className="accessibility-grid">
              <article className="accessibility-feature">
                <figure className="accessibility-photo">
                  <Image
                    src={imageSrc("/images/fachada-referencia.jpg")}
                    alt="Vivienda contemporánea con fachada de madera y grandes ventanales"
                    fill
                    sizes="(max-width: 700px) 100vw, 50vw"
                  />
                  <figcaption className="photo-credit">
                    Foto referencial de vivienda
                  </figcaption>
                </figure>
                <div className="accessibility-feature-copy">
                  <span className="accessibility-category">
                    Entrada y circulación
                  </span>
                  <h3>Accesos en casa o taller</h3>
                  <p>
                    Según el inmueble, se pueden evaluar rampas en desniveles,
                    pasamanos, puertas más despejadas y rutas interiores sin
                    obstáculos.
                  </p>
                </div>
              </article>

              <article className="accessibility-feature">
                <figure className="accessibility-photo">
                  <Image
                    src={imageSrc("/images/bano-referencia.jpg")}
                    alt="Baño residencial con bañera y lavamanos"
                    fill
                    sizes="(max-width: 700px) 100vw, 50vw"
                  />
                  <figcaption className="photo-credit">
                    Foto referencial de interior
                  </figcaption>
                </figure>
                <div className="accessibility-feature-copy">
                  <span className="accessibility-category">
                    Baños y ambientes interiores
                  </span>
                  <h3>Ambientes más fáciles de usar</h3>
                  <p>
                    La distribución, las barras de apoyo, los puntos de
                    referencia táctiles, el contraste en puertas y una buena
                    iluminación pueden facilitar las tareas cotidianas.
                  </p>
                </div>
              </article>
            </div>

            <div className="accessibility-supports">
              <h3>Mejoras que podemos evaluar</h3>
              <ul>
                <li>
                  <span aria-hidden="true">01</span>
                  <div>
                    <strong>Entrada y circulación</strong>
                    <p>Rampas interiores o de ingreso, pasamanos y rutas despejadas.</p>
                  </div>
                </li>
                <li>
                  <span aria-hidden="true">02</span>
                  <div>
                    <strong>Baños y espacios de uso diario</strong>
                    <p>Barras de apoyo y distribución según cada necesidad.</p>
                  </div>
                </li>
                <li>
                  <span aria-hidden="true">03</span>
                  <div>
                    <strong>Orientación en interiores</strong>
                    <p>Referencias táctiles, contraste y orden de mobiliario.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="accessibility-note">
              <span className="accessibility-note-mark" aria-hidden="true">
                +
              </span>
              <p>
                Cada espacio requiere una evaluación propia. Definimos las
                mejoras según el inmueble, las necesidades de quienes lo usan y
                la normativa aplicable. Las fotos son referenciales, no obras
                realizadas por SOMAL. La accesibilidad física del inmueble es
                distinta de la accesibilidad de una plataforma digital.
              </p>
            </div>
          </div>
        </section>

        <section
          className="inspiration-section section-shell"
          id="inspiracion"
          aria-labelledby="inspiration-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-rule" aria-hidden="true" />
                Ideas para tus espacios
              </p>
              <h2 id="inspiration-title">
                Imagina lo que
                <br />
                <span>podemos renovar.</span>
              </h2>
            </div>
            <p className="section-intro">
              Explora referencias para encontrar el estilo que mejor se adapta
              a tu hogar o negocio.
            </p>
          </div>
          <div className="inspiration-grid">
            {inspirations.map((item) => (
              <article
                className={`inspiration-card ${item.className}`}
                key={item.title}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={
                    item.className
                      ? "(max-width: 700px) 100vw, (max-width: 940px) 100vw, 55vw"
                      : "(max-width: 700px) 100vw, (max-width: 940px) 50vw, 28vw"
                  }
                />
                <div className="inspiration-overlay">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                  <a
                    href="#contacto"
                    aria-label={`Conversemos sobre ${item.title.toLowerCase()}`}
                  >
                    Conversemos <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="photo-disclaimer">
            Fotografías referenciales de Unsplash; no representan proyectos
            ejecutados por SOMAL.
          </p>
        </section>

        <section className="about-section" id="somal">
          <div className="about-inner section-shell">
            <div className="about-image">
              <div className="about-image-frame">
                <Image
                  className="about-photo"
                  src={imageSrc("/images/fachada-referencia.jpg")}
                  alt="Casa contemporánea con fachada de madera y ventanales amplios"
                  fill
                  sizes="(max-width: 700px) 100vw, 46vw"
                />
                <div className="image-note">
                  <span>Espacios con</span>
                  <strong>nuevas posibilidades.</strong>
                </div>
              </div>
              <span className="about-image-caption">
                Fotografía referencial de Unsplash.
              </span>
            </div>

            <div className="about-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" aria-hidden="true" />
                SOMAL E.I.R.L.
              </p>
              <h2>
                Tu proyecto
                <br />
                comienza con <span>una buena idea.</span>
              </h2>
              <p>
                Somos una empresa dedicada a la remodelación, el mejoramiento y
                el mantenimiento de espacios residenciales, oficinas y ambientes
                empresariales. Nos comprometemos con cada proyecto, cuidando el
                diseño, la calidad del trabajo y los detalles.
              </p>
              <p>
                Escuchamos lo que necesitas y te acompañamos para convertirlo en
                una solución concreta, funcional y a tu medida.
              </p>
              <a
                className="button button-outline"
                href="#contacto"
              >
                Conoce cómo contactarnos <span aria-hidden="true">↘</span>
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="contact-inner section-shell">
            <div>
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-rule" aria-hidden="true" />
                Hagámoslo realidad
              </p>
              <h2>
                Tu proyecto
                <br />
                <span>comienza aquí.</span>
              </h2>
              <p className="contact-description">
                Llámanos y conversemos sobre lo que quieres renovar, mejorar o
                construir.
              </p>
            </div>
            <div className="contact-card">
              <span className="contact-card-label">Llámanos</span>
              <a className="contact-number">
                {phoneNumber}
              </a>
              <button
                className="button button-gold"
                type="button"
              >
                Llámanos para conversar
              </button>
              <span className="contact-card-note">
                SOMAL E.I.R.L. · Tu proyecto comienza aquí
              </span>
            </div>
            <span className="contact-watermark" aria-hidden="true">
              S
            </span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Brand footer />
        <p>Remodelación, mantenimiento y proyectos integrales.</p>
        <a className="footer-top" href="#inicio">
          Volver arriba <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}
