export const profile = {
  name: "Mohamed Eddinari",
  role: "Développeur Web Full Stack",
  subtitle: "Étudiant en Systèmes Informatiques et Réseaux",
  school: "FST Guéliz – Université Cadi Ayyad, Marrakech",
  location: "Marrakech, Maroc",
  available: "Disponible pour stage PFE dès le 10/04/2026",
  email: "m.eddinari5197@uca.ac.ma",
  phone: "+212 6 02 38 76 64",
  linkedin: "https://www.linkedin.com/in/mohamed-eddinari-84138938b",
  github: "https://github.com/mohamed31123",
  about:
    "Étudiant passionné en 3ᵉ année Systèmes Informatiques et Réseaux à la FST Guéliz. " +
    "Je construis des applications web robustes avec une approche full stack — du design " +
    "d'interfaces modernes côté frontend à l'architecture de systèmes performants côté backend. " +
    "Je cherche un stage de fin d'études pour contribuer à des projets concrets et évoluer " +
    "dans un environnement professionnel stimulant.",
  photo: "/assets/photo.jpg",
}

export const skills = [
  {
    category: "Langages",
    items: ["JavaScript", "PHP", "Java", "HTML5", "CSS3", "SQL"],
  },
  {
    category: "Frameworks & Libs",
    items: ["Laravel", "Spring Boot", "JEE", "React", "Bootstrap"],
  },
  {
    category: "Bases de données",
    items: ["MySQL", "SQL Server", "JPA / Hibernate", "H2"],
  },
  {
    category: "Outils & DevOps",
    items: ["Git", "GitHub", "VS Code", "IntelliJ", "Maven", "XAMPP"],
  },
  {
    category: "Méthodes",
    items: ["Scrum / Agile", "UML", "Architecture MVC", "REST API"],
  },
]

export const projects = [
  {
    title: "Blog Collaboratif",
    tech: "Laravel · PHP · MySQL",
    period: "2025",
    description:
      "Application web complète de blog avec authentification sécurisée, gestion des articles et système de commentaires.",
    bullets: [
      "Authentification et gestion des sessions utilisateurs avec middleware",
      "CRUD complet : articles, commentaires, catégories",
      "Architecture MVC stricte avec routage Laravel",
    ],
    tags: ["Laravel", "PHP", "MySQL", "MVC"],
    github: "https://github.com/mohamed31123",
  },
  {
    title: "Système de Réservation de Salles",
    tech: "Java · JPA / Hibernate · Maven",
    period: "2025",
    description:
      "Application de gestion et réservation de salles avec architecture 4 couches, ORM avancé et recherche multi-critères.",
    bullets: [
      "Architecture 4 couches : repository, service, model, app — séparation stricte des responsabilités",
      "Mapping objet-relationnel avec annotations JPA, relations complexes et Criteria API",
      "Recherche de disponibilité, filtres multi-critères et pagination",
      "Persistance H2 en mémoire avec transactions gérées manuellement",
    ],
    tags: ["Java", "JPA", "Hibernate", "Maven", "H2"],
    github: "https://github.com/mohamed31123",
  },
  {
    title: "Site Web Vitrine",
    tech: "HTML · CSS · Bootstrap",
    period: "2024",
    description:
      "Site responsive multi-pages orienté ergonomie et expérience utilisateur, optimisé pour tous les écrans.",
    bullets: [
      "Design responsive mobile-first avec Bootstrap 5",
      "Optimisation de l'ergonomie et de l'interface utilisateur",
    ],
    tags: ["HTML5", "CSS3", "Bootstrap", "Responsive"],
    github: "https://github.com/mohamed31123",
  },
]

export const education = [
  {
    degree: "Licence en Informatique",
    field: "Systèmes Informatiques et Réseaux",
    school: "FST Guéliz – Université Cadi Ayyad",
    location: "Marrakech",
    period: "2025 – En cours",
    status: "current",
    courses: [
      "Programmation Orientée Objet",
      "Développement Web",
      "Bases de données & UML",
      "Réseaux Informatiques",
      "Architecture Logicielle",
    ],
  },
  {
    degree: "DEUG MIPC",
    field: "Mathématiques, Informatique, Physique, Chimie",
    school: "FST Guéliz – Université Cadi Ayyad",
    location: "Marrakech",
    period: "2023 – 2025",
    status: "done",
    courses: [],
  },
]

export const certifications = [
  {
    title: "Hibernate & JPA Certification",
    issuer: "MLIA Edu",
    date: "2026",
    skills: ["JPA", "Hibernate", "ORM", "Java"],
    url: "https://drive.google.com/file/d/1lSGzZzJXa0MDXYzj4aW98nuII0gRYIk7/view?usp=sharing",
    status: "active",
  },
]

export const languages = [
  { name: "Arabe", level: "Langue maternelle", type: "native" },
  { name: "Français", level: "Bon niveau", type: "good" },
  { name: "Anglais", level: "Bon niveau", type: "good" },
]

export const qualities = [
  "Esprit d'équipe",
  "Autonomie",
  "Motivation",
  "Apprentissage rapide",
  "Curieux & créatif",
  "Orienté solutions",
]
