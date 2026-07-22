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
  description?: string
  topics: string[]
}

export type Hobby = {
  src: string
  alt: string
}

export type Involvement = {
  organization: string
  role: string
  period: string
  summary: string
  stack: string[]
  link?: string
  highlights: string[]
}

export type UIStrings = {
  nav: {
    about: string
    experience: string
    projects: string
    community: string
    skills: string
    hobbies: string
    contact: string
  }
  hero: { viewProjects: string; letsTalk: string; github: string; githubLabel: string }
  about: { eyebrow: string; title: string; pillTitle: string; pillSub: string }
  experience: { eyebrow: string; title: string; present: string }
  projects: { eyebrow: string; title: string; description: string; repo: string; demo: string }
  community: { eyebrow: string; title: string; description: string; visit: string }
  skills: { eyebrow: string; title: string; competencies: string }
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
  involvement: Involvement[]
  skills: SkillGroup[]
  competencies: string[]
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
        end: "Mayo 2026",
        location: "Lima, Perú",
        bullets: [
          "Lideré la digitalización de procesos clínicos con un sistema de historia clínica electrónica que centraliza pacientes, médicos, admisiones, atenciones y pagos en una sola plataforma, eliminando los flujos en papel.",
          "Desarrollé el sistema con Java 17, Spring Boot 3.x y MySQL: arquitectura MVC en capas con Spring Data JPA para persistencia y control de acceso por roles con Spring Security.",
          "Gestioné el ciclo de vida del producto digital: requerimientos con stakeholders clínicos, historias de usuario, priorización de backlog y roadmap.",
        ],
      },
      {
        company: "APMRO",
        role: "Proyecto Independiente / Business Development",
        start: "Mayo 2026",
        end: "Mayo 2026",
        location: "Lima, Perú",
        bullets: [
          "Lideré una misión comercial internacional al mercado asiático en representación de la asociación, evaluando fabricantes de dispositivos médicos del sector regenerativo y ortopédico, y cerrando un acuerdo de distribución y partnership comercial para el ingreso al mercado latinoamericano.",
          "Gestioné end-to-end la planificación y ejecución del itinerario: vuelos, traslados, agenda de visitas técnicas y coordinación previa con stakeholders de múltiples plantas de producción.",
          "Desarrollé el material de presentación para un congreso médico especializado, articulando la propuesta de valor clínica y comercial del producto ante una audiencia técnica.",
        ],
      },
    ],
    projects: [
      {
        name: "She Leads Data",
        summary:
          "Sitio de She Leads Data, comunidad que impulsa a mujeres en Data & IA en LATAM, con agenda de eventos sincronizada e inscripciones automatizadas.",
        role: "UX & Frontend Developer",
        year: "2026",
        stack: ["React 19", "Vite", "TypeScript", "Luma", "Google Sheets"],
        demo: "https://she-leads-data.vercel.app",
        highlights: [
          "Integré el calendario de Luma: cada curso o evento que la organización publica se refleja en la web automáticamente, sin actualizaciones manuales",
          "Conecté el formulario de inscripción con Google Sheets para que las embajadoras de cada área vean a las interesadas y puedan contactarlas directamente",
          "SPA multi-ruta en React 19 + Vite con design system propio, tipografía self-hosted y metadata SEO por ruta (canonical, Open Graph y Twitter Cards)",
        ],
      },
      {
        name: "NeoSport Rewards",
        summary:
          "Product case study de una app de gamificación fitness para el mercado peruano, desarrollado en el programa de Product Management de Colectivo23.",
        role: "Product Case Study",
        year: "Mayo 2026",
        stack: ["Product Discovery", "Estrategia de Producto", "KPIs/OKRs", "Go-to-Market"],
        highlights: [
          "Identifiqué que el problema central del mercado fitness peruano no es la falta de interés (81% quiere hacer deporte) sino la generación del hábito, definiendo el insight que guió toda la estrategia de producto",
          "Diseñé la propuesta de valor: app de gamificación fitness con sistema de recompensas, rankings sociales y motor predictivo con IA para personalizar retos en base a data del usuario",
          "Definí KPIs de éxito a 1 año (30% Day-30 Retention, 35% DAU, 18% conversión premium, 60% participación en retos) y estructuré una ronda pre-seed de USD 120K a una valorización de USD 1M",
        ],
      },
      {
        name: "A Regenerar — Sitio Institucional",
        summary:
          "Rediseño y modernización del sitio web de A Regenerar, clínica pionera en medicina regenerativa en el Perú, que arrastraba una web desactualizada.",
        role: "Frontend Developer",
        year: "2026",
        stack: ["Next.js", "React", "Motion", "SEO"],
        demo: "https://www.aregenerar.net",
        highlights: [
          "Renové la web institucional desactualizada de la clínica con Next.js y animaciones con Motion, actualizando su imagen digital",
          "Estructuré el contenido clínico en tratamientos (células madre, exosomas, PRP, ondas de choque, cirugía de columna y ozonoterapia), testimonios de pacientes y blog",
          "Optimicé metadata y SEO para búsquedas locales de medicina regenerativa en Lima, con captación de citas vía WhatsApp",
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
    ],
    involvement: [
      {
        organization: "She Leads Data (Women AI Revolution)",
        role: "Voluntariado en Growth & Content Strategy · Embajadora",
        period: "Abril 2026 — Presente",
        summary:
          "Plataforma de Women AI Revolution enfocada en mentoría, comunidad y formación en Data & Analytics e IA para mujeres en LATAM.",
        stack: [
          "Growth Marketing",
          "Estrategia de Contenido",
          "Community Management",
          "Copywriting",
        ],
        link: "https://she-leads-data.vercel.app",
        highlights: [
          "Diseñé y desarrollé la landing page de She Leads Data, plataforma enfocada en mentoría, comunidad y formación en Data & Analytics e IA para mujeres en LATAM",
          "Definí la estrategia de contenido multicanal (Instagram, TikTok, WhatsApp y LinkedIn), creando pilares de contenido, calendario editorial y un plan para reactivar y hacer crecer la comunidad",
          "Lideré y ejecuté estrategias de lanzamiento para programas de formación, con campañas orgánicas en WhatsApp, LinkedIn e Instagram, aplicando growth marketing y copywriting para impulsar alcance, conversión e inscripciones",
        ],
      },
    ],
    skills: [
      {
        category: "Lenguajes",
        items: [
          "Java 17",
          "JavaScript (ES6)",
          "TypeScript",
          "Swift",
          "Ruby",
          "SQL",
          "HTML5",
          "CSS3",
          "SCSS",
        ],
      },
      {
        category: "Frameworks & Librerías",
        items: [
          "Spring Boot 3.x",
          "Spring Security",
          "Spring Data JPA",
          "React.js",
          "Node.js",
          "Express",
          "Angular",
          "Ruby on Rails",
          "SwiftUI",
          "Bootstrap 5",
          "Tailwind CSS",
        ],
      },
      {
        category: "Bases de Datos & Arquitectura",
        items: [
          "MySQL",
          "PostgreSQL",
          "MongoDB",
          "Core Data (iOS)",
          "JPA/ORM",
          "JDBC",
          "Arquitectura MVC",
          "MVVM",
          "APIs REST",
          "DAO/DTO/Singleton",
        ],
      },
      {
        category: "Herramientas",
        items: [
          "Git",
          "GitHub",
          "Power BI",
          "Netlify",
          "Vercel",
          "Xcode",
          "VS Code",
          "IntelliJ IDEA",
          "Apache Tomcat",
          "Maven",
          "Vite",
          "ESLint",
          "JUnit",
        ],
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
          "Scrum/Agile",
          "Trello",
          "Jira",
          "Figma",
        ],
      },
    ],
    competencies: [
      "Transformación Digital",
      "Product Management",
      "Product Discovery",
      "Roadmapping",
      "Digitalización de Procesos",
      "Gestión de Producto Digital",
      "Historias de Usuario",
      "Backlog Management",
      "Stakeholder Management",
      "Análisis de Requerimientos",
      "Community Management",
      "Estrategia de Contenido",
      "Go-to-Market",
      "Gestión de Procesos (BPM)",
      "Inteligencia de Negocios",
      "Innovación Tecnológica",
      "Liderazgo de Equipos",
      "Pensamiento Analítico",
      "Resolución de Problemas",
      "Adaptabilidad",
      "Orientación a Resultados",
      "Trabajo Colaborativo",
      "Aprendizaje Continuo",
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
        period: "Febrero 2026 — Mayo 2026",
        description:
          "Programa intensivo con enfoque práctico en el ciclo de vida del producto, toma de decisiones basada en datos y comunicación estratégica.",
        topics: [
          "Product Discovery",
          "Estrategia de Producto",
          "Roadmapping",
          "Métricas de Producto (KPIs/OKRs)",
          "Go-to-Market",
          "Stakeholder Management",
          "Influencia y Negociación",
          "Human Centered Design",
        ],
      },
    ],
    languages: [
      { name: "Español", level: "Nativo" },
      { name: "Inglés", level: "Avanzado" },
      { name: "Francés", level: "Básico" },
    ],
    hobbies: sharedHobbies,
    ui: {
      nav: {
        about: "Sobre mí",
        experience: "Experiencia",
        projects: "Proyectos",
        community: "Comunidad",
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
      community: {
        eyebrow: "04 — Comunidad",
        title: "Comunidad & impacto",
        description:
          "Tecnología puesta al servicio de causas que abren camino a otras mujeres en datos e IA.",
        visit: "Visitar sitio",
      },
      skills: {
        eyebrow: "05 — Skills",
        title: "Stack & herramientas",
        competencies: "Competencias clave",
      },
      education: {
        eyebrow: "06 — Formación",
        title: "Educación & certificaciones",
        education: "Educación",
        certifications: "Certificaciones",
      },
      hobbies: {
        eyebrow: "07 — Hobbies",
        title: "Vida fuera del código",
        description:
          "Momentos, viajes y rituales que me mantienen curiosa y con energía para seguir construyendo.",
        previous: "Anterior",
        next: "Siguiente",
      },
      contact: {
        eyebrow: "08 — Contacto",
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
        end: "May 2026",
        location: "Lima, Peru",
        bullets: [
          "Led the digitization of clinical processes with an electronic medical records system that centralizes patients, doctors, admissions, encounters, and payments in a single platform, eliminating paper-based flows.",
          "Built the system with Java 17, Spring Boot 3.x, and MySQL: layered MVC architecture with Spring Data JPA for persistence and role-based access control via Spring Security.",
          "Owned the digital product lifecycle: requirements with clinical stakeholders, user stories, backlog prioritization, and roadmap.",
        ],
      },
      {
        company: "APMRO",
        role: "Independent Project / Business Development",
        start: "May 2026",
        end: "May 2026",
        location: "Lima, Peru",
        bullets: [
          "Led an international commercial mission to the Asian market on behalf of the association, evaluating medical-device manufacturers in the regenerative and orthopedic space and closing a distribution and commercial partnership agreement for entry into the Latin American market.",
          "Managed itinerary planning and execution end to end: flights, transfers, technical visit schedule, and advance coordination with stakeholders across multiple production plants.",
          "Produced the presentation material for a specialized medical congress, articulating the product's clinical and commercial value proposition to a technical audience.",
        ],
      },
    ],
    projects: [
      {
        name: "She Leads Data",
        summary:
          "Site for She Leads Data, a community advancing women in Data & AI across LATAM, with a synced event calendar and automated sign-ups.",
        role: "UX & Frontend Developer",
        year: "2026",
        stack: ["React 19", "Vite", "TypeScript", "Luma", "Google Sheets"],
        demo: "https://she-leads-data.vercel.app",
        highlights: [
          "Integrated the Luma calendar: every course or event the organization publishes shows up on the site automatically, with no manual updates",
          "Connected the sign-up form to Google Sheets so the ambassadors for each area can see interested applicants and reach out to them directly",
          "Multi-route SPA in React 19 + Vite with a custom design system, self-hosted typography, and per-route SEO metadata (canonical, Open Graph, and Twitter Cards)",
        ],
      },
      {
        name: "NeoSport Rewards",
        summary:
          "Product case study for a fitness gamification app in the Peruvian market, developed during the Colectivo23 Product Management program.",
        role: "Product Case Study",
        year: "May 2026",
        stack: ["Product Discovery", "Product Strategy", "KPIs/OKRs", "Go-to-Market"],
        highlights: [
          "Identified that the core problem in the Peruvian fitness market is not lack of interest (81% want to exercise) but habit formation, defining the insight that drove the entire product strategy",
          "Designed the value proposition: a fitness gamification app with a rewards system, social rankings, and an AI predictive engine to personalize challenges based on user data",
          "Defined 1-year success KPIs (30% Day-30 retention, 35% DAU, 18% premium conversion, 60% challenge participation) and structured a USD 120K pre-seed round at a USD 1M valuation",
        ],
      },
      {
        name: "A Regenerar — Corporate Site",
        summary:
          "Redesign and modernization of the website for A Regenerar, a pioneering regenerative-medicine clinic in Peru, which was running on an outdated site.",
        role: "Frontend Developer",
        year: "2026",
        stack: ["Next.js", "React", "Motion", "SEO"],
        demo: "https://www.aregenerar.net",
        highlights: [
          "Revamped the clinic's outdated institutional site with Next.js and Motion animations, refreshing its digital presence",
          "Structured the clinical content into treatments (stem cells, exosomes, PRP, shockwave therapy, spine surgery, and ozone therapy), patient testimonials, and a blog",
          "Optimized metadata and SEO for local regenerative-medicine searches in Lima, with appointment capture via WhatsApp",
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
    ],
    involvement: [
      {
        organization: "She Leads Data (Women AI Revolution)",
        role: "Growth & Content Strategy Volunteer · Ambassador",
        period: "April 2026 — Present",
        summary:
          "Women AI Revolution platform focused on mentorship, community, and training in Data & Analytics and AI for women across LATAM.",
        stack: ["Growth Marketing", "Content Strategy", "Community Management", "Copywriting"],
        link: "https://she-leads-data.vercel.app",
        highlights: [
          "Designed and built the She Leads Data landing page, a platform focused on mentorship, community, and training in Data & Analytics and AI for women across LATAM",
          "Defined the multichannel content strategy (Instagram, TikTok, WhatsApp, and LinkedIn), creating content pillars, an editorial calendar, and a plan to reactivate and grow the community",
          "Led and executed launch strategies for training programs, with organic campaigns on WhatsApp, LinkedIn, and Instagram, applying growth marketing and copywriting to drive reach, conversion, and sign-ups",
        ],
      },
    ],
    skills: [
      {
        category: "Languages",
        items: [
          "Java 17",
          "JavaScript (ES6)",
          "TypeScript",
          "Swift",
          "Ruby",
          "SQL",
          "HTML5",
          "CSS3",
          "SCSS",
        ],
      },
      {
        category: "Frameworks & Libraries",
        items: [
          "Spring Boot 3.x",
          "Spring Security",
          "Spring Data JPA",
          "React.js",
          "Node.js",
          "Express",
          "Angular",
          "Ruby on Rails",
          "SwiftUI",
          "Bootstrap 5",
          "Tailwind CSS",
        ],
      },
      {
        category: "Databases & Architecture",
        items: [
          "MySQL",
          "PostgreSQL",
          "MongoDB",
          "Core Data (iOS)",
          "JPA/ORM",
          "JDBC",
          "MVC Architecture",
          "MVVM",
          "REST APIs",
          "DAO/DTO/Singleton",
        ],
      },
      {
        category: "Tools",
        items: [
          "Git",
          "GitHub",
          "Power BI",
          "Netlify",
          "Vercel",
          "Xcode",
          "VS Code",
          "IntelliJ IDEA",
          "Apache Tomcat",
          "Maven",
          "Vite",
          "ESLint",
          "JUnit",
        ],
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
          "Scrum/Agile",
          "Trello",
          "Jira",
          "Figma",
        ],
      },
    ],
    competencies: [
      "Digital Transformation",
      "Product Management",
      "Product Discovery",
      "Roadmapping",
      "Process Digitization",
      "Digital Product Management",
      "User Stories",
      "Backlog Management",
      "Stakeholder Management",
      "Requirements Analysis",
      "Community Management",
      "Content Strategy",
      "Go-to-Market",
      "Process Management (BPM)",
      "Business Intelligence",
      "Technological Innovation",
      "Team Leadership",
      "Analytical Thinking",
      "Problem Solving",
      "Adaptability",
      "Results Orientation",
      "Collaborative Teamwork",
      "Continuous Learning",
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
        period: "February 2026 — May 2026",
        description:
          "Intensive, hands-on program covering the product lifecycle, data-driven decision-making, and strategic communication.",
        topics: [
          "Product Discovery",
          "Product Strategy",
          "Roadmapping",
          "Product Metrics (KPIs/OKRs)",
          "Go-to-Market",
          "Stakeholder Management",
          "Influence & Negotiation",
          "Human Centered Design",
        ],
      },
    ],
    languages: [
      { name: "Spanish", level: "Native" },
      { name: "English", level: "Advanced" },
      { name: "French", level: "Basic" },
    ],
    hobbies: sharedHobbies,
    ui: {
      nav: {
        about: "About",
        experience: "Experience",
        projects: "Projects",
        community: "Community",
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
      community: {
        eyebrow: "04 — Community",
        title: "Community & impact",
        description:
          "Technology put to work for causes that open doors for other women in data and AI.",
        visit: "Visit site",
      },
      skills: {
        eyebrow: "05 — Skills",
        title: "Stack & tools",
        competencies: "Core competencies",
      },
      education: {
        eyebrow: "06 — Education",
        title: "Education & certifications",
        education: "Education",
        certifications: "Certifications",
      },
      hobbies: {
        eyebrow: "07 — Hobbies",
        title: "Life beyond the code",
        description:
          "Moments, trips, and rituals that keep me curious and energized to keep building.",
        previous: "Previous",
        next: "Next",
      },
      contact: {
        eyebrow: "08 — Contact",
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
