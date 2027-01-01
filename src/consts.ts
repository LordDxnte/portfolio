import type { Site, Page, Links, Socials, Skills } from "@types"

// Global
export const SITE: Site = {
  TITLE: "Umais Jafry",
  DESCRIPTION: "Portfolio and projects of Umais Jafry — Python backend engineering, AI workflow automation, and full-stack desktop tools.",
  AUTHOR: "Umais Jafry",
}

// Work Page
export const WORK: Page = {
  TITLE: "Work",
  DESCRIPTION: "Independent projects, AI automation, and freelance client work.",
}


// Projects Page 
export const PROJECTS: Page = {
  TITLE: "Projects",
  DESCRIPTION: "Python backends, AI automation, desktop tools, and game systems.",
}

// Search Page
export const SEARCH: Page = {
  TITLE: "Search",
  DESCRIPTION: "Search all shipped software, AI automation, and engineering projects by keyword.",
}

// Links
export const LINKS: Links = [
  { 
    TEXT: "Home", 
    HREF: "/", 
  },
  { 
    TEXT: "Work", 
    HREF: "/work", 
  },

  { 
    TEXT: "Projects", 
    HREF: "/projects", 
  },
]

// Skills
export const SKILLS: Skills = [
  {
    NAME: "Backend",
    ITEMS: ["Python", "FastAPI", "Async Python", "Pydantic v2", "SQLAlchemy 2.0", "PostgreSQL", "Alembic", "pytest", "Docker"],
  },
  {
    NAME: "AI automation",
    ITEMS: ["LLM structured outputs", "Groq API", "MCP", "Webhooks", "Discord & Telegram"],
  },
  {
    NAME: "Full-stack & desktop",
    ITEMS: ["Tauri v2", "Rust", "JavaScript", "TypeScript", "Astro", "Tailwind CSS", "Pygame-CE"],
  },
]

// Socials
export const SOCIALS: Socials = [
  { 
    NAME: "Email",
    ICON: "email", 
    TEXT: "lorddxnte603@gmail.com",
    HREF: "mailto:lorddxnte603@gmail.com",
  },
  { 
    NAME: "Github",
    ICON: "github",
    TEXT: "LordDxnte",
    HREF: "https://github.com/LordDxnte"
  },
  { 
    NAME: "LinkedIn",
    ICON: "linkedin",
    TEXT: "Umais Jafry",
    HREF: "https://www.linkedin.com/in/umais-jafry-ba81b33a0/",
  },
]
