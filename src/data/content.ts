import type { SectionId } from "../store/experience";

export const zones: Array<{
  id: SectionId;
  title: string;
  position: [number, number, number];
  color: string;
}> = [
  { id: "intro", title: "Portal", position: [0, 0.45, 0], color: "#5eead4" },
  { id: "projects", title: "Proyectos", position: [-3.8, 0.45, -2.15], color: "#f97316" },
  { id: "stack", title: "Stack", position: [3.8, 0.45, -2.15], color: "#38bdf8" },
  { id: "experience", title: "Experiencia", position: [-3.65, 0.45, 2.25], color: "#facc15" },
  { id: "vision", title: "TecnologyArt", position: [3.65, 0.45, 2.25], color: "#a78bfa" },
  { id: "contact", title: "Contacto", position: [0, 0.45, 3.55], color: "#fb7185" }
];

export const projects = [
  {
    name: "Nexus Admin",
    type: "Dashboard",
    text: "Panel administrativo con roles, reportes, métricas y gestión operacional.",
    approach: "Enfoque: organizar información operativa en una interfaz con acceso por roles y reportes claros."
  },
  {
    name: "Commerce Engine",
    type: "E-commerce",
    text: "Arquitectura para catálogos, pedidos, pagos e integraciones de negocio.",
    approach: "Enfoque: conectar el catálogo y los pedidos con los servicios que necesita una operación de comercio digital."
  },
  {
    name: "Automation Core",
    type: "APIs",
    text: "Servicios para automatizar procesos, sincronizar datos y reducir trabajo manual.",
    approach: "Enfoque: conectar fuentes de información y automatizar tareas repetitivas mediante servicios y APIs."
  }
];

export const stackGroups = [
  ["HTML", "CSS", "JavaScript", "Bootstrap", "React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
  ["Node.js", "PHP", "Python", "Laravel", "Django", "Qt", "Tkinter", "APIs REST", "Auth JWT"],
  ["MySQL", "PostgreSQL", "MongoDB", "Docker", "Linux"]
];
