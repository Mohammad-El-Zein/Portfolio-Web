import { BASE_PATH } from "@/lib/base-path";

export type Localized<T> = { de: T; en: T };

export const personal = {
  name: "Mohammad El Zein",
  email: "mhmdzein70781311@gmail.com",
  github: "https://github.com/Mohammad-El-Zein",
  linkedin: "https://www.linkedin.com/in/mohammad-el-zein1",
  role: "Software Engineer · Founder & CEO of Bytelyn Technologies",
  company: { name: "Bytelyn Technologies", role: "Founder & CEO", url: "https://bytelyntech.com" },
};

export const personalText: {
  location: Localized<string>;
} = {
  location: { de: "Dortmund, Deutschland", en: "Dortmund, Germany" },
};

export type EducationItem = {
  degree: Localized<string>;
  school: string;
  detail: Localized<string>;
  thesis?: Localized<string>;
};

export const education: EducationItem[] = [
  {
    degree: { de: "M.Sc. Informatik", en: "M.Sc. Computer Science" },
    school: "TU Dortmund",
    detail: {
      de: "Seit Oktober 2026 · Schwerpunkt KI im Software Engineering",
      en: "Since October 2026 · Focus on AI in software engineering",
    },
  },
  {
    degree: { de: "B.Sc. Informatik", en: "B.Sc. Computer Science" },
    school: "TU Dortmund",
    detail: {
      de: "Oktober 2023 – September 2026 · Abschluss in Regelstudienzeit",
      en: "October 2023 – September 2026 · Completed within standard program duration",
    },
    thesis: {
      de: "Entwicklung und Evaluation eines graphbasierten Algorithmus zur automatischen Bestimmung von Deployment-Reihenfolgen in Microservice-Architekturen",
      en: "Development and evaluation of a graph-based algorithm for automatically determining deployment order in microservice architectures",
    },
  },
];

/* ---------------------------------------------------------------- Startup */

export type StartupIcon =
  | "website"
  | "calendar"
  | "qr"
  | "wallet"
  | "bot"
  | "search";

export const startup = {
  name: "Bytelyn Technologies",
  url: "https://bytelyntech.com",
  logo: `${BASE_PATH}/images/bytelyn-mark.svg`,
  badge: { de: "Mein Startup · Dortmund · 2026", en: "My startup · Dortmund · 2026" },
  tagline: {
    de: "Ein junges Startup aus Dortmund, das kleinen Betrieben die digitalen Werkzeuge gibt, die sonst nur große haben.",
    en: "A young startup from Dortmund that gives small businesses the digital tools usually only big ones have.",
  },
  intro: {
    de: "Ich habe Bytelyn Technologies gegründet, weil ich gesehen habe, wie viele Restaurants, Cafés und Friseure zwischen teuren Agenturen und komplizierten Baukästen feststecken. Wir bauen für sie Website, Online-Bestellung, Reservierung und KI-Funktionen, richten alles ein und betreuen es persönlich, zu einem festen, planbaren Monatspreis. Wir sind ein kleines Team und stehen noch am Anfang, aber das Produkt basiert auf Plattformen, die ich selbst entwickelt und deployt habe.",
    en: "I founded Bytelyn Technologies because I saw how many restaurants, cafés and barbershops are stuck between expensive agencies and complicated website builders. We build their website, online ordering, reservations and AI features, set everything up and look after it personally, for a fixed, predictable monthly price. We are a small team at the very beginning, but the product is built on platforms I developed and deployed myself.",
  },
  facts: [
    { value: "6", label: { de: "Produkt-Bausteine", en: "Product modules" } },
    { value: "2", label: { de: "Live-Demo-Plattformen", en: "Live demo platforms" } },
    { value: "3", label: { de: "Sprachen: DE · EN · AR", en: "Languages: DE · EN · AR" } },
    { value: "0 %", label: { de: "Plattform-Provision", en: "Platform commission" } },
  ],
  problems: {
    de: [
      "13–30 % Provision pro Bestellung bei Lieferplattformen",
      "Reservierungen nur per Telefon und nur zu Öffnungszeiten",
      "Bestellaufnahme am Tisch bindet Personal",
      "Keine Kundenbindung: Papier-Stempelkarten gehen verloren",
      "Schlecht auffindbar bei Google und in der KI-Suche",
    ],
    en: [
      "13–30% commission per order on delivery platforms",
      "Reservations only by phone and only during opening hours",
      "Taking orders at the table ties up staff",
      "No customer loyalty: paper stamp cards get lost",
      "Hard to find on Google and in AI search",
    ],
  },
  modules: [
    {
      icon: "website" as StartupIcon,
      title: { de: "Website & Online-Bestellung", en: "Website & online ordering" },
      text: {
        de: "Eigene Website mit Speisekarte, Warenkorb und Online-Zahlung, ohne Plattform-Provision.",
        en: "Own website with menu, cart and online payment, without platform commission.",
      },
    },
    {
      icon: "calendar" as StartupIcon,
      title: { de: "Reservierung & Termine", en: "Reservations & appointments" },
      text: {
        de: "Buchung rund um die Uhr, optional mit Anzahlung gegen nicht wahrgenommene Termine.",
        en: "Booking around the clock, optionally with a deposit against no-shows.",
      },
    },
    {
      icon: "qr" as StartupIcon,
      title: { de: "QR-/NFC-Bestellung am Tisch", en: "QR/NFC ordering at the table" },
      text: {
        de: "Gäste bestellen vom eigenen Handy und werden benachrichtigt, sobald alles fertig ist.",
        en: "Guests order from their own phone and get notified as soon as it's ready.",
      },
    },
    {
      icon: "wallet" as StartupIcon,
      title: { de: "Digitale Kundenkarte", en: "Digital loyalty card" },
      text: {
        de: "Stempelkarte im Handy-Wallet: Punkte sammeln, Belohnung erhalten, wiederkommen.",
        en: "Stamp card in the phone wallet: collect points, earn rewards, come back.",
      },
    },
    {
      icon: "bot" as StartupIcon,
      title: { de: "KI-Assistent", en: "AI assistant" },
      text: {
        de: "Beantwortet Kundenfragen direkt auf der Website. Allergene kommen immer vom Betrieb, nie von der KI.",
        en: "Answers customer questions right on the website. Allergen info always comes from the business, never from the AI.",
      },
    },
    {
      icon: "search" as StartupIcon,
      title: { de: "Auffindbarkeit", en: "Discoverability" },
      text: {
        de: "Google-Unternehmensprofil, strukturierte Daten und einheitliche Einträge für Google und KI-Suche.",
        en: "Google Business Profile, structured data and consistent listings for Google and AI search.",
      },
    },
  ],
  audiences: [
    {
      title: { de: "Gastronomie", en: "Hospitality" },
      text: { de: "Restaurants, Cafés und Bäckereien", en: "Restaurants, cafés and bakeries" },
    },
    {
      title: { de: "Terminbasierte Betriebe", en: "Appointment-based businesses" },
      text: {
        de: "Friseure, Barbershops und Freizeitanbieter",
        en: "Hair salons, barbershops and leisure providers",
      },
    },
  ],
  myRole: {
    de: [
      "Gründung, Geschäftsmodell, Businessplan und Preismodell (Bausteine und Pakete)",
      "Produktentwicklung und technische Architektur der Lösungen",
      "Kundengespräche, Beratung und persönliche Betreuung auf Deutsch, Englisch und Arabisch",
      "Datenschutz-konforme Umsetzung (DSGVO) und Hosting auf Servern in der EU",
    ],
    en: [
      "Founding, business model, business plan and pricing (modules and packages)",
      "Product development and technical architecture of the solutions",
      "Client meetings, consulting and personal support in German, English and Arabic",
      "GDPR-compliant implementation and hosting on EU servers",
    ],
  },
  roadmap: [
    {
      stage: { de: "Stufe 1 · Start", en: "Stage 1 · Launch" },
      text: {
        de: "Website, Online-Zahlung, Reservierung, QR-Bestellung, Kundenkarte, KI-Assistent, Auffindbarkeit",
        en: "Website, online payment, reservations, QR ordering, loyalty card, AI assistant, discoverability",
      },
      current: true,
    },
    {
      stage: { de: "Stufe 2", en: "Stage 2" },
      text: {
        de: "Verwaltungssystem für Inhaber und Bestellung per Spracheingabe im KI-Assistenten",
        en: "Management dashboard for owners and voice ordering in the AI assistant",
      },
      current: false,
    },
    {
      stage: { de: "Stufe 3", en: "Stage 3" },
      text: { de: "Eigenes Kassensystem", en: "Own point-of-sale system" },
      current: false,
    },
  ],
  demos: [
    { name: "Flavorhaus", kind: { de: "Restaurant · Online-Bestellung", en: "Restaurant · online ordering" }, url: "https://flavorhaus.elzein.dev" },
    { name: "Barbershop", kind: { de: "Friseur · Terminbuchung", en: "Barbershop · appointment booking" }, url: "https://barbershop.elzein.dev" },
  ],
};

/* ------------------------------------------------------------- Experience */

export type ExperienceType = "job" | "education" | "internship" | "company";

export type ExperienceItem = {
  type: ExperienceType;
  title: Localized<string>;
  organization: string;
  /** Makes the organization name a link, e.g. to the company website. */
  url?: string;
  location?: Localized<string>;
  period: Localized<string>;
  bullets: Localized<string[]>;
  tools?: Localized<string[]>;
};

export const experience: ExperienceItem[] = [
  {
    type: "company",
    title: { de: "Founder & CEO", en: "Founder & CEO" },
    organization: "Bytelyn Technologies",
    url: "https://bytelyntech.com",
    location: { de: "Dortmund, Deutschland", en: "Dortmund, Germany" },
    period: { de: "2026 – heute", en: "2026 – present" },
    bullets: {
      de: [
        "Junges Startup gegründet, das kleinen lokalen Betrieben Website, Online-Bestellung, Reservierung und KI-Funktionen aus einer Hand bietet",
        "Geschäftsmodell, Businessplan und modulares Preismodell entwickelt",
        "Produkt technisch aufgebaut, mit eigenen Live-Demos für Restaurant (Flavorhaus) und Barbershop",
        "Kundengespräche und persönliche Betreuung auf Deutsch, Englisch und Arabisch",
      ],
      en: [
        "Founded a young startup offering small local businesses website, online ordering, reservations and AI features from a single source",
        "Developed the business model, business plan and modular pricing",
        "Built the product technically, with own live demos for a restaurant (Flavorhaus) and a barbershop",
        "Client meetings and personal support in German, English and Arabic",
      ],
    },
    tools: {
      de: ["Gründung", "Produktentwicklung", "Kundenberatung", "Full-Stack", "KI-Assistent"],
      en: ["Founding", "Product development", "Client consulting", "Full-stack", "AI assistant"],
    },
  },
  {
    type: "job",
    title: {
      de: "Werkstudent Software & Product Architecture",
      en: "Working Student, Software & Product Architecture",
    },
    organization: "Wilo SE",
    location: { de: "Dortmund, Deutschland", en: "Dortmund, Germany" },
    period: { de: "März 2026 – heute", en: "March 2026 – present" },
    bullets: {
      de: [
        "Entwickle und betreibe Automatisierungsskripte (JavaScript, Java) und Dashboards im Siemens-Polarion-ALM-System, die Engineering-Teams unternehmensweit nutzen",
        "Integriere KI-Funktionen und einen KI-Agenten in das interne Engineering-System",
        "Setze REST-API-Integrationen mit SQL-Anbindung um, damit Daten zwischen Systemen konsistent bleiben (u. a. VBA-Skripting im Cameo Systems Modeler)",
        "Arbeite im Systemteam mit Software-, KI- und Systemengineers, abgestimmt mit Teams in und außerhalb Deutschlands",
      ],
      en: [
        "Develop and run automation scripts (JavaScript, Java) and dashboards in Siemens Polarion ALM, used by engineering teams company-wide",
        "Integrate AI features and an AI agent into the internal engineering system",
        "Build REST API integrations with SQL to keep data consistent across systems (incl. VBA scripting in Cameo Systems Modeler)",
        "Work in the systems team with software, AI and systems engineers, coordinating with teams in and outside Germany",
      ],
    },
    tools: {
      de: ["JavaScript", "Java", "Polarion (Lucene, Velocity, SQL)", "REST APIs", "KI-Agenten", "Cameo Systems Modeler", "VBA"],
      en: ["JavaScript", "Java", "Polarion (Lucene, Velocity, SQL)", "REST APIs", "AI agents", "Cameo Systems Modeler", "VBA"],
    },
  },
  {
    type: "education",
    title: { de: "Master of Science – Informatik", en: "Master of Science – Computer Science" },
    organization: "TU Dortmund",
    period: { de: "Oktober 2026 – heute", en: "October 2026 – present" },
    bullets: {
      de: [
        "Vertiefendes Masterstudium mit Schwerpunkt KI im Software Engineering",
        "Parallel Werkstudent bei Wilo SE und Aufbau von Bytelyn Technologies",
      ],
      en: [
        "Master's program with a focus on AI in software engineering",
        "Alongside: working student at Wilo SE and building Bytelyn Technologies",
      ],
    },
  },
  {
    type: "job",
    title: { de: "Software Praktikum", en: "Software Internship (University Project)" },
    organization: "TU Dortmund",
    period: { de: "Feb 2026 – Apr 2026", en: "Feb 2026 – Apr 2026" },
    bullets: {
      de: [
        "Zwei funktionsfähige Spiele mit KI-Gegnern und Netzwerk-Multiplayer konzipiert und entwickelt",
        "Vollständiger Entwicklungszyklus: UML-Modellierung, Implementierung, Testing und Dokumentation",
        "Teamarbeit mit Git/GitLab: Branching, Merge Requests und Code Reviews",
      ],
      en: [
        "Designed and developed two working games with AI opponents and network multiplayer",
        "Full development cycle: UML modeling, implementation, testing and documentation",
        "Teamwork with Git/GitLab: branching, merge requests and code reviews",
      ],
    },
    tools: {
      de: ["Kotlin", "BGW Framework", "UML", "Git/GitLab", "JUnit 5"],
      en: ["Kotlin", "BGW Framework", "UML", "Git/GitLab", "JUnit 5"],
    },
  },
  {
    type: "education",
    title: { de: "Bachelor of Science – Informatik", en: "Bachelor of Science – Computer Science" },
    organization: "TU Dortmund",
    period: {
      de: "Oktober 2023 – September 2026 (Regelstudienzeit)",
      en: "October 2023 – September 2026 (standard program duration)",
    },
    bullets: {
      de: [
        "Abschluss in Regelstudienzeit",
        "Bachelorarbeit: Entwicklung und Evaluation eines graphbasierten Algorithmus zur automatischen Bestimmung von Deployment-Reihenfolgen in Microservice-Architekturen",
      ],
      en: [
        "Graduated within standard program duration",
        "Bachelor's thesis: development and evaluation of a graph-based algorithm for automatically determining deployment order in microservice architectures",
      ],
    },
  },
  {
    type: "job",
    title: { de: "Postbote (Nebenjob)", en: "Mail Carrier (Part-time)" },
    organization: "Deutsche Post AG",
    location: { de: "Stuttgart und Dortmund", en: "Stuttgart and Dortmund" },
    period: { de: "Juni 2023 – Oktober 2026", en: "June 2023 – October 2026" },
    bullets: {
      de: [
        "Nebenjob zur Finanzierung meines Studiums",
        "Zuverlässige Arbeit unter Zeitdruck, Teamarbeit und Kundenservice",
      ],
      en: [
        "Part-time job to finance my studies",
        "Reliable work under time pressure, teamwork and customer service",
      ],
    },
  },
  {
    type: "internship",
    title: { de: "Praktikant im Bereich Webentwicklung", en: "Web Development Intern" },
    organization: "Rafik Hariri University Hospital",
    location: { de: "Beirut, Libanon", en: "Beirut, Lebanon" },
    period: { de: "Januar 2022 – April 2022 (4 Monate)", en: "January 2022 – April 2022 (4 months)" },
    bullets: {
      de: ["Unterstützung der Back-End-Webentwicklung im Klinikumfeld"],
      en: ["Supported back-end web development in a hospital environment"],
    },
    tools: {
      de: ["SQL", "Java", "Back-End-Webentwicklung"],
      en: ["SQL", "Java", "Back-end Web Development"],
    },
  },
];

/* --------------------------------------------------------------- Projects */

export type Project = {
  title: Localized<string>;
  description: Localized<string>;
  highlights: Localized<string[]>;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** Shown as the large highlighted card at the top of the projects section. */
  featured?: boolean;
  /** Small label on featured cards, e.g. "Startup" or "Demo for Bytelyn". */
  label?: Localized<string>;
  /** Optional preview screenshot, e.g. `${BASE_PATH}/images/projects/lifedash.png`. */
  image?: string;
};

export const projects: Project[] = [
  {
    title: { de: "Bytelyn Technologies – Startup-Website", en: "Bytelyn Technologies – Startup Website" },
    label: { de: "Mein Startup", en: "My startup" },
    description: {
      de: "Die Website meines Startups: Sie erklärt kleinen Betrieben in einfacher Sprache, wie sie mit eigener Website, Online-Bestellung, Reservierung und KI ohne Plattform-Provision mehr Gäste gewinnen.",
      en: "The website of my startup: it explains to small businesses in plain language how their own website, online ordering, reservations and AI help them win more guests without platform commission.",
    },
    highlights: {
      de: [
        "Lösungen, Branchen, Pakete, Live-Demos und Ablauf klar strukturiert",
        "Integrierter KI-Chatassistent beantwortet Fragen von Interessenten",
        "Mehrsprachig (Deutsch, Englisch, Arabisch), DSGVO-konform, Hosting in der EU",
      ],
      en: [
        "Solutions, industries, packages, live demos and process clearly structured",
        "Built-in AI chat assistant answers prospects' questions",
        "Multilingual (German, English, Arabic), GDPR-compliant, hosted in the EU",
      ],
    },
    stack: ["Astro", "TypeScript", "Anthropic API", "SEO"],
    liveUrl: "https://bytelyntech.com",
    featured: true,
    image: `${BASE_PATH}/images/projects/bytelyn.webp`,
  },
  {
    title: { de: "Barbershop – Website & Online-Buchungssystem", en: "Barbershop – Website & Online Booking System" },
    label: { de: "Demo für Bytelyn", en: "Demo for Bytelyn" },
    description: {
      de: "Komplette Barbershop-Plattform: animierte Landingpage, Online-Terminbuchung mit Freigabe durch den Barber und Anzahlung, Kundenkonten mit Treueprogramm und Verwaltungsbereich. Als mandantenfähiges Template gebaut, das sich per Konfigurationsdatei für jeden Shop anpassen lässt.",
      en: "A complete barbershop platform: animated landing page, online booking with barber approval and a deposit, customer accounts with a loyalty programme and a staff area. Built as a multi-tenant template that one config file rebrands for any shop.",
    },
    highlights: {
      de: [
        "Zustandsautomat für den gesamten Buchungsablauf, Doppelbuchungen per PostgreSQL-Constraint ausgeschlossen",
        "Spring Security mit JWT und rotierenden Refresh-Tokens, Mail-Outbox, Rate Limits, DSGVO-Funktionen",
        "Unit-, Integrations- und Playwright-E2E-Tests, CI/CD mit Security-Scans",
        "Azure-Infrastruktur als Terraform: Container Apps, PostgreSQL Flexible Server, Key Vault",
      ],
      en: [
        "One state machine for the whole booking lifecycle, double bookings prevented by a PostgreSQL constraint",
        "Spring Security with JWT and rotating refresh tokens, mail outbox, rate limits, GDPR features",
        "Unit, integration and Playwright e2e tests, CI/CD with security scans",
        "Azure infrastructure as Terraform: Container Apps, PostgreSQL Flexible Server, Key Vault",
      ],
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Java 21", "Spring Boot", "PostgreSQL", "Docker", "Terraform", "Azure", "GitHub Actions", "Playwright"],
    liveUrl: "https://barbershop.elzein.dev",
    githubUrl: "https://github.com/Mohammad-El-Zein/barbershop-web",
    featured: true,
    image: `${BASE_PATH}/images/projects/barbershop.webp`,
  },
  {
    title: { de: "Flavorhaus – Full-Stack Restaurant Website", en: "Flavorhaus – Full-Stack Restaurant Website" },
    label: { de: "Demo für Bytelyn", en: "Demo for Bytelyn" },
    description: {
      de: "Bestellplattform für ein Restaurant: Gäste wählen Gerichte, bezahlen online und bestellen zur Lieferung. Ein KI-Assistent berechnet die Kalorien nach Portionsgröße.",
      en: "Ordering platform for a restaurant: guests pick dishes, pay online and order for delivery. An AI assistant calculates calories based on portion size.",
    },
    highlights: {
      de: [
        "Online-Bestellsystem mit Stripe-Zahlungsabwicklung",
        "KI-gestützte Kalorienberechnung nach Portionsgröße",
        "React-Frontend und Spring-Boot-REST-Backend mit MongoDB",
        "Getrenntes Deployment: Frontend auf Netlify, Backend auf Railway",
      ],
      en: [
        "Online ordering system with Stripe payment processing",
        "AI-powered calorie calculation by portion size",
        "React frontend and Spring Boot REST backend with MongoDB",
        "Separate deployments: frontend on Netlify, backend on Railway",
      ],
    },
    stack: ["React", "Spring Boot", "MongoDB", "Stripe", "OpenAI API", "Java", "JavaScript"],
    liveUrl: "https://flavorhaus.elzein.dev",
    githubUrl: "https://github.com/Mohammad-El-Zein/Food-delivery-web",
    featured: true,
    image: `${BASE_PATH}/images/projects/flavorhaus.webp`,
  },
  {
    title: { de: "LifeDash – KI-gestütztes Life Dashboard", en: "LifeDash – AI-Powered Life Dashboard" },
    description: {
      de: "Full-Stack-Plattform, die Finanzen, Ernährung, Fitness, Lernziele, Bewerbungen und Gewohnheiten in einer Anwendung vereint, mit KI-Schnellerfassung und Insights.",
      en: "A full-stack platform that brings finances, nutrition, fitness, learning goals, job applications and habits together in one app, with AI quick capture and insights.",
    },
    highlights: {
      de: [
        "FastAPI + PostgreSQL, Angular mit Tailwind CSS, KI über die Anthropic API",
        "Azure-Infrastruktur als Code: Container Apps, PostgreSQL, Blob Storage, Registry",
        "200+ automatisierte Tests, CI/CD mit GitHub Actions und Smoke-Tests",
      ],
      en: [
        "FastAPI + PostgreSQL, Angular with Tailwind CSS, AI via the Anthropic API",
        "Azure infrastructure as code: Container Apps, PostgreSQL, Blob Storage, Registry",
        "200+ automated tests, CI/CD with GitHub Actions and smoke tests",
      ],
    },
    stack: ["Python", "FastAPI", "Angular", "PostgreSQL", "Docker", "Azure", "Bicep", "Anthropic API"],
    liveUrl: "https://lifedash.elzein.dev",
    githubUrl: "https://github.com/Mohammad-El-Zein/lifedash",
    image: `${BASE_PATH}/images/projects/lifedash.webp`,
  },
  {
    title: { de: "Deployment Analyzer (Bachelorarbeit)", en: "Deployment Analyzer (Bachelor's Thesis)" },
    description: {
      de: "Java-Tool, das aus Docker-Compose- und Kubernetes-Dateien den Abhängigkeitsgraphen ableitet und eine teilweise parallelisierte Deployment-Reihenfolge berechnet.",
      en: "A Java tool that derives the dependency graph from Docker Compose and Kubernetes files and computes a partially parallel deployment order.",
    },
    highlights: {
      de: [
        "Fünf Graphalgorithmen implementiert und verglichen: Kahn, DFS, Tarjan, FAS, Level-BFS",
        "Zyklenerkennung und -auflösung",
        "Benchmarking mit JMH, validiert mit bis zu 2.000 Services",
      ],
      en: [
        "Implemented and compared five graph algorithms: Kahn, DFS, Tarjan, FAS, Level-BFS",
        "Cycle detection and resolution",
        "Benchmarked with JMH, validated with up to 2,000 services",
      ],
    },
    stack: ["Java 21", "Maven", "JMH", "Docker Compose", "Kubernetes"],
    githubUrl: "https://github.com/Mohammad-El-Zein/deployment-analyzer",
    image: `${BASE_PATH}/images/projects/deployment-analyzer.webp`,
  },
  {
    title: { de: "Blokus Brettspiel", en: "Blokus Board Game" },
    description: {
      de: "Digitale Umsetzung des Brettspiels Blokus für 2–4 Spieler mit KI-Gegnern und Netzwerk-Multiplayer.",
      en: "Digital implementation of the Blokus board game for 2–4 players with AI opponents and network multiplayer.",
    },
    highlights: {
      de: [
        "KI-Gegner mit eigener Spielstrategie, Modus Bot vs. Bot",
        "Online-Multiplayer, Undo/Redo sowie Speichern und Laden",
      ],
      en: [
        "AI opponents with their own strategy, bot vs. bot mode",
        "Online multiplayer, undo/redo and save/load",
      ],
    },
    stack: ["Kotlin", "BGW Framework", "JUnit 5"],
    githubUrl: "https://github.com/Mohammad-El-Zein/Blokus-Game",
    image: `${BASE_PATH}/images/projects/blokus.webp`,
  },
  {
    title: { de: "Schiebe-Poker Kartenspiel", en: "Schiebe-Poker Card Game" },
    description: {
      de: "Vollständiges Kartenspiel für 2–4 Spieler mit Standard-Poker-Wertung, entwickelt mit klarer Schichtenarchitektur.",
      en: "A complete card game for 2–4 players with standard poker scoring, built with a clean layered architecture.",
    },
    highlights: {
      de: [
        "Hotseat-Modus mit Privatsphäre-Screen und Abschluss-Ranking",
        "Saubere Architektur: Entity, Service (Spiellogik), GUI",
        "Unit-Tests mit JUnit 5",
      ],
      en: [
        "Hotseat mode with a privacy screen and a final ranking",
        "Clean architecture: entity, service (game logic), GUI",
        "Unit tests with JUnit 5",
      ],
    },
    stack: ["Kotlin", "Gradle", "BGW Framework", "JUnit 5"],
    githubUrl: "https://github.com/Mohammad-El-Zein/Schiebe-Poker-game",
    image: `${BASE_PATH}/images/projects/schiebe-poker.webp`,
  },
];

/* ----------------------------------------------------------------- Skills */

export type SkillGroup = {
  category: Localized<string>;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: { de: "Sprachen", en: "Languages" },
    items: ["Java", "Kotlin", "JavaScript", "TypeScript", "Python", "SQL", "C++", "HTML/CSS"],
  },
  {
    category: { de: "Frameworks", en: "Frameworks" },
    items: ["React", "Next.js", "Angular", "Spring Boot", "Spring Security", "FastAPI", "REST APIs", "Tailwind CSS"],
  },
  {
    category: { de: "Datenbanken", en: "Databases" },
    items: ["PostgreSQL", "MongoDB", "Flyway", "SQLAlchemy", "Alembic"],
  },
  {
    category: { de: "DevOps & Cloud", en: "DevOps & Cloud" },
    items: ["Microsoft Azure", "Docker", "Kubernetes", "Terraform", "Bicep", "GitHub Actions", "CI/CD", "Git", "Maven", "Gradle"],
  },
  {
    category: { de: "KI", en: "AI" },
    items: ["Anthropic API", "OpenAI API", "AI Agents", "AI Automation", "Claude Code", "GitHub Copilot", "Codex"],
  },
  {
    category: { de: "Engineering", en: "Engineering" },
    items: ["Algorithms & Data Structures", "Design Patterns", "UML/SysML", "Unit, Integration & E2E Testing", "Playwright", "Code Reviews", "Clean Code"],
  },
];

export const languages: { name: Localized<string>; level: Localized<string> }[] = [
  { name: { de: "Deutsch", en: "German" }, level: { de: "C1", en: "C1" } },
  { name: { de: "Englisch", en: "English" }, level: { de: "B2", en: "B2" } },
  { name: { de: "Arabisch", en: "Arabic" }, level: { de: "Muttersprache", en: "Native speaker" } },
  { name: { de: "Französisch", en: "French" }, level: { de: "B1", en: "B1" } },
];

export const certifications: { name: string; status: Localized<string> }[] = [
  { name: "Microsoft Azure Fundamentals (AZ-900)", status: { de: "Zertifiziert", en: "Certified" } },
  { name: "Microsoft Azure Administrator (AZ-104)", status: { de: "In Vorbereitung", en: "In progress" } },
];
