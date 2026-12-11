import { Component, lazy, Suspense, useEffect, type ReactNode } from "react";
import { Link, Route, Routes, useLocation } from "react-router";
import { motion } from "framer-motion";
import { BriefcaseBusiness, Code2, Cpu, Eye, Gamepad2, Mail, Rocket, Volume2, VolumeX } from "lucide-react";
import { ProfessionalPortfolio, ContactLinks } from "./components/ProfessionalPortfolio";
const GameWorld = lazy(() => import("./components/GameWorld").then((module) => ({ default: module.GameWorld })));
import { projects, stackGroups } from "./data/content";
import { sectionLabels, useExperience, type SectionId } from "./store/experience";
import { playDigitalSound } from "./utils/digitalAudio";
// importar mi pagina web empresarial
import { PaginaWebEmpresarial } from "./components/PaginaWebEmpresarial/PaginaWebEmpresarial"; 

const sections: SectionId[] = ["intro", "projects", "stack", "experience", "vision", "contact"];

export function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = pathname.startsWith("/portafolio/explorar")
      ? "Explorar en 3D | Pedro Clemente"
      : pathname === "/" ? "TecnologyArt" : "Pedro Clemente | Desarrollador Full Stack";
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) { robots = document.createElement("meta"); robots.name = "robots"; document.head.appendChild(robots); }
    robots.content = pathname.startsWith("/portafolio") ? "noindex, nofollow" : "index, follow";
    const frame = requestAnimationFrame(() => {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView();
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return <Routes>
    <Route path="/" element={<PaginaWebEmpresarial />} />
    <Route path="/portafolio" element={<PortfolioLayout quickMode />} />
    <Route path="/portafolio/explorar" element={<PortfolioLayout quickMode={false} />} />
    <Route path="*" element={<main className="page-width content-section"><p className="eyebrow">404 / Página no encontrada</p><h1>Esta ruta no existe.</h1><p>Visita la página de TecnologyArt para conocer nuestros servicios.</p><Link className="button primary" to="/">Volver al inicio</Link></main>} />
  </Routes>;
}

function PortfolioLayout({ quickMode }: { quickMode: boolean }) {
  const { activeSection, soundEnabled, setActiveSection, toggleSound } = useExperience();
  const selectSection = (section: SectionId) => {
    setActiveSection(section);
    playDigitalSound(soundEnabled);
  };

  return (
    <div className={quickMode ? "portfolio" : "shell immersive"}>
      <a className="skip-link" href={quickMode ? "#intro" : "#scene-content"}>Saltar al contenido</a>
      <header className="site-header">
        <Link className="identity" to="/portafolio#intro">
          <span className="identity-mark">PC<span>.</span></span>
          <span>Pedro Clemente<small>FULL STACK DEVELOPER</small></span>
        </Link>
        <nav aria-label="Navegación principal">
          {(quickMode ? sections.filter((section) => section !== "vision") : sections).map((section) =>
            quickMode ? <a key={section} href={`#${section}`}>{sectionLabels[section]}</a> :
            <button className={activeSection === section ? "nav-item active" : "nav-item"} key={section} onClick={() => selectSection(section)} aria-current={activeSection === section ? "true" : undefined}>{sectionLabels[section]}</button>
          )}
        </nav>
        <div className="top-actions">
          <Link className="mode-button" to={quickMode ? "/portafolio/explorar" : "/portafolio"}>
            {quickMode ? <Gamepad2 size={17} /> : <Eye size={17} />}
            {quickMode ? "Explorar en 3D" : "Vista profesional"}
          </Link>
          {!quickMode && <button className="icon-button" aria-label={soundEnabled ? "Silenciar sonido" : "Activar sonido"} aria-pressed={soundEnabled} onClick={toggleSound}>{soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>}
        </div>
      </header>
      {quickMode ? <ProfessionalPortfolio /> : <>
        <div className="game-frame">
          <SceneBoundary>
            <Suspense fallback={<div className="scene-loading" role="status">Preparando el mundo 3D…</div>}><GameWorld /></Suspense>
          </SceneBoundary>
        </div>
        <motion.aside id="scene-content" className="hud-panel" key={activeSection} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
          <Panel section={activeSection} />
        </motion.aside>
      </>}
    </div>
  );
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return <div className="scene-loading" role="alert"><p>No se pudo abrir la experiencia 3D en este dispositivo.</p><Link className="button primary" to="/portafolio">Ver portafolio</Link></div>;
    return this.props.children;
  }
}

function Panel({ section }: { section: SectionId }) {
  if (section === "projects") {
    return (
      <>
        <PanelTitle icon={<BriefcaseBusiness />} label="Misiones destacadas" />
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <span>{project.type}</span>
              <h3>{project.name}</h3>
              <p>{project.text}</p>
            </article>
          ))}
        </div>
      </>
    );
  }

  if (section === "stack") {
    return (
      <>
        <PanelTitle icon={<Code2 />} label="Centro de control" />
        <p>Mapa tecnológico para construir productos completos, mantenibles y listos para crecer.</p>
        <div className="stack-map">
          <div className="stack-core">
            <Code2 size={20} />
            <span>Full Stack</span>
          </div>
          {stackGroups.map((group, groupIndex) => (
            <div className={`stack-branch branch-${groupIndex + 1}`} key={group.join("-")}>
              <strong>{["Frontend", "Backend", "Data & DevOps"][groupIndex]}</strong>
              <div className="stack-nodes">
                {group.map((item) => (
                  <span className="stack-node" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  if (section === "experience") {
    return (
      <>
        <PanelTitle icon={<Rocket />} label="Trayectoria" />
        <h2>+7 años construyendo software de negocio.</h2>
        <p>Experiencia llevando ideas desde requerimientos hasta sistemas funcionales, escalables y listos para usuarios reales.</p>
        <div className="experience-map">
          <div className="experience-stat">
            <strong>7+</strong>
            <span>Años de experiencia</span>
          </div>
          <div className="experience-stat">
            <strong>API</strong>
            <span>Integraciones</span>
          </div>
          <div className="experience-stat">
            <strong>Web</strong>
            <span>Productos completos</span>
          </div>
          <article className="experience-node">
            <span>01</span>
            <div>
              <h3>Sistemas administrativos</h3>
              <p>Dashboards, roles, permisos, reportes, CRUDs avanzados y flujos internos para operar negocios.</p>
            </div>
          </article>
          <article className="experience-node">
            <span>02</span>
            <div>
              <h3>Arquitectura backend</h3>
              <p>APIs, autenticación, bases de datos, integraciones y lógica de negocio preparada para crecer.</p>
            </div>
          </article>
          <article className="experience-node">
            <span>03</span>
            <div>
              <h3>Interfaces web modernas</h3>
              <p>Experiencias responsivas, paneles claros, componentes reutilizables y productos fáciles de usar.</p>
            </div>
          </article>
          <article className="experience-node">
            <span>04</span>
            <div>
              <h3>Entrega y mejora continua</h3>
              <p>Análisis, desarrollo, pruebas, despliegue, mantenimiento y evolución de soluciones en producción.</p>
            </div>
          </article>
        </div>
      </>
    );
  }

  if (section === "vision") {
    return (
      <>
        <PanelTitle icon={<Cpu />} label="Fundación TecnologyArt" />
        <h2>Tecnología con arte, estrategia y propósito.</h2>
        <p>
          TecnologyArt nace como la marca que une ingeniería, diseño y visión empresarial para
          convertir ideas en productos digitales que se sientan diferentes.
        </p>
      </>
    );
  }

  if (section === "contact") {
    return (
      <>
        <PanelTitle icon={<Mail />} label="Terminal de contacto" />
        <h2>Construyamos algo que se recuerde.</h2>
        <p>Disponible para proyectos web, sistemas a medida, automatizaciones y colaboraciones.</p>
        <ContactLinks />
      </>
    );
  }

  return (
    <>
      <PanelTitle icon={<Cpu />} label="Portal inicial" />
      <h1>Construyo software que funciona, escala y se siente memorable.</h1>
      <p>
        Full Stack Developer con +7 años de experiencia. Este portafolio es la primera versión de
        TecnologyArt: una experiencia navegable entre proyectos, tecnología y visión.
      </p>
      <div className="hint">Muévete con WASD, mira con mouse sostenido, corre con Shift y activa portales con E.</div>
    </>
  );
}

function PanelTitle({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="panel-title">
      {icon}
      <span>{label}</span>
    </div>
  );
}
