// Personal projects, from the LinkedIn Projects section.
// `featured` projects appear on the home page; all appear on /projects.
export type Project = {
  title: string;
  description: string;
  tags: string[];
  category: "AI" | "Lakehouse" | "Data engineering" | "Analytics";
  repo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Agentic AI Investment Research Assistant",
    description:
      "An agent that plans multi-step investment research, picks tools (market data, SQL, portfolio analytics, document retrieval), validates intermediate results and answers with guardrails, human approval points and full tracing.",
    tags: ["Agentic AI", "Tool calling", "RAG", "Python"],
    category: "AI",
    repo: "https://github.com/sanathpabba/agentic-ai-investment-research-assistant",
    featured: true,
  },
  {
    title: "Databricks Lakehouse for Portfolio & Market Analytics",
    description:
      "A Bronze/Silver/Gold lakehouse built with PySpark and Delta Lake that turns raw market and portfolio data into governed models for returns, volatility, drawdowns, benchmarks and sector allocation.",
    tags: ["Databricks", "Delta Lake", "PySpark", "Medallion"],
    category: "Lakehouse",
    featured: true,
  },
  {
    title: "MCP-Based Enterprise Data & Tool Integration",
    description:
      "Governed access to enterprise data and tools for AI assistants through the Model Context Protocol, with authorization kept separate from tool discovery.",
    tags: ["MCP", "AI governance", "Integration"],
    category: "AI",
    featured: true,
  },
  {
    title: "Enterprise RAG & Semantic Knowledge Platform",
    description:
      "Retrieval pipelines, vector search and grounding evaluation for answering questions over enterprise knowledge.",
    tags: ["RAG", "Vector search", "LLM evaluation"],
    category: "AI",
    featured: true,
  },
  {
    title: "Enterprise AI Governance & Evaluation Platform",
    description:
      "Responsible-AI controls and LLM evaluation, integrated with Unity Catalog for lineage and access.",
    tags: ["AI governance", "Unity Catalog", "MLflow"],
    category: "AI",
  },
  {
    title: "Multi-Agent Analytics & Decision Intelligence",
    description:
      "Specialised agents coordinated over governed data products to answer analytical questions end to end.",
    tags: ["Multi-agent", "Data products"],
    category: "AI",
  },
  {
    title: "Azure Investment Data Lake & Market Data Pipeline",
    description:
      "Raw, processed and curated zones on Azure Data Lake Storage, with parameterised Azure Data Factory pipelines for historical and incremental market data.",
    tags: ["Azure Data Factory", "ADLS", "Python", "SQL"],
    category: "Data engineering",
  },
  {
    title: "Stock Market ETL & Investment Screening Engine",
    description:
      "API ingestion with data-quality controls and a configurable equity screening engine.",
    tags: ["ETL", "Data quality", "Python"],
    category: "Data engineering",
  },
  {
    title: "Quant Strategy Backtesting & Risk Analytics",
    description:
      "Factor-based strategy backtesting with Sharpe ratio, drawdown and beta analysis.",
    tags: ["Python", "Risk analytics"],
    category: "Analytics",
  },
  {
    title: "Portfolio Analytics & Performance Dashboard",
    description:
      "Python, SQL and Power BI reporting on returns, allocation and drawdown.",
    tags: ["Power BI", "SQL", "Python"],
    category: "Analytics",
  },
  {
    title: "Healthcare Predictive Model on AWS Bedrock",
    description:
      "A proof of concept for chronic-disease risk prediction from health records, using AWS Bedrock, Lambda and S3.",
    tags: ["AWS Bedrock", "ML", "Lambda"],
    category: "AI",
  },
];
