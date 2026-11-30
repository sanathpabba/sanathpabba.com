// Work history shown as a timeline on the about page, newest first.
// Source: LinkedIn profile (Experience section).
export type Role = {
  title: string;
  start: string;
  end: string;
  note?: string;
};

export type Job = {
  company: string;
  location: string;
  current?: boolean;
  /** Kept for the record but not shown on the site. */
  hidden?: boolean;
  roles: Role[];
  highlights: string[];
};

export const experience: Job[] = [
  {
    company: "CIBC Capital Markets",
    location: "Toronto, Canada · Remote",
    current: true,
    roles: [
      { title: "Enterprise Data Architect", start: "Apr 2026", end: "Present" },
    ],
    highlights: [
      "Architecting the target-state Capital Markets data platform on Databricks, with a medallion design from landing through Gold and semantic layers.",
      "Designing Unity Catalog governance: RBAC, separation of duties, workload identities and controlled production access.",
      "Establishing enterprise data models, data quality, lineage and ownership, and preparing the platform for GenAI, RAG and agentic AI use cases.",
    ],
  },
  {
    company: "Pabba Group Ltd.",
    location: "Canada · Hybrid",
    current: true,
    roles: [
      {
        title: "Founder, Enterprise Data Architecture",
        start: "Jan 2025",
        end: "Present",
      },
    ],
    highlights: [
      "Data architecture and technology consulting for financial services: lakehouse strategy, governance, data products and AI-ready platforms.",
      "Mentoring professionals moving into data engineering and building a Toronto data engineering community.",
    ],
  },
  {
    company: "CPP Investments",
    location: "Toronto, Canada",
    roles: [
      {
        title: "Databricks SME & Data Platform Consultant",
        start: "Aug 2021",
        end: "Apr 2026",
      },
      {
        title: "Senior Data Engineer",
        start: "Aug 2021",
        end: "Apr 2026",
      },
    ],
    highlights: [
      "Led engineering for the migration of market data and investment applications from on-premises to AWS and Databricks.",
      "Built a scheduling framework for hundreds of Databricks workloads using AWS Lambda, Step Functions, SNS, SQS and Terraform.",
      "Onboarded financial and market data from Bloomberg, S&P, Barclays, Haver Analytics, Rimes and Murex, with governed access through AWS Lake Formation.",
    ],
  },
  {
    company: "REDspace",
    location: "Canada · Remote",
    roles: [
      { title: "Senior Data Engineer", start: "Mar 2021", end: "Aug 2021" },
    ],
    highlights: [
      "Databricks SME consolidating ViacomCBS and Pluto TV data into a unified analytics platform.",
      "Built Bronze/Silver/Gold PySpark pipelines for multi-terabyte advertising and transaction workloads.",
    ],
  },
  {
    company: "Pathway Communications",
    hidden: true,
    location: "Canada · Remote",
    roles: [
      {
        title: "IT Operations Analyst",
        start: "Aug 2020",
        end: "Mar 2021",
        note: "Client: Ontario Health",
      },
    ],
    highlights: [
      "Lead specialist in a high-volume service operations team, handling incident triage, escalation and quality reviews for healthcare services.",
    ],
  },
  {
    company: "Walmart Canada",
    hidden: true,
    location: "Ontario, Canada",
    roles: [
      {
        title: "Store Associate (part-time)",
        start: "Sep 2019",
        end: "Aug 2020",
      },
    ],
    highlights: [
      "Worked part-time while completing postgraduate studies in Project Management at Loyalist College.",
    ],
  },
  {
    company: "Infosys",
    location: "India",
    roles: [
      {
        title: "Data Architect",
        start: "Jul 2018",
        end: "Sep 2019",
        note: "Client: MetLife",
      },
      {
        title: "Lead Data Engineer",
        start: "Jan 2018",
        end: "Jul 2018",
        note: "Client: MassMutual",
      },
    ],
    highlights: [
      "MetLife: Spark batch and near-real-time processing for claims, policy and group benefits data.",
      "MassMutual: led ETL for the migration of more than 1 million life insurance and annuity policies, with reconciliation controls.",
      "Accelerate Q2 Winner and Q1 Runner-Up (2018).",
    ],
  },
  {
    company: "NTT DATA",
    location: "India",
    roles: [
      {
        title: "Senior Data Engineer",
        start: "Mar 2017",
        end: "Jan 2018",
        note: "Client: National Life Group",
      },
    ],
    highlights: [
      "Built automated nightly ETL pipelines with Sqoop, Hive and Hadoop for life insurance policy and claims data.",
    ],
  },
];
