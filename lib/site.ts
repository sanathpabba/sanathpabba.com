import { mainUrl, subUrl } from "./subdomains";

export const site = {
  url: "https://sanathpabba.com",
  name: "Sanath Pabba",
  title: "Sanath Pabba · Enterprise Data Architect",
  description:
    "Enterprise Data Architect in Toronto. Databricks, lakehouse architecture, data governance and AI-ready data.",
  role: "Enterprise Data Architect",
  location: "Toronto, Canada",
  locale: "en-CA",
};

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/sanathpabba/" },
  { name: "GitHub", href: "https://github.com/sanathpabba" },
] as const;

export const nav = [
  { label: "About", href: mainUrl("/about") },
  { label: "Projects", href: mainUrl("/projects") },
  { label: "Blog", href: subUrl("blog") },
];

// Headline numbers on the home page. All taken from the LinkedIn profile.
export const stats = [
  { value: "9+", label: "Years building enterprise data platforms" },
  {
    value: "1M+",
    label: "Insurance policies migrated with full reconciliation",
  },
  {
    value: "100s",
    label: "Databricks workloads orchestrated at CPP Investments",
  },
  { value: "5", label: "Databricks credentials, incl. Platform Architect" },
];

// Employers and clients shown under the home page hero.
export const organisations = [
  "CIBC Capital Markets",
  "CPP Investments",
  "MetLife",
  "MassMutual",
  "Infosys",
];

// What I bring as a data leader (home page + about page).
export const leadership = [
  {
    title: "Data strategy & target-state architecture",
    body: "Translating business priorities into a platform roadmap: lakehouse design, medallion layers and reusable enterprise data products.",
  },
  {
    title: "Governance by design",
    body: "Quality, lineage, ownership, access control and auditability built into the platform, not bolted on, with Unity Catalog as the control plane.",
  },
  {
    title: "AI readiness",
    body: "Semantic layers, governed metadata and secure consumption patterns that let GenAI, RAG and agentic AI use enterprise data safely.",
  },
  {
    title: "Teams & talent",
    body: "Architecture reviews, engineering standards and cross-functional alignment, plus mentoring engineers into data careers.",
  },
];

export const focusAreas = [
  {
    title: "Lakehouse architecture",
    items: ["Databricks", "Delta Lake", "Medallion design", "Unity Catalog"],
  },
  {
    title: "Data engineering",
    items: ["PySpark", "SQL", "Python", "Airflow", "AWS", "Azure", "Terraform"],
  },
  {
    title: "Governance",
    items: [
      "Data quality",
      "Lineage",
      "Metadata",
      "Access control",
      "Data products",
      "Data contracts",
    ],
  },
  {
    title: "AI-ready data",
    items: [
      "Semantic layers",
      "RAG",
      "Agentic AI",
      "MCP",
      "LLM evaluation",
      "MLflow",
    ],
  },
];

export const education = [
  {
    degree: "MBA, Business Analytics",
    detail: "Data Governance and Leadership · in progress",
    school: "Birla Institute of Technology and Science (BITS), Pilani",
  },
  {
    degree: "Postgraduate Certificate, Project Management",
    detail: "GPA 3.8/4.0",
    school: "Loyalist College",
  },
  {
    degree: "Advanced Diploma, AI & Machine Learning",
    detail: "2019",
    school: "IIIT Hyderabad",
  },
  {
    degree: "Post Graduate Diploma, Big Data Analytics",
    school: "C-DAC",
  },
  {
    degree: "B.Tech, Electronics & Communication Engineering",
    school: "Jawaharlal Nehru Technological University",
  },
];

export const certifications = [
  {
    name: "AWS Databricks Platform Architect",
    issuer: "Databricks",
    year: 2025,
  },
  {
    name: "Azure Databricks Platform Architect",
    issuer: "Databricks",
    year: 2025,
  },
  { name: "Generative AI Fundamentals", issuer: "Databricks", year: 2025 },
  {
    name: "Databricks Platform Administration",
    issuer: "Databricks",
    year: 2025,
  },
  {
    name: "SQL Analytics and BI on Databricks",
    issuer: "Databricks",
    year: 2025,
  },
  { name: "Azure AI Fundamentals", issuer: "Microsoft", year: 2021 },
  { name: "Airflow Fundamentals", issuer: "Apache Airflow", year: 2021 },
  {
    name: "Advanced Certification in AI & Machine Learning",
    issuer: "IIIT Hyderabad",
    year: 2019,
  },
  {
    name: "Designing and Implementing Big Data Analytics Solutions",
    issuer: "C-DAC",
    year: 2015,
  },
];

export const awards = [
  {
    name: "Accelerate Q2 Winner",
    issuer: "Infosys",
    year: 2018,
    detail: "Internal audit portals migration",
  },
  {
    name: "Accelerate Q1 Runner-Up",
    issuer: "Infosys",
    year: 2018,
    detail: "Automation scripts",
  },
  { name: "Kaizen Award", issuer: "Honeywell", year: 2016 },
];

export const volunteering = [
  {
    role: "Volunteer mentor",
    org: "Data engineering, cloud and career development",
    detail:
      "Helping people build learning plans, prepare for interviews and move into data roles.",
  },
  {
    role: "Volunteer",
    org: "Indian Red Cross Society",
    detail: "2015 – 2019",
  },
];
