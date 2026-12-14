// =========================================================
//  PROFILE DATA — the single source of truth.
//  The page (portfolio.js) and the chatbot (bot.js) both read
//  from this file and from projects.js, so they always agree.
//  Edit facts here, not in the chatbot.
// =========================================================

const PROFILE = {
  name: "Nithish Sriram Srinivasan",
  title: "Data Scientist / ML Engineer",
  location: "Bloomington, IN",
  years: "2+",
  email: "anushsriram09@gmail.com",
  github: "https://github.com/nithishsrirams",
  linkedin: "https://www.linkedin.com/in/nithishsriram",
  resume: "assets/resume.pdf",
  focus: ["data validation", "ground-truth construction", "synthetic data with diffusion models", "LLM evaluation"],
  lookingFor: "Data Science or ML Engineering roles, especially in data quality, evaluation and generative models",
};

const ROLES = [
  {
    id: "p990", current: true,
    title: "Data Scientist", org: "Project 990 Inc.", place: "Bloomington, IN", dates: "Mar 2026 – Present",
    note: "Promoted from volunteer.",
    aliases: ["project 990", "project990", "990", "current job", "current role", "current company", "current employer"],
    highlight: "data validation, anomaly detection and recommender evaluation in production",
    bullets: [
      "Built automated data validation (null patterns, schema inconsistencies, missing records) with YData Profiling and LLM-assisted triage, cutting root-cause analysis from <b>days to hours</b>.",
      "Built an anomaly detection pipeline monitoring <b>130K+ records</b>, cutting false positives by <b>15%</b> and catching <b>15 critical cases</b> before downstream use.",
      "Redesigned data ingestion with Delta Lake checkpointing for <b>exactly-once</b>, reproducible loads.",
      "Defined the evaluation metric (<b>precision@10</b>) for a recommender on <b>10M records</b> trained on Linux HPC, iterating from <b>0.42 to 0.61</b>.",
    ],
    tags: ["YData Profiling", "Delta Lake", "Linux HPC", "Metric Design", "Anomaly Detection", "LLM-assisted triage"],
    projects: ["ml"],
  },
  {
    id: "uncharted",
    title: "Research Quantum Data Intern", org: "Uncharted Lab, Indiana University", place: "Bloomington, IN", dates: "May 2026 – Nov 2026",
    aliases: ["uncharted", "uncharted lab", "internship", "intern", "research intern", "quantum lab", "research lab"],
    highlight: "ground truth, synthetic data with diffusion models, and GNNs for quantum systems",
    bullets: [
      "Constructed ground truth: a graph-dataset pipeline that tripled training data (<b>5K to 15K</b>), with automated validation cutting failures from <b>20% to 5%</b>.",
      "Built synthetic data generation with <b>conditional diffusion models</b> (1,000 samples per run, <b>80% valid</b>), auditing outputs with A/B tests and embedding scoring that lifted top-5 accuracy from <b>64% to 83%</b>.",
      "Trained PyTorch <b>GNNs</b> evaluated on held-out data, cutting MAE from <b>0.31 to 0.12</b> and raising recall from <b>71% to 89%</b>.",
    ],
    tags: ["PyTorch", "GNNs", "Diffusion Models", "A/B Testing", "Ground Truth"],
    projects: ["quantum", "diffusion"],
  },
  {
    id: "ibm",
    title: "Data Engineer", org: "IBM", place: "Hyderabad, India", dates: "Jan 2023 – Jul 2025", clients: "Pfizer, Vision Service Plan",
    aliases: ["ibm", "pfizer", "vision service plan", "vsp", "hyderabad", "watsonx", "previous job", "last job", "first job"],
    highlight: "production pipelines for clinical-trial data, model evaluation for medical clients, and a 600+ table cloud migration",
    bullets: [
      "Built production pipelines in Python, SQL and PySpark (AWS Glue, Snowflake) to onboard, normalize and validate SAP BW, DB2 and <b>privacy-sensitive clinical-trial data</b> for Pfizer, cutting data prep time by <b>60%</b>.",
      "Fine-tuned foundation models on <b>IBM watsonx.ai</b> for medical clients, building the evaluation pipelines that scored models before delivery.",
      "Productionized ML pipelines with data scientists at <b>99% reliability</b>, containerized with Docker.",
      "Led the migration of <b>600+ tables</b> from DB2 to AWS and Snowflake, redesigning 80+ ETL workflows for <b>40% faster queries</b> and <b>$2.5M</b> in cost savings.",
      "Served as <b>junior team lead</b>: ran code reviews and onboarded new engineers.",
      "Partnered with pricing analysts, clinical technicians and product owners, explaining results and trade-offs.",
    ],
    tags: ["Python", "SQL", "PySpark", "AWS Glue", "Snowflake", "watsonx.ai", "Docker"],
    projects: [],
  },
];

const EDUCATION = [
  { degree: "M.S. in Data Science", school: "Indiana University Bloomington", gpa: "3.95 / 4.00", dates: "Expected May 2027", current: true },
  { degree: "B.Tech. in Electrical and Electronics Engineering", school: "SASTRA University", gpa: "3.2 / 4.0", dates: "May 2022" },
];

const ACHIEVEMENTS = {
  certifications: [
    { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", aliases: ["aws certified", "aws certification", "cloud practitioner", "aws"] },
    { name: "SAP Certified Data Engineer", issuer: "SAP", aliases: ["sap certified", "sap certification", "sap data engineer", "sap"] },
  ],
  awards: [
    { name: "Innoquest", detail: "Winner, 2025", aliases: ["innoquest"] },
    { name: "Developer of the Year", detail: "Consumer Products & Goods sector, IBM", aliases: ["developer of the year"] },
  ],
};

// Graduate coursework at Indiana University (M.S. Data Science).
// "learned" is what the course covered; "used" links it to work on this site, where there is a clear link.
const COURSES = [
  { term: "Fall 2025", items: [
    { name: "Introduction to Statistics",
      learned: "The statistical methods a data scientist relies on: probability and distributions, sampling, estimation and confidence intervals, hypothesis testing, regression, and the design of experiments.",
      used: "A/B tests for synthetic data at Uncharted Lab; bootstrap confidence intervals in AlzhRAG." },
    { name: "Applied Machine Learning",
      learned: "The main families of machine learning models and where each one fits: linear and logistic regression, decision trees and ensembles such as random forests and gradient boosting, support vector machines, clustering and dimensionality reduction, with feature engineering, cross-validation and model evaluation on real datasets.",
      used: "Metric design and evaluation of the 10M-record recommender at Project 990." },
    { name: "Deep Learning Systems",
      learned: "How deep learning works underneath the frameworks: automatic differentiation, optimizers and training dynamics, CNNs, sequence models and transformers, and the systems side of training and serving models efficiently on GPUs.",
      used: "PyTorch GNNs and conditional diffusion models at Uncharted Lab." },
  ] },
  { term: "Spring 2026", items: [
    { name: "Computer Vision",
      learned: "How machines see: image formation and filtering, features and matching, camera geometry and stereo, segmentation and recognition, and deep learning for vision with CNNs.",
      used: "Image denoising and OCR in the Neural Compression pipeline; diffusion models for computer vision." },
    { name: "Applied Database Techniques",
      learned: "Relational modeling and normalization, SQL from joins to CTEs and window functions, constraints and triggers, indexing and query optimization, and transactions.",
      used: "IPL Cricket Analytics: a 3NF MySQL schema with constraints, triggers and window-function analytics." },
    { name: "High Performance Computing",
      learned: "Parallel programming and performance engineering: CPU and GPU architecture, CUDA, parallel patterns, the memory hierarchy, and how to profile and benchmark code properly.",
      used: "MatXtract: benchmarking and profiling a CUDA sparse-matrix library on an RTX 4050." },
  ] },
  { term: "Fall 2026", current: true, items: [
    { name: "Advanced Machine Learning for Computational Linguistics",
      learned: "Machine learning for language: word embeddings, sequence models, transformers and pretrained language models, fine-tuning, and how to evaluate NLP systems.",
      used: "LLM and RAG evaluation in AlzhRAG and Recovery Engine." },
    { name: "Human-Robot Interaction",
      learned: "How people and robots work together: perception and social signals, designing interactions, running user studies to evaluate them, and the ethics of autonomous systems.",
      used: "" },
  ] },
];

// Skills, each with the evidence of where it was used (shown in the page's skill explorer and used by the chatbot).
const SKILL_GROUPS = [
  ["ML Data & Evaluation", [
    ["Data Validation", [["IPL Cricket Analytics", "CHECK constraints and triggers that reject invalid rows at insert time."], ["Project 990", "Automated checks for nulls, schema drift and missing records. Root cause went from days to hours."], ["Uncharted Lab", "Validated configurations, metadata and energy values. Failures 20% → 5%."], ["IBM · Pfizer", "Validated privacy-sensitive clinical-trial data."]]],
    ["Ground-Truth Construction", [["Uncharted Lab", "Graph-dataset pipeline that tripled training data, 5K → 15K."]]],
    ["Synthetic Data", [["Uncharted Lab", "Conditional diffusion: 1,000 samples per run, 80% valid."]]],
    ["Anomaly Detection", [["Project 990", "130K+ records monitored: −15% false positives, 15 critical cases caught."]]],
    ["LLM-as-Judge", [["Recovery Engine", "Faithfulness scoring that took a medical RAG from 78% to 92%."], ["AlzhRAG", "LLM-judged correctness and citation faithfulness over 141 questions."]]],
    ["Metric Design", [["Project 990", "Defined precision@10 for a 10M-record recommender: 0.42 → 0.61."]]],
    ["A/B Testing", [["Uncharted Lab", "Audited synthetic data with A/B tests and embedding scores. Top-5 accuracy 64% → 83%."]]],
  ]],
  ["Generative & ML", [
    ["Diffusion Models", [["Quantum · Uncharted Lab", "Conditional diffusion for synthetic quantum data."], ["Computer Vision", "Diffusion project (write-up in progress)."], ["Autonomous Racing", "Diffusion project (write-up in progress)."]]],
    ["PyTorch", [["Uncharted Lab", "Trained GNNs: MAE 0.31 → 0.12, recall 71% → 89%."], ["Neural Compression", "DnCNN denoiser + OCR CNN: 99.1% accuracy on noisy digits."]]],
    ["CNNs · Image Denoising", [["Neural Compression", "17-layer DnCNN + median filter: PSNR 21.4 → 29.8 dB."]]],
    ["Vision Transformers", [["FreshQ", "SigLIP zero-shot label suggestions, few-shot learning from confirmed captures, and a ViT fine-tuning script."]]],
    ["GNNs", [["Uncharted Lab", "Graph neural networks on quantum graph datasets, evaluated on held-out data."]]],
    ["XGBoost", []], ["LightGBM", []],
  ]],
  ["LLMs & Agents", [
    ["RAG", [["AlzhRAG", "Ontology-guided hybrid RAG over 69,521 passages from 2023 Alzheimer's papers."], ["Recovery Engine", "Retrieval pipeline over trusted medical sources (LangChain)."]]],
    ["Knowledge Graphs · Ontologies", [["AlzhRAG", "Entity linking to ~32K concepts and information-content-weighted graph expansion."]]],
    ["MedCPT · FAISS", [["AlzhRAG", "MedCPT dense retrieval and cross-encoder reranking on a FAISS index."]]],
    ["Tool-Use Agents (MCP)", [["Recovery Engine", "Agent that verifies every retrieved drug name against trusted APIs."], ["AlzhRAG", "Web-search MCP tool used when answer confidence is low."]]],
    ["BERT", [["Recovery Engine", "Query router: 0.91 F1, −35% LLM tokens."]]],
    ["Qwen (3-14B, 2.5-7B)", [["Recovery Engine", "Answer generation with Qwen3-14B."], ["AlzhRAG", "Cited answers with Qwen2.5-7B via Ollama."]]],
    ["IBM watsonx.ai", [["IBM", "Fine-tuned foundation models for medical clients and built their evaluation pipelines."]]],
    ["LangChain", [["Recovery Engine", "RAG orchestration."]]],
    ["Prompt Engineering", []],
  ]],
  ["Data Engineering", [
    ["PySpark · SQL", [["IBM", "Production pipelines on AWS Glue and Snowflake. −60% data prep time."]]],
    ["Snowflake · AWS", [["IBM", "Migrated 600+ tables from DB2: 40% faster queries, $2.5M saved."]]],
    ["Delta Lake", [["Project 990", "Checkpointing for exactly-once, reproducible loads."]]],
    ["YData Profiling", [["Project 990", "Automated data validation and profiling."]]],
    ["Docker", [["IBM", "Containerized ML pipelines running at 99% reliability."], ["Neural Compression", "docker-compose for the two FastAPI services."]]],
    ["MySQL · Schema Design", [["IPL Cricket Analytics", "8-table 3NF schema for 12 IPL seasons, with CTE and window-function analytics."]]],
    ["SQLite", [["FreshQ", "Local inventory and event log."]]],
    ["CUDA · GPU Profiling", [["MatXtract", "Benchmarked 10 sparse matrices × 3 modes on an RTX 4050, with 20 Nsight Systems traces."]]],
    ["FastAPI · Flask", [["Neural Compression", "OCR and compression microservices."], ["IPL Cricket Analytics", "Flask REST API with SQLAlchemy."]]],
    ["React · TypeScript", [["IPL Cricket Analytics", "Analytics dashboard with Vite and Tailwind."]]],
    ["Linux HPC", [["Project 990", "Trained a recommender on 10M records."]]],
    ["Java", []],
  ]],
  ["Ways of working", [
    ["Code Review", [["IBM", "Ran code reviews and onboarded engineers as a junior team lead."]]],
    ["Stakeholder Communication", [["IBM", "Explained results and trade-offs to pricing analysts, clinical technicians and product owners."]]],
    ["Claude Code · Cursor", [["Daily", "Agentic coding tools I use every day."]]],
  ]],
];

// Cross-cutting themes: the chatbot uses these to answer questions like
// "what's your experience with LLMs?" by pulling every relevant item together.
const THEMES = [
  { id: "llm", title: "LLMs, RAG and LLM evaluation",
    keywords: ["llm", "llms", "large language model", "language model", "genai", "gen ai", "generative ai", "gpt", "rag", "retrieval", "retrieval augmented", "prompt", "prompt engineering", "agent", "agents", "agentic", "langchain", "chatbot", "nlp", "llm evaluation", "llm-as-judge", "llm as judge", "evals", "hallucination"],
    items: [
      ["project:alzhrag", "Ontology-guided RAG with MedCPT, a 32K-concept knowledge graph and Qwen2.5-7B. Judged correct 70.6% → 79.1%, citation faithfulness 98.2%."],
      ["project:recovery", "Medical RAG with LLM-as-judge faithfulness scoring (78% → 92%), an MCP drug-verification agent and a BERT router (−35% tokens)."],
      ["role:ibm", "Fine-tuned foundation models on IBM watsonx.ai for medical clients and built the evaluation pipelines that scored them."],
      ["role:p990", "LLM-assisted triage inside automated data validation."],
      ["note", "Uses agentic coding tools (Claude Code, Cursor) daily."],
    ] },
  { id: "medical", title: "Medical and healthcare AI",
    keywords: ["medical", "medicine", "healthcare", "health care", "health", "clinical", "clinical trial", "pharma", "pharmaceutical", "biomedical", "patients", "hospital", "disease", "alzheimer", "drug"],
    items: [
      ["role:ibm", "Pipelines for Pfizer's privacy-sensitive clinical-trial data (−60% prep time), and fine-tuned, evaluated models for medical clients on watsonx.ai."],
      ["project:alzhrag", "Cited question answering over 2023 Alzheimer's research papers with a biomedical knowledge graph."],
      ["project:recovery", "Medical RAG that verifies every drug name and scores answer faithfulness (78% → 92%)."],
    ] },
  { id: "validation", title: "Data validation and ground truth",
    keywords: ["data validation", "validation", "data quality", "quality", "ground truth", "ground-truth", "data cleaning", "cleaning", "clean data", "schema", "root cause", "anomaly", "anomalies", "data integrity"],
    items: [
      ["role:p990", "Automated validation with YData Profiling and LLM-assisted triage: root cause in hours, not days. Anomaly detection on 130K+ records."],
      ["role:uncharted", "Graph-dataset pipeline with automated validation: 5K → 15K samples, failures 20% → 5%."],
      ["role:ibm", "Onboarded, normalized and validated Pfizer clinical-trial data."],
      ["project:cricket", "Database constraints and triggers that reject invalid rows at insert time."],
    ] },
  { id: "diffusion", title: "Diffusion models and synthetic data",
    keywords: ["diffusion", "diffusion model", "diffusion models", "generative model", "generative models", "synthetic", "synthetic data", "denoising diffusion", "data augmentation", "generate data"],
    items: [
      ["project:diffusion", "Conditional diffusion for quantum data: 1,000 samples per run, 80% valid; the audit lifted top-5 accuracy 64% → 83%."],
      ["project:diffusion-cv", "Diffusion models for computer vision (write-up in progress)."],
      ["project:diffusion-racing", "Diffusion models for autonomous racing (write-up in progress)."],
    ] },
  { id: "cv", title: "Computer vision",
    keywords: ["computer vision", "vision", "image", "images", "cnn", "cnns", "ocr", "camera", "object detection", "vit", "vision transformer", "denoise", "denoising"],
    items: [
      ["project:compression", "DnCNN denoising + OCR CNN: 99.1% accuracy on noisy documents, +8.4 dB PSNR."],
      ["project:freshq", "Motion-triggered fridge camera with vision-transformer label suggestions and few-shot learning."],
      ["project:diffusion-cv", "Diffusion models for computer vision (write-up in progress)."],
    ] },
  { id: "dataeng", title: "Data engineering and cloud",
    keywords: ["data engineering", "data engineer", "pipeline", "pipelines", "etl", "elt", "spark", "pyspark", "warehouse", "data warehouse", "cloud", "aws", "snowflake", "glue", "migration", "big data", "sql", "database", "databases", "tech stack for data"],
    items: [
      ["role:ibm", "Production pipelines in Python, SQL and PySpark on AWS Glue and Snowflake; led a 600+ table migration from DB2 (40% faster queries, $2.5M saved)."],
      ["role:p990", "Delta Lake checkpointing for exactly-once, reproducible loads."],
      ["project:cricket", "A normalized 8-table MySQL schema with a Flask API."],
      ["cert", "AWS Certified Cloud Practitioner and SAP Certified Data Engineer."],
    ] },
  { id: "hpc", title: "GPU and high-performance computing",
    keywords: ["gpu", "cuda", "hpc", "high performance", "high-performance", "parallel", "nsight", "profiling", "performance tuning", "benchmark", "benchmarking"],
    items: [
      ["project:matxtract", "Benchmarked and profiled a CUDA sparse-matrix library on an RTX 4050: 90 runs, 20 Nsight traces, best speedup 1.43×."],
      ["role:p990", "Trained a recommender on 10M records on Linux HPC."],
    ] },
  { id: "quantum", title: "Quantum data research",
    keywords: ["quantum", "physics", "molecule", "molecules", "molecular", "energy values", "graph neural", "gnn", "gnns", "research"],
    items: [
      ["role:uncharted", "Research internship on ground truth, synthetic data and GNNs for quantum systems."],
      ["project:quantum", "Graph-dataset pipeline (5K → 15K) and GNNs (MAE 0.31 → 0.12, recall 71% → 89%)."],
      ["project:diffusion", "Conditional diffusion for synthetic quantum data (top-5 accuracy 64% → 83%)."],
    ] },
  { id: "leadership", title: "Leadership and teamwork",
    keywords: ["leadership", "lead", "leader", "led", "team", "teamwork", "mentor", "mentoring", "manage", "management", "collaborate", "collaboration", "communication", "stakeholder", "stakeholders", "soft skills"],
    items: [
      ["role:ibm", "Junior team lead: ran code reviews, onboarded engineers, and led the 600+ table migration. Explained results and trade-offs to analysts, clinicians and product owners."],
      ["role:p990", "Joined Project 990 as a volunteer and was promoted to Data Scientist."],
      ["project:cricket", "Built IPL Cricket Analytics as a three-person team."],
      ["award", "Developer of the Year (IBM) and Innoquest Winner 2025."],
    ] },
];
