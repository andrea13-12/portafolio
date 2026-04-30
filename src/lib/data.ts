export type Locale = "es" | "en"
export const locales: Locale[] = ["es", "en"]

export type Link = {
  label: string
  href: string
  icon?: "github" | "linkedin" | "mail"
}

export type Experience = {
  company: string
  role: string
  start: string
  end: string | null
  location: string
  bullets: string[]
}

export type Project = {
  name: string
  summary: string
  role: string
  year: string
  stack: string[]
  repo?: string
  demo?: string
  highlights: string[]
}

export type SkillGroup = {
  category: string
  items: string[]
}

export type Education = {
  institution: string
  degree: string
  period: string
  highlights: string[]
}

export type Language = {
  name: string
  level: string
}

export type Certification = {
  name: string
  institution: string
  period: string
  topics: string[]
}

export type Hobby = {
  src: string
  alt: string
}

export type UIStrings = {
  nav: { about: string; experience: string; projects: string; skills: string; hobbies: string; contact: string }
  hero: { viewProjects: string; letsTalk: string; github: string; githubLabel: string }
  about: { eyebrow: string; title: string; pillTitle: string; pillSub: string }
  experience: { eyebrow: string; title: string; present: string }
  projects: { eyebrow: string; title: string; description: string; repo: string; demo: string }
  skills: { eyebrow: string; title: string }
  education: {
    eyebrow: string
    title: string
    education: string
    certifications: string
  }
  hobbies: { eyebrow: string; title: string; description: string; previous: string; next: string }
  contact: { eyebrow: string; title: string; description: string }
  toggle: { switchTo: string }
}

export type LocalizedData = {
  person: {
    name: string
    role: string
    tagline: string
    location: string
    email: string
    avatar: string
    links: Link[]
  }
  about: string[]
  experience: Experience[]
  projects: Project[]
  skills: SkillGroup[]
  education: Education[]
  certifications: Certification[]
  languages: Language[]
  hobbies: Hobby[]
  ui: UIStrings
}

const sharedHobbies: Hobby[] = [
  { src: "/hobbies/IMG_2939.jpg", alt: "" },
  { src: "/hobbies/IMG_8982.jpg", alt: "" },
  { src: "/hobbies/IMG_9534.jpg", alt: "" },
  { src: "/hobbies/IMG_8812.jpg", alt: "" },
  { src: "/hobbies/IMG_1750.jpg", alt: "" },
  { src: "/hobbies/IMG_7798.jpg", alt: "" },
  { src: "/hobbies/IMG_6714.jpg", alt: "" },
]

const sharedPerson = {
  name: "Andrea Melissa Torres Cerdan",
  email: "andreamelissa.tc@gmail.com",
  avatar: "https://avatars.githubusercontent.com/u/116036235?v=4",
  links: [
    { label: "GitHub", href: "https://github.com/andrea13-12", icon: "github" as const },
    { label: "LinkedIn", href: "https://linkedin.com/in/andrea-torres-cerdan", icon: "linkedin" as const },
    { label: "Email", href: "mailto:andreamelissa.tc@gmail.com", icon: "mail" as const },
  ],
}

export const localizedData: Record<Locale, LocalizedData> = {
  es: {
    person: {
      ...sharedPerson,
      role: "Transformación Digital & Producto",
      tagline:
        "Construyo productos digitales donde la ingeniería se encuentra con la estrategia.",
      location: "Lima, Perú",
    },
    about: [
      "Profesional en Ingeniería Empresarial y de Sistemas con formación técnica en desarrollo de software y especialización en curso en Product Management.",
      "Experiencia en transformación digital aplicada al sector salud, donde lideré la digitalización de procesos clínicos implementando un sistema de historia clínica electrónica.",
      "Perfil técnico-estratégico que combina desarrollo full-stack —Java, Spring Boot, React, TypeScript, Swift— con gestión de producto digital, análisis de requerimientos y metodologías ágiles.",
    ],
    experience: [
      {
        company: "A Regenerar",
        role: "Prácticas de Transformación Digital y Producto",
        start: "Enero 2026",
        end: null,
        location: "Lima, Perú",
        bullets: [
          "Lideré la digitalización de procesos clínicos diseñando e implementando un sistema de historia clínica electrónica web que centraliza la gestión de pacientes, médicos, admisiones, atenciones médicas y pagos en una única plataforma, eliminando flujos manuales en papel.",
          "Desarrollé el sistema con Java 17, Spring Boot 3.x y MySQL, implementando arquitectura MVC en capas (Controller, Service, Repository, Entity, DTO) con Spring Data JPA para persistencia y Spring Security para autenticación y control de acceso basado en roles.",
          "Integré validación de identidad mediante APIs externas (validación de DNI y teléfono), fortaleciendo la seguridad y confiabilidad del sistema.",
          "Gestioné el ciclo de vida del producto digital: levantamiento de requerimientos con stakeholders clínicos, redacción de historias de usuario, priorización de backlog y definición de roadmap del producto.",
        ],
      },
    ],
    projects: [
      {
        name: "Pollería Integral",
        summary:
          "SPA con React.js para una pollería peruana, con arquitectura de componentes reutilizables y diseño responsive.",
        role: "Lead Frontend Developer",
        year: "Octubre 2025",
        stack: ["React", "JavaScript", "CSS", "Netlify"],
        demo: "https://integralpolleria.netlify.app",
        highlights: [
          "Arquitectura de componentes reutilizables: Header, Hero, Gallery, Contact Form, Locations y Footer",
          "Comunicación padre-hijo mediante props y diseño responsive (desktop +1200px, tablet 768-1199px, móvil 320-767px)",
          "Deploy en Netlify con CI desde GitHub. Proyecto académico de Programación Web II (ISIL)",
        ],
      },
      {
        name: "SuperFind",
        summary:
          "App iOS nativa para descubrir superhéroes con búsqueda en tiempo real, estadísticas y favoritos persistentes offline.",
        role: "iOS Developer",
        year: "Octubre 2025",
        stack: ["Swift", "SwiftUI", "Core Data", "URLSession", "MVVM"],
        repo: "https://github.com/andrea13-12/SuperFind",
        highlights: [
          "Arquitectura MVVM en 3 capas: Data (HeroService + FavoriteDAO via Core Data), Domain, Presentation (SwiftUI + ViewModels con UIState)",
          "Consumo de SuperHero API REST con URLSession y persistencia offline con Core Data. Target iOS 14.0+",
          "Búsqueda en tiempo real, estadísticas (fuerza, inteligencia, velocidad, poder), favoritos persistentes y navegación multi-pantalla",
        ],
      },
      {
        name: "Tekup",
        summary:
          "Sitio web multi-página de gastronomía peruana con Bootstrap 5.3, carousel interactivo y sistema de sedes.",
        role: "Frontend Developer",
        year: "Agosto 2025",
        stack: ["HTML5", "CSS3", "Bootstrap 5", "Netlify"],
        repo: "https://github.com/andrea13-12/tekup.github.io",
        demo: "https://tekup-restaurant.netlify.app",
        highlights: [
          "Sitio multi-página con Bootstrap 5.3.3",
          "Carousel interactivo, acordeón de menú con platos emblemáticos y videos embebidos de YouTube",
          "Formulario de contacto y sistema de sedes. Deploy en Netlify",
        ],
      },
    ],
    skills: [
      {
        category: "Lenguajes",
        items: ["Java 17", "JavaScript", "TypeScript", "Swift", "Ruby", "SQL", "HTML", "CSS"],
      },
      {
        category: "Frameworks & Librerías",
        items: [
          "Spring Boot",
          "Spring Data JPA",
          "React.js",
          "Node.js",
          "Angular",
          "Ruby on Rails",
          "SwiftUI",
          "Bootstrap 5",
          "Tailwind CSS",
        ],
      },
      {
        category: "Bases de Datos & Arquitectura",
        items: ["MySQL", "Core Data (iOS)", "JPA", "Arquitectura MVC", "APIs"],
      },
      {
        category: "Herramientas",
        items: ["Git", "GitHub", "Netlify", "Xcode", "Apache Tomcat", "Maven"],
      },
      {
        category: "Producto & Gestión",
        items: [
          "Product Discovery",
          "Roadmapping",
          "Historias de Usuario",
          "Backlog Management",
          "Análisis de Requerimientos",
          "Gestión de Procesos (BPM)",
          "Stakeholder Management",
          "Trello",
          "Figma",
        ],
      },
    ],
    education: [
      {
        institution: "Universidad San Ignacio de Loyola (CPEL — USIL)",
        degree: "Ingeniería Empresarial y de Sistemas",
        period: "Graduación esperada: Julio 2028",
        highlights: [
          "Carrera que integra tecnología, gestión de negocio y transformación digital, formando profesionales capaces de alinear estrategia de TI con objetivos empresariales.",
          "Cursos clave: Ingeniería de Software, Gestión de Procesos de Negocio (BPM), Bases de Datos, Inteligencia de Negocios y Análisis de Datos, Gestión de TI, Simulación de Sistemas.",
          "Competencias: mapeo y optimización de procesos, análisis de datos para toma de decisiones, diseño de soluciones tecnológicas y gestión de proyectos de TI.",
        ],
      },
      {
        institution: "Instituto San Ignacio de Loyola (ISIL)",
        degree: "Bachiller Técnico en Desarrollo de Software",
        period: "Enero 2024 — Febrero 2026",
        highlights: [
          "Cursos clave: Desarrollo Web (React, Angular, Node.js, MongoDB, Socket.io), Desarrollo de Aplicaciones Empresariales (Java EE, Spring Boot, JPA, JDBC, JSF), Ingeniería de Requerimientos, Gestión de Bases de Datos, Desarrollo iOS (Swift/SwiftUI).",
          "Patrones de diseño empresarial: DAO, DTO, Singleton, MVC. Testing con JUnit. Despliegue en Apache Tomcat.",
        ],
      },
      {
        institution: "Le Wagon",
        degree: "Bootcamp de Desarrollo Web Full-Stack",
        period: "Octubre 2022 — Diciembre 2022",
        highlights: [
          "Stack: HTML, CSS, JavaScript, SQL, React, Ruby on Rails",
          "Metodología ágil basada en proyectos reales y trabajo colaborativo en equipo",
        ],
      },
    ],
    certifications: [
      {
        name: "Product Management",
        institution: "Colectivo23",
        period: "En curso · Mayo 2026",
        topics: [
          "Product Discovery",
          "Estrategia de Producto",
          "Roadmapping",
          "Métricas de Producto (KPIs/OKRs)",
          "Go-to-Market",
          "Stakeholder Management",
        ],
      },
    ],
    languages: [
      { name: "Español", level: "Nativo" },
      { name: "Inglés", level: "Profesional" },
      { name: "Francés", level: "Básico" },
    ],
    hobbies: sharedHobbies,
    ui: {
      nav: {
        about: "Sobre mí",
        experience: "Experiencia",
        projects: "Proyectos",
        skills: "Skills",
        hobbies: "Hobbies",
        contact: "Contacto",
      },
      hero: {
        viewProjects: "Ver proyectos",
        letsTalk: "Hablemos",
        github: "GitHub",
        githubLabel: "GitHub",
      },
      about: {
        eyebrow: "01 — Sobre mí",
        title: "Perfil profesional",
        pillTitle: "Profesional técnico-estratégica",
        pillSub: "Ingeniería · Producto · Diseño",
      },
      experience: {
        eyebrow: "02 — Experiencia",
        title: "Trayectoria",
        present: "Actualidad",
      },
      projects: {
        eyebrow: "03 — Proyectos",
        title: "Trabajo destacado",
        description:
          "Una selección de productos donde combiné desarrollo, diseño y producto.",
        repo: "Repositorio",
        demo: "Demo",
      },
      skills: {
        eyebrow: "04 — Skills",
        title: "Stack & herramientas",
      },
      education: {
        eyebrow: "05 — Formación",
        title: "Educación & certificaciones",
        education: "Educación",
        certifications: "Certificaciones",
      },
      hobbies: {
        eyebrow: "06 — Hobbies",
        title: "Vida fuera del código",
        description:
          "Momentos, viajes y rituales que me mantienen curiosa y con energía para seguir construyendo.",
        previous: "Anterior",
        next: "Siguiente",
      },
      contact: {
        eyebrow: "07 — Contacto",
        title: "¿Trabajamos juntos?",
        description:
          "Estoy disponible para colaboraciones, prácticas y proyectos de transformación digital o producto.",
      },
      toggle: {
        switchTo: "Switch to English",
      },
    },
  },

  en: {
    person: {
      ...sharedPerson,
      role: "Digital Transformation & Product",
      tagline:
        "I build digital products where engineering meets strategy.",
      location: "Lima, Peru",
    },
    about: [
      "Enterprise & Systems Engineer with technical training in software development and an in-progress specialization in Product Management.",
      "Experience in digital transformation applied to healthcare, where I led the digitization of clinical processes by implementing an electronic medical records system.",
      "Technical-strategic profile that combines full-stack development —Java, Spring Boot, React, TypeScript, Swift— with digital product management, requirements analysis, and agile methodologies.",
    ],
    experience: [
      {
        company: "A Regenerar",
        role: "Digital Transformation & Product Internship",
        start: "January 2026",
        end: null,
        location: "Lima, Peru",
        bullets: [
          "Led the digitization of clinical processes by designing and implementing a web-based electronic medical records system that centralizes the management of patients, doctors, admissions, encounters, and payments in a single platform, eliminating manual paper-based flows.",
          "Built the system with Java 17, Spring Boot 3.x, and MySQL using a layered MVC architecture (Controller, Service, Repository, Entity, DTO) with Spring Data JPA for persistence and Spring Security for role-based authentication and access control.",
          "Integrated identity validation through external APIs (DNI and phone validation), strengthening overall system security and reliability.",
          "Owned the digital product lifecycle: requirements gathering with clinical stakeholders, user-story writing, backlog prioritization, and product roadmap definition.",
        ],
      },
    ],
    projects: [
      {
        name: "Pollería Integral",
        summary:
          "React.js SPA for a Peruvian rotisserie with reusable component architecture and responsive design.",
        role: "Lead Frontend Developer",
        year: "October 2025",
        stack: ["React", "JavaScript", "CSS", "Netlify"],
        demo: "https://integralpolleria.netlify.app",
        highlights: [
          "Reusable component architecture: Header, Hero, Gallery, Contact Form, Locations, Footer",
          "Parent-child communication via props and responsive design (desktop +1200px, tablet 768-1199px, mobile 320-767px)",
          "Deployed on Netlify with CI from GitHub. Academic project for Web Programming II (ISIL)",
        ],
      },
      {
        name: "SuperFind",
        summary:
          "Native iOS app to discover superheroes with real-time search, stats, and persistent offline favorites.",
        role: "iOS Developer",
        year: "October 2025",
        stack: ["Swift", "SwiftUI", "Core Data", "URLSession", "MVVM"],
        repo: "https://github.com/andrea13-12/SuperFind",
        highlights: [
          "MVVM architecture in 3 layers: Data (HeroService + FavoriteDAO via Core Data), Domain, Presentation (SwiftUI + ViewModels with UIState)",
          "SuperHero REST API consumption with URLSession and offline persistence with Core Data. Target iOS 14.0+",
          "Real-time search, stats (strength, intelligence, speed, power), persistent favorites, and multi-screen navigation",
        ],
      },
      {
        name: "Tekup",
        summary:
          "Multi-page Peruvian gastronomy website with Bootstrap 5.3, interactive carousel, and locations system.",
        role: "Frontend Developer",
        year: "August 2025",
        stack: ["HTML5", "CSS3", "Bootstrap 5", "Netlify"],
        repo: "https://github.com/andrea13-12/tekup.github.io",
        demo: "https://tekup-restaurant.netlify.app",
        highlights: [
          "Multi-page site with Bootstrap 5.3.3",
          "Interactive carousel, menu accordion with signature dishes, and embedded YouTube videos",
          "Contact form and locations system. Deployed on Netlify",
        ],
      },
    ],
    skills: [
      {
        category: "Languages",
        items: ["Java 17", "JavaScript", "TypeScript", "Swift", "Ruby", "SQL", "HTML", "CSS"],
      },
      {
        category: "Frameworks & Libraries",
        items: [
          "Spring Boot",
          "Spring Data JPA",
          "React.js",
          "Node.js",
          "Angular",
          "Ruby on Rails",
          "SwiftUI",
          "Bootstrap 5",
          "Tailwind CSS",
        ],
      },
      {
        category: "Databases & Architecture",
        items: ["MySQL", "Core Data (iOS)", "JPA", "MVC Architecture", "APIs"],
      },
      {
        category: "Tools",
        items: ["Git", "GitHub", "Netlify", "Xcode", "Apache Tomcat", "Maven"],
      },
      {
        category: "Product & Management",
        items: [
          "Product Discovery",
          "Roadmapping",
          "User Stories",
          "Backlog Management",
          "Requirements Analysis",
          "Process Management (BPM)",
          "Stakeholder Management",
          "Trello",
          "Figma",
        ],
      },
    ],
    education: [
      {
        institution: "Universidad San Ignacio de Loyola (CPEL — USIL)",
        degree: "B.Eng. in Enterprise & Systems Engineering",
        period: "Expected graduation: July 2028",
        highlights: [
          "Program that integrates technology, business management, and digital transformation, training professionals capable of aligning IT strategy with business objectives.",
          "Key courses: Software Engineering, Business Process Management (BPM), Databases, Business Intelligence & Data Analytics, IT Management, Systems Simulation.",
          "Competencies: process mapping and optimization, data analysis for decision-making, technology solution design, and IT project management.",
        ],
      },
      {
        institution: "Instituto San Ignacio de Loyola (ISIL)",
        degree: "Technical Bachelor in Software Development",
        period: "January 2024 — February 2026",
        highlights: [
          "Key courses: Web Development (React, Angular, Node.js, MongoDB, Socket.io), Enterprise Application Development (Java EE, Spring Boot, JPA, JDBC, JSF), Requirements Engineering, Database Management, iOS Development (Swift/SwiftUI).",
          "Enterprise design patterns: DAO, DTO, Singleton, MVC. Testing with JUnit. Deployment on Apache Tomcat.",
        ],
      },
      {
        institution: "Le Wagon",
        degree: "Full-Stack Web Development Bootcamp",
        period: "October 2022 — December 2022",
        highlights: [
          "Stack: HTML, CSS, JavaScript, SQL, React, Ruby on Rails",
          "Project-based agile methodology with collaborative team work",
        ],
      },
    ],
    certifications: [
      {
        name: "Product Management",
        institution: "Colectivo23",
        period: "In progress · May 2026",
        topics: [
          "Product Discovery",
          "Product Strategy",
          "Roadmapping",
          "Product Metrics (KPIs/OKRs)",
          "Go-to-Market",
          "Stakeholder Management",
        ],
      },
    ],
    languages: [
      { name: "Spanish", level: "Native" },
      { name: "English", level: "Professional" },
      { name: "French", level: "Basic" },
    ],
    hobbies: sharedHobbies,
    ui: {
      nav: {
        about: "About",
        experience: "Experience",
        projects: "Projects",
        skills: "Skills",
        hobbies: "Hobbies",
        contact: "Contact",
      },
      hero: {
        viewProjects: "View projects",
        letsTalk: "Let's talk",
        github: "GitHub",
        githubLabel: "GitHub",
      },
      about: {
        eyebrow: "01 — About",
        title: "Professional profile",
        pillTitle: "Technical-strategic professional",
        pillSub: "Engineering · Product · Design",
      },
      experience: {
        eyebrow: "02 — Experience",
        title: "Career path",
        present: "Present",
      },
      projects: {
        eyebrow: "03 — Projects",
        title: "Featured work",
        description:
          "A selection of products where I combined development, design, and product.",
        repo: "Repository",
        demo: "Demo",
      },
      skills: {
        eyebrow: "04 — Skills",
        title: "Stack & tools",
      },
      education: {
        eyebrow: "05 — Education",
        title: "Education & certifications",
        education: "Education",
        certifications: "Certifications",
      },
      hobbies: {
        eyebrow: "06 — Hobbies",
        title: "Life beyond the code",
        description:
          "Moments, trips, and rituals that keep me curious and energized to keep building.",
        previous: "Previous",
        next: "Next",
      },
      contact: {
        eyebrow: "07 — Contact",
        title: "Let's work together",
        description:
          "Available for collaborations, internships, and digital transformation or product projects.",
      },
      toggle: {
        switchTo: "Cambiar a Español",
      },
    },
  },
}
