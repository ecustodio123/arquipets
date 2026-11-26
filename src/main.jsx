import { StrictMode, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  categories, EMAIL, INSTAGRAM_URL, products, projects, questions,
  STORE_URL, TIKTOK_URL, WHATSAPP_DISPLAY, whatsappUrl,
} from './catalog.js'
import './styles.css'

const navigation = [
  ['Inicio', 'inicio'], ['Nosotros', 'nosotros'], ['Productos', 'productos'],
  ['Diseños personalizados', 'disenos'], ['Proyectos', 'proyectos'], ['Contacto', 'contacto'],
]

const icons = {
  shop: <><path d="M4 8h16l1 13H3L4 8Z" /><path d="M8 9V6a4 4 0 0 1 8 0v3" /></>,
  layout: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 9v12m5-6h3" /></>,
  craft: <><path d="m3 17 13-13 4 4L7 21H3v-4Zm10-10 4 4M4 11l4-4m-3-3 4 4m4 10 3-3 4 4-3 3Z" /></>,
  leaf: <><path d="M4 14c0-6 6-9 15-9 0 9-3 15-9 15a6 6 0 0 1-6-6Z" /><path d="M3 21 14 10" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
}

function Icon({ name }) {
  if (name === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2a9.89 9.89 0 0 0-8.56 14.86L2 22l5.27-1.38A9.98 9.98 0 1 0 12.04 2Zm0 18.16a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.23 8.23 0 1 1 7 3.87Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.64.81-.78.98-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.67-1.24-1.49-1.38-1.74-.15-.25-.02-.38.1-.51.12-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.43.06-.66.3-.22.25-.86.85-.86 2.06 0 1.22.88 2.39 1 2.56.13.16 1.74 2.65 4.21 3.72.59.25 1.05.4 1.41.52.59.18 1.12.15 1.54.09.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28Z" />
      </svg>
    )
  }

  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}

function Photo({ image, alt, eager = false, ...props }) {
  return <img src={`/images/${image}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} {...props} />
}

function ExternalLink({ href, children, ...props }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

function StoreButton({ children, variant = 'primary' }) {
  return <ExternalLink className={`button button--${variant}`} href={STORE_URL}><Icon name="shop" />{children}</ExternalLink>
}

function WhatsAppButton({ children, context, variant = 'outline' }) {
  return <ExternalLink className={`button button--${variant}`} href={whatsappUrl(context)}><Icon name="whatsapp" />{children}</ExternalLink>
}

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Arquipets, inicio">
      <Photo image="logo" alt="" eager width="44" height="44" />
      <span>ARQUIPETS</span>
    </a>
  )
}

function Header() {
  const [expanded, setExpanded] = useState(false)
  const menuButton = useRef(null)

  function handleKeyDown(event) {
    if (event.key === 'Escape' && expanded) {
      setExpanded(false)
      menuButton.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <div className="shell header-inner">
        <Brand />
        <button className="menu-toggle" ref={menuButton} type="button" aria-label={expanded ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={expanded} aria-controls="main-navigation" onClick={() => setExpanded(!expanded)}>
          <Icon name={expanded ? 'close' : 'menu'} />
        </button>
        <nav id="main-navigation" className={expanded ? 'navigation is-open' : 'navigation'} aria-label="Navegación principal">
          {navigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setExpanded(false)}>{label}</a>)}
          <div className="mobile-store" onClick={() => setExpanded(false)}><StoreButton>Tienda virtual</StoreButton></div>
        </nav>
        <div className="desktop-store"><StoreButton>Tienda virtual</StoreButton></div>
      </div>
    </header>
  )
}

function SectionTitle({ label, children, id }) {
  return <><p className="eyebrow">{label}</p><h2 id={id}>{children}</h2></>
}

function Hero() {
  return (
    <section className="hero shell" id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Gatificación y diseño 3D a medida</p>
        <h1 id="hero-title">Transformamos tu hogar en el mundo <em>favorito de tu gato.</em></h1>
        <p>Diseñamos espacios para que tu gato pueda explorar, jugar y descansar en un hogar que conserve tu estilo.</p>
        <div className="button-group">
          <StoreButton>Explorar tienda virtual</StoreButton>
          <WhatsAppButton>Cotizar por WhatsApp</WhatsAppButton>
        </div>
      </div>
      <figure className="hero-visual">
        <Photo
          image="portada"
          alt="Dos gatos en un circuito de pino con hamaca, repisas y rascador"
          eager
          fetchPriority="high"
          srcSet="/images/portada-640.webp 640w, /images/portada.webp 1280w"
          sizes="(max-width: 750px) 90vw, (max-width: 1450px) 44vw, 650px"
          width="1280"
          height="960"
        />
        <figcaption>Ambientación ilustrativa</figcaption>
      </figure>
    </section>
  )
}

function Highlights() {
  return (
    <div className="highlights">
      <ul className="shell">
        <li><span className="highlight-icon"><Icon name="layout" /></span><div><strong>Diseño personalizado</strong><span>Propuestas en 3D para tu espacio</span></div></li>
        <li><span className="highlight-icon"><Icon name="craft" /></span><div><strong>Fabricación artesanal</strong><span>Mobiliario hecho en Perú</span></div></li>
        <li><span className="highlight-icon"><Icon name="leaf" /></span><div><strong>Bienestar felino</strong><span>Espacios para explorar y descansar</span></div></li>
      </ul>
    </div>
  )
}

function About() {
  return (
    <section className="section shell two-columns about" id="nosotros" aria-labelledby="about-title">
      <Photo
        image="nosotros"
        alt="Imagen ilustrativa de un gato atigrado descansando en un refugio de pino montado en la pared"
        srcSet="/images/nosotros-640.webp 640w, /images/nosotros.webp 1280w"
        sizes="(max-width: 750px) 90vw, (max-width: 1450px) 42vw, 600px"
        width="1280"
        height="853"
      />
      <div>
        <SectionTitle label="Sobre nosotros" id="about-title">Diseñamos espacios <em>pensando en ellos.</em></SectionTitle>
        <p className="intro">En Arquipets reunimos arquitectura, diseño y trabajo artesanal para que los gatos tengan más lugares donde sentirse en casa.</p>
        <p>Creamos torres, circuitos y piezas de madera que se integran a tu decoración. Adaptamos las alturas, recorridos y refugios a los hábitos de tus gatos y a la distribución de tu hogar.</p>
      </div>
    </section>
  )
}

function ProductSections() {
  return (
    <div className="collections" id="productos">
      <section className="section shell" aria-labelledby="categories-title">
        <div className="section-heading">
          <div><SectionTitle label="Colecciones" id="categories-title">Encuentra su <em>próximo rincón.</em></SectionTitle></div>
          <p>Desde una hamaca junto a la ventana hasta un circuito que recorre toda la pared.</p>
        </div>
        <div className="category-grid">
          {categories.map(({ name, image, description }) => (
            <ExternalLink key={name} href={STORE_URL} className={`category-card category-card--${image}`} aria-label={`${name}, visitar tienda virtual`}>
              <Photo image={image} alt="" />
              <div><h3>{name}</h3><p>{description}</p><span className="card-link">Ver en tienda</span></div>
            </ExternalLink>
          ))}
        </div>
      </section>
      <section className="section shell featured" aria-labelledby="featured-title">
        <div className="section-heading">
          <div><SectionTitle label="Productos destacados" id="featured-title">Torres y circuitos <em>Arquipets.</em></SectionTitle></div>
          <StoreButton variant="outline">Ver catálogo completo</StoreButton>
        </div>
        <div className="product-grid">
          {products.map(({ name, image, type, description }) => (
            <ExternalLink key={name} href={STORE_URL} className="product-card" aria-label={`${name}, visitar tienda virtual`}>
              <Photo image={image} alt={name} />
              <div><p className="product-type">{type}</p><h3>{name}</h3><p>{description}</p></div>
            </ExternalLink>
          ))}
        </div>
      </section>
    </div>
  )
}

const steps = [
  ['Comparte tu espacio', 'Envíanos fotos y medidas de las paredes que quieres adaptar.'],
  ['Recibe tu propuesta en 3D', 'Trazamos el recorrido y elegimos las piezas para tus gatos.'],
  ['Revisa y aprueba el diseño', 'Ajustamos la propuesta contigo antes de fabricar.'],
  ['Fabricamos y coordinamos', 'Acordamos la entrega o instalación de tu circuito.'],
]

function CustomDesign() {
  return (
    <section className="custom section" id="disenos" aria-labelledby="custom-title">
      <div className="shell two-columns">
        <div>
          <SectionTitle label="Diseños personalizados en 3D" id="custom-title">Tu espacio, <em>sus aventuras.</em></SectionTitle>
          <p>Diseñamos el circuito a partir de las dimensiones de tu hogar, la cantidad de gatos, sus necesidades y tu presupuesto.</p>
          <ol className="steps">
            {steps.map(([title, detail], index) => <li key={title}><span aria-hidden="true">{index + 1}</span><div><h3>{title}</h3><p>{detail}</p></div></li>)}
          </ol>
          <WhatsAppButton context="custom" variant="primary">Cotizar mi diseño personalizado</WhatsAppButton>
        </div>
        <figure className="render">
          <Photo image="propuesta-3d" alt="Vista 3D de un circuito con refugios, hamaca, puente, repisas y rascadores" />
          <figcaption>Propuesta 3D de un circuito de pared</figcaption>
        </figure>
      </div>
    </section>
  )
}

function ArtisticLine() {
  return (
    <section className="section shell two-columns artistic" aria-labelledby="artistic-title">
      <div className="tree-photos">
        <Photo image="linea-artistica" alt="Árbol artístico de ramas naturales con plataformas a distintas alturas" />
        <Photo image="arbol-detalle" alt="Pieza artesanal de ramas de guayabo con base circular de madera" />
      </div>
      <div>
        <SectionTitle label="Línea artística" id="artistic-title">Naturaleza convertida <em>en arte felino.</em></SectionTitle>
        <p className="intro">Cada árbol es una pieza única, hecha a mano con ramas naturales.</p>
        <p>La forma de la madera guía el diseño. Trabajamos con guayabo, eucalipto y pino según la pieza, y adaptamos las plataformas al espacio y a los hábitos de tu gato.</p>
        <WhatsAppButton context="artistic">Consultar por árboles artísticos</WhatsAppButton>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section className="gallery section" id="proyectos" aria-labelledby="projects-title">
      <div className="shell">
        <div className="section-heading">
          <div><SectionTitle label="Proyectos" id="projects-title">Hogares que también <em>pertenecen a ellos.</em></SectionTitle></div>
          <ExternalLink className="button button--outline" href={INSTAGRAM_URL}><Icon name="instagram" />Visitar Instagram</ExternalLink>
        </div>
        <div className="gallery-grid">
          {projects.map(({ image, caption, alt }) => <figure key={image}><Photo image={image} alt={alt} /><figcaption>{caption}</figcaption></figure>)}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="section shell faq" aria-labelledby="faq-title">
      <div><h2 id="faq-title">Preguntas <em>frecuentes.</em></h2></div>
      <div className="faq-list">
        {questions.map(({ question, answer }) => <details key={question}><summary>{question}<span aria-hidden="true" /></summary><p>{answer}</p></details>)}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer id="contacto">
      <div className="contact">
        <div className="shell">
          <SectionTitle label="Contacto" id="contact-title">¿Listo para transformar <em>el espacio de tu gato?</em></SectionTitle>
          <div className="button-group">
            <WhatsAppButton variant="dark">Escribir por WhatsApp</WhatsAppButton>
            <StoreButton variant="outline">Tienda virtual</StoreButton>
          </div>
        </div>
      </div>
      <div className="footer">
        <div className="shell">
          <div className="footer-main">
            <div><Brand /><p>ARQUIPETS S.A.C.</p></div>
            <div className="footer-links">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <ExternalLink href={whatsappUrl()}>{WHATSAPP_DISPLAY}</ExternalLink>
            </div>
            <div className="footer-social">
              <ExternalLink href={INSTAGRAM_URL}>Instagram</ExternalLink>
              <ExternalLink href={TIKTOK_URL}>TikTok</ExternalLink>
            </div>
          </div>
          <p className="credit">Propuesta web desarrollada por Kafka Tech.</p>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
        <Highlights />
        <About />
        <ProductSections />
        <CustomDesign />
        <ArtisticLine />
        <Gallery />
        <Faq />
      </main>
      <Contact />
      <ExternalLink className="floating-whatsapp" href={whatsappUrl()} aria-label="Consultar por WhatsApp"><Icon name="whatsapp" /></ExternalLink>
    </>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
