import { Link } from "react-router";
import { ArrowDown, ArrowUpRight, Check, Code2, Gamepad2, Mail, Phone } from "lucide-react";
import { projects, stackGroups } from "../data/content";

const whatsapp = (message: string) => `https://wa.me/593978702302?text=${encodeURIComponent(message)}`;

const expertise = [
  { title: "Sistemas para operar mejor", text: "Paneles administrativos, roles, permisos y reportes que organizan el trabajo diario de un negocio.", tag: "Aplicaciones web" },
  { title: "Servicios que conectan", text: "APIs, autenticación e integraciones para conectar sistemas y automatizar procesos.", tag: "Backend e integraciones" },
  { title: "Interfaces fáciles de usar", text: "Interfaces adaptables y componentes reutilizables para experiencias claras en cada dispositivo.", tag: "Frontend" }
];

export function ContactLinks() {
  return <div className="contact-links">
    <a className="button primary" href={whatsapp("Hola Pedro, quiero una cotización para la web de mi negocio.")} target="_blank" rel="noopener noreferrer"><Phone size={18} /> Cotizar por WhatsApp <ArrowUpRight size={17} /></a><a className="text-link" href="mailto:pedro_clemente48@hotmail.com"><Mail size={18} /> Escribir un correo</a>
    <a className="contact-detail" href="mailto:pedro_clemente48@hotmail.com">pedro_clemente48@hotmail.com</a>
    <a className="contact-detail" href="tel:0978702302"><Phone size={16} /> 0978702302</a>
  </div>;
}

export function ProfessionalPortfolio() {
  return <>
    <main id="portfolio-content">
      <section id="intro" className="hero page-width" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Disponible para proyectos y colaboraciones</p>
          <h1 id="hero-title">Ideas claras.<br />Software que <em>resuelve.</em></h1>
          <p className="hero-description">Soy <strong>Pedro Clemente</strong>, desarrollador full stack. Creo sistemas web y automatizaciones para simplificar la operación de negocios.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explorar mi trabajo <ArrowDown size={17} /></a><a className="button secondary" href="#contact">Hablemos <ArrowUpRight size={17} /></a></div>
          <div className="hero-notes"><span><Check size={15} /> Desarrollo de principio a fin</span><span><Check size={15} /> Más de 7 años de experiencia</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-topline"><span>TECNOLOGYART / ESTUDIO DIGITAL</span><span>01</span></div>
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-monogram">pc<span>.</span></div>
          <span className="art-label label-front">&lt;frontend /&gt;</span><span className="art-label label-back">&#123; backend &#125;</span>
          <div className="art-bottomline"><span>INGENIERÍA + CREATIVIDAD</span><Code2 size={24} /></div>
        </div>
      </section>

      <div className="specialties"><div className="page-width"><span>TU NEGOCIO EN INTERNET</span><strong>Landing pages</strong><span className="specialty-dot">✦</span><strong>Web empresarial</strong><span className="specialty-dot">✦</span><strong>Tiendas online</strong></div></div>


      <section id="projects" className="content-section page-width" aria-labelledby="projects-title">
        <SectionHeading number="02" eyebrow="Trabajo & soluciones" title="Del problema al producto." id="projects-title" />
        <p className="section-lead">Tres conceptos que ilustran las soluciones en las que me enfoco. Sus casos de estudio y demostraciones están en preparación.</p>
        <div className="work-grid">{projects.map((project, index) => <article className="work-card" key={project.name}>
          <div className={`project-preview preview-${index}`} aria-hidden="true">
            <div className="preview-window"><div className="window-bar"><i /><i /><i /><span>{project.type}</span></div><div className="preview-layout"><div className="preview-sidebar"><b /><b /><b /><b /></div><div className="preview-main"><div className="preview-heading" /><div className="preview-metrics"><i /><i /><i /></div><div className="preview-chart">{[38, 65, 48, 82, 62, 96, 76].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div><div className="preview-rows"><i /><i /></div></div></div></div>
            <span className="preview-caption">Ilustración del concepto</span>
          </div>
          <div className="work-copy"><div className="work-meta"><span>{project.type}</span><span>0{index + 1}</span></div><h3>{project.name}</h3><p>{project.text}</p><details><summary>Ver enfoque</summary><p>{project.approach}</p></details></div>
        </article>)}</div>
      </section>

      <section id="experience" className="experience-section"><div className="page-width content-section">
        <SectionHeading number="03" eyebrow="Experiencia" title="Construir. Conectar. Mejorar." id="experience-title" />
        <div className="experience-layout"><div className="experience-intro"><span className="years">7<span>+</span></span><h3>Años construyendo software de negocio.</h3><p>Desde entender los requerimientos hasta desarrollar, desplegar y mantener una solución. Mi enfoque combina lógica de negocio, interfaces y datos.</p><a className="text-link" href="#contact">Conversemos sobre tu proyecto <ArrowUpRight size={17} /></a></div><div className="expertise-list">{expertise.map((item, index) => <article key={item.title}><span className="expertise-number">0{index + 1}</span><div><span className="eyebrow">{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></div>
      </div></section>

      <section id="stack" className="content-section page-width" aria-labelledby="stack-title">
        <SectionHeading number="04" eyebrow="Herramientas" title="Una visión full stack." id="stack-title" />
        <p className="section-lead">Frontend, backend e infraestructura para trabajar en cada capa del producto.</p>
        <div className="technology-grid">{stackGroups.map((group, index) => <article key={index}><span className="tech-number">/ 0{index + 1}</span><h3>{["Frontend", "Backend", "Datos & despliegue"][index]}</h3><div className="technology-tags">{group.map((tech) => <span key={tech}>{tech}</span>)}</div></article>)}</div>
      </section>

      <section id="vision" className="page-width exploration"><div><p className="eyebrow">El lado creativo · TecnologyArt</p><h2>También puedes explorar mi mundo.</h2><p>Una experiencia interactiva con un avatar y portales para recorrer el portafolio a tu ritmo.</p></div><Link className="button secondary" to="/portafolio/explorar"><Gamepad2 size={20} /> Entrar al mundo 3D <ArrowUpRight size={18} /></Link></section>

      <section id="contact" className="content-section page-width contact-section" aria-labelledby="contact-title"><div><p className="eyebrow">05 / Contacto</p><h2 id="contact-title">Tu próxima idea,<br /><em>hagámosla realidad.</em></h2><p>Cuéntame qué necesitas resolver, en qué etapa estás y cuándo te gustaría comenzar.</p></div><ContactLinks /></section>
    </main>
    <footer className="site-footer page-width"><span>© {new Date().getFullYear()} Pedro Clemente · TecnologyArt</span><a href="#intro">Volver al inicio ↑</a></footer>
  </>;
}

function SectionHeading({ number, eyebrow, title, id }: { number: string; eyebrow: string; title: string; id: string }) {
  return <div className="section-heading"><p className="eyebrow">{number} / {eyebrow}</p><h2 id={id}>{title}</h2></div>;
}
