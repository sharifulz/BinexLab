/* Replace the sample entries with BinexLab's real products and founder details.
 * All website/demo URLs are optional until supplied. Use full https:// URLs. */
window.BINEXLAB = {
  company: {
    email: "", // e.g. hello@yourdomain.com
    location: "", // Optional office location
    social: [] // e.g. { label: "LinkedIn", url: "https://..." }
  },
  products: [
    { id: "commerce-studio", name: "Commerce Studio", category: "E-commerce", description: "A simpler way to launch, manage, and grow an online storefront from one workspace.", initials: "CS", theme: "commerce", image: "", imageAlt: "", website: "", demo: "", sample: true, features: ["Storefront management", "Product catalog", "Order workspace"] },
    { id: "flowdesk", name: "FlowDesk", category: "Business operations", description: "An organized workspace for managing everyday business tasks, processes, and teams.", initials: "FD", theme: "workflow", image: "", imageAlt: "", website: "", demo: "", sample: true, features: ["Process tracking", "Team collaboration", "Task overview"] },
    { id: "insight-hub", name: "Insight Hub", category: "Analytics", description: "Clear, actionable views of business data to help teams make more informed decisions.", initials: "IH", theme: "insight", image: "", imageAlt: "", website: "", demo: "", sample: true, features: ["Business dashboards", "Reporting", "Performance overview"] }
  ],
  values: [
    { icon: "◎", title: "Purpose-driven products", description: "We start with the problem, not the technology, and focus on creating practical value." },
    { icon: "◇", title: "Thoughtful design", description: "Clear interfaces and simple experiences are fundamental to everything we build." },
    { icon: "↗", title: "Engineered for growth", description: "We care about maintainability, performance, and foundations that can evolve." },
    { icon: "⊕", title: "One connected team", description: "Our four co-founders bring a shared approach to product creation and improvement." }
  ],
  founders: [
    {
      id: "ariful-islam-khokon",
      name: "Ariful Islam Khokon",
      role: "Co-founder",
      profession: "Senior Software Engineer",
      photo: "assets/images/Ariful_Islam_Khokon.jpeg",
      bio: "Software engineer and team lead specializing in scalable enterprise systems, distributed architecture, and API-driven products.",
      years: "7+ years of experience",
      specialties: ["Software Architecture", "Java & Spring Boot", "Distributed Systems"],
      summary: "Ariful is a senior software engineer and collaborative team lead with experience building scalable enterprise and microservices-based platforms. His work spans legacy modernization, API-driven architecture, performance optimization, and reusable engineering solutions. He brings a practical, maintainable approach to building software and delivering meaningful product features.",
      skills: ["Java", "Spring Boot", "Grails", "Angular", "Microservices", "Event-driven architecture", "Domain-driven design", "REST APIs", "PostgreSQL", "Redis", "RabbitMQ", "Kafka", "Docker", "Keycloak"],
      experience: [
        { title: "Senior Software Engineer (Small Team Lead)", company: "BRAC IT", period: "Apr 2022 – Present", description: "Modernized enterprise ERP architecture, led application delivery, improved API performance, and built reusable storage and caching solutions." },
        { title: "Programmer (API Team Lead)", company: "CTrends Software & Services Limited", period: "Dec 2019 – Apr 2022", description: "Developed microservices APIs, shared libraries, enterprise business solutions, and map-based survey and planning tools." },
        { title: "Programmer and Analyst", company: "ODDUU Limited", period: "Sep 2018 – Nov 2019", description: "Worked in research and development, building web-based and client-monitoring applications for virtual desktop infrastructure." }
      ],
      highlights: ["Led end-to-end delivery of inventory and billing applications, with company recognition.", "Optimized high-volume API workloads and built a caching automation framework.", "Developed reusable engineering libraries that improved delivery efficiency."],
      education: ["M.Sc. in Mathematics — Govt. Titumir College (Dhaka University)", "Postgraduate Diploma in Software Engineering (J2EE) — IsDB-BISEW", "B.Sc. in Mathematics — Govt. Titumir College (National University)"],
      certifications: ["Oracle Certified Associate, Java SE 8 Programmer", "Introduction to Software Architecture — BRAC IT Academy"],
      linkedin: "https://www.linkedin.com/in/ariful-islam-khokon-b8231bab/"
    },
    {
      id: "md-shariful-islam",
      name: "Md. Shariful Islam",
      role: "Co-founder",
      profession: "Deputy Vice President · Java Backend Developer",
      photo: "assets/images/MD SHARIFUL_ISLAM.png",
      bio: "Experienced backend developer focused on secure, high-performance Java and microservices solutions for enterprise financial systems.",
      years: "7+ years of experience",
      specialties: ["Backend Engineering", "Microservices", "Financial Systems"],
      summary: "Shariful is an experienced Java backend developer with expertise in scalable, secure, high-performance enterprise systems. His background includes core insurance, financial applications, agent banking, enterprise software and system integrations. He emphasizes clean architecture, system optimization, reliable delivery, and collaborative problem-solving.",
      skills: ["Java", "Spring Boot", "Spring Cloud", "Microservices", "REST APIs", "OAuth 2.0 / SSO", "Resilience4j", "Redis", "PostgreSQL", "Oracle", "Kafka", "RabbitMQ", "Docker", "Jenkins", "GitHub Actions"],
      experience: [
        { title: "Deputy Vice President (Backend Developer – Java)", company: "Green Delta Insurance Company Limited", period: "Sep 2021 – Present", description: "Develops core insurance software, including underwriting, accounts, reinsurance, authentication and middleware integrations." },
        { title: "Senior Programmer", company: "CTrends Software & Services Ltd.", period: "1 year 10 months", description: "Worked on enterprise business and agent banking solutions, CRM, transaction modules, GIS and survey APIs." },
        { title: "Junior Software Developer", company: "naztech Inc", period: "10 months", description: "Developed web-scraping solutions and contributed to ERPNext attendance and HR modules." }
      ],
      highlights: ["Experience with enterprise insurance, accounts and financial-system modules.", "Builds microservices using Spring Cloud, API gateways, resilience patterns and messaging.", "Experience integrating enterprise applications and developing secure backend services."],
      education: ["M.Sc. in Computer Science — Jahangirnagar University", "B.Sc. (Hons) in Mathematics — Govt. Titumir College (University of Dhaka)"],
      certifications: ["Advanced Certificate for Management Professionals (ACMP 4.0) — IBA, University of Dhaka", "IT Passport Exam — Bangladesh IT Engineers Examination Center (ITEE)", "Enterprise System Analysis & Design (J2EE) — IsDB-BISEW", "Cisco Certified Network Associate Routing and Switching — CSL Training"],
      linkedin: "https://linkedin.com/in/shaarifulz",
      github: "https://github.com/Sharifulz"
    },
    {
      id: "zakaria-ahmmed",
      name: "Zakaria Ahmmed",
      role: "Co-founder",
      profession: "Senior Software Engineer",
      department: "Software Engineering",
      photo: "assets/images/Zakaria Ahmmed.jpeg",
      bio: "Senior software engineer focused on scalable enterprise applications, software architecture, and API-driven solutions.",
      specialties: ["Software Architecture", "Java & Spring Boot", "Distributed Systems"],
      summary: "Zakaria is a senior software engineer in the Software Engineering department and a co-founder of BinexLab. His professional focus is on designing scalable, maintainable enterprise applications, building API-driven solutions, and applying modern software engineering practices to deliver reliable digital products.",
      focusAreas: ["Enterprise application development and scalable software architecture.", "API design, service integration, and microservices-based solutions.", "Maintainable code, system performance, and collaborative product delivery."],
      skills: ["Java", "Spring Boot", "REST APIs", "Microservices", "Software Architecture", "Enterprise Application Development", "Database Design", "Distributed Systems"]
    },
    { id: "co-founder-04", name: "Co-founder 04", role: "Co-founder", profession: "Profile coming soon", photo: "", bio: "Professional background and areas of expertise will be added here.", years: "", specialties: [], pending: true }
  ]
};
