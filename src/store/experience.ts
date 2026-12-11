import { create } from "zustand";

export type SectionId = "intro" | "projects" | "stack" | "experience" | "vision" | "contact";

type ExperienceState = {
  activeSection: SectionId;
  soundEnabled: boolean;
  visited: SectionId[];
  setActiveSection: (section: SectionId) => void;
  toggleSound: () => void;
};

export const sectionLabels: Record<SectionId, string> = {
  intro: "Inicio",
  projects: "Proyectos",
  stack: "Tecnologías",
  experience: "Experiencia",
  vision: "TecnologyArt",
  contact: "Contacto"
};

export const useExperience = create<ExperienceState>((set) => ({
  activeSection: "intro",
  soundEnabled: false,
  visited: ["intro"],
  setActiveSection: (section) =>
    set((state) => ({
      activeSection: section,
      visited: state.visited.includes(section) ? state.visited : [...state.visited, section]
    })),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled }))
}));
