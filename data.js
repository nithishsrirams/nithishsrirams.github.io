// ============================================================
//  KNOWLEDGE BASE — edit this file to update what the bot knows.
//  Each topic has:
//    keywords : words/phrases that trigger it (phrases score higher)
//    answer   : HTML string shown in the chat
//    links    : buttons shown under the answer
//    followups: suggested next questions
// ============================================================

const PROFILE = {
  name: "Nithish Sriram Srinivasan",
  title: "Machine Learning Engineer",
  email: "anushsriram09@gmail.com",
  github: "https://github.com/nithishsrirams",
  linkedin: "https://www.linkedin.com/in/nithishsriram",
  resume: "assets/resume.pdf",
  // project repo links live in projects.js (PROJECTS[].repo)
};

const L = {
  github: { label: "GitHub", url: PROFILE.github, icon: "github" },
  linkedin: { label: "LinkedIn", url: PROFILE.linkedin, icon: "linkedin" },
  resume: { label: "Resume (PDF)", url: PROFILE.resume, icon: "file" },
  email: { label: "Email me", url: "mailto:" + PROFILE.email, icon: "mail" },
  // project links open the pop-up (summary → why → repo); edit projects in projects.js
  recovery: { label: "Recovery Engine · project", project: "recovery" },
  pQuantum: { label: "Quantum pipeline · project", project: "quantum" },
  pML: { label: "Recommender · project", project: "ml" },
  pDiffusion: { label: "Diffusion · quantum", project: "diffusion" },
  pDiffCV: { label: "Diffusion · computer vision", project: "diffusion-cv" },
  pDiffRacing: { label: "Diffusion · autonomous racing", project: "diffusion-racing" },
  pMatx: { label: "MatXtract · project", project: "matxtract" },
  pCompression: { label: "Neural Compression · project", project: "compression" },
  pCricket: { label: "IPL Cricket Analytics · project", project: "cricket" },
  iu: { label: "IU Data Science", url: "https://luddy.indiana.edu/academics/grad-programs/ms-data-science/index.html", icon: "link" },
  sastra: { label: "SASTRA University", url: "https://www.sastra.edu/", icon: "link" },
  p990: { label: "Project 990", url: "https://www.google.com/search?q=Project+990+Inc+Bloomington", icon: "link" },
  ibm: { label: "IBM", url: "https://www.ibm.com/", icon: "link" },
  watsonx: { label: "IBM watsonx.ai", url: "https://www.ibm.com/products/watsonx-ai", icon: "link" },
  awsCert: { label: "AWS Cloud Practitioner", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/", icon: "award" },
};

const TOPICS = [
  {
    id: "about",
    keywords: ["who are you", "about you", "about yourself", "introduce", "introduction", "yourself", "summary", "who is", "nithish", "background", "overview", "elevator pitch", "bio"],
    answer: `
      <p>I'm <b>Nithish Sriram Srinivasan</b>, a data scientist and ML engineer with <b>2+ years</b> building production data and ML pipelines. I make data trustworthy, then generate more of it with <b>diffusion models</b> across quantum, computer vision and autonomous racing.</p>
      <p>My focus areas:</p>
      <ul>
        <li><b>Data validation</b> and <b>ground-truth construction</b></li>
        <li><b>Synthetic data generation</b> (diffusion models)</li>
        <li><b>LLM evaluation</b>: LLM-as-judge and tool-use agents</li>
      </ul>
      <p>I mostly work in Python, UNIX and PySpark. I care about testing and code review, and I use agentic coding tools (Claude Code, Cursor) every day. I'm currently doing an M.S. in Data Science at Indiana University Bloomington.</p>`,
    links: [L.resume, L.linkedin, L.github],
    followups: ["What are you doing now?", "Tell me about your diffusion work", "What's your experience?"],
  },
  {
    id: "interests",
    keywords: ["interests", "interested", "interest", "domain", "domains", "passion", "passionate", "focus", "why quantum", "why medical", "quantum and medical", "quantum and medicine", "what drives you", "motivation"],
    answer: `
      <p>I work across four areas: <b>medical AI</b>, <b>quantum</b> data, <b>machine learning</b> and <b>diffusion models</b>. What connects them is <b>trustworthy data</b>.</p>
      <ul>
        <li><b>Quantum:</b> at Uncharted Lab I built ground-truth and synthetic data pipelines for graph datasets of quantum systems, and trained GNNs on them.</li>
        <li><b>Medical:</b> at IBM I handled Pfizer's clinical-trial data and fine-tuned and evaluated models for medical clients. Recovery Engine is a medical RAG system designed to never make up a drug name.</li>
      </ul>
      <p>In both fields, a wrong label or a hallucinated answer has real consequences. That's why I put validation, ground truth and evaluation first.</p>`,
    links: [L.recovery, L.pQuantum, L.pML, L.pDiffusion],
    followups: ["Tell me about your medical AI work", "Tell me about your diffusion work", "Tell me about your projects"],
  },
  {
    id: "medical",
    keywords: ["medical", "medicine", "healthcare", "health care", "health", "clinical", "clinical trial", "pharma", "pharmaceutical", "biomedical", "medical ai", "healthcare ai", "patients"],
    answer: `
      <p>My medical and healthcare AI work:</p>
      <ul>
        <li><b>Pfizer (via IBM):</b> production pipelines that onboard, normalize and validate <b>privacy-sensitive clinical-trial data</b>. Data prep time went down 60%.</li>
        <li><b>IBM watsonx.ai:</b> fine-tuned foundation models for medical clients and built the evaluation pipelines that scored them before delivery.</li>
        <li><b>Recovery Engine:</b> a medical RAG system with LLM-as-judge faithfulness scoring (78% → 92%) and an MCP agent that checks every drug name against trusted APIs.</li>
      </ul>`,
    links: [L.recovery, L.watsonx],
    followups: ["How does Recovery Engine work?", "What did you do at IBM?", "What did you do at Uncharted Lab?"],
  },
  {
    id: "diffusion",
    keywords: ["diffusion", "diffusion model", "diffusion models", "generative", "generative models", "synthetic", "synthetic data", "denoising", "generate data", "data augmentation", "computer vision", "vision", "image", "images", "autonomous racing", "racing", "autonomous", "self-driving", "driving"],
    answer: `
      <p>I've applied <b>diffusion models</b> in three domains:</p>
      <ul>
        <li><b>Quantum</b> (Uncharted Lab): conditional diffusion generated 1,000 synthetic samples per run, <b>80% valid</b>. I audited them with A/B tests and embedding scoring, and top-5 accuracy went from <b>64% to 83%</b>.</li>
        <li><b>Computer vision</b>: a diffusion project on visual data. The write-up is in progress.</li>
        <li><b>Autonomous racing</b>: a diffusion project on driving and racing data. The write-up is in progress.</li>
      </ul>
      <p>The common thread: generating data is easy, proving it helps is the real work.</p>`,
    links: [L.pDiffusion, L.pDiffCV, L.pDiffRacing],
    followups: ["What did you do at Uncharted Lab?", "What are you doing now?", "Tell me about your projects"],
  },
  {
    id: "now",
    keywords: ["now", "currently", "current", "these days", "right now", "at the moment", "working on", "today", "lately", "up to", "doing now", "what are you doing", "status", "present"],
    answer: `
      <p>Here's what I'm doing right now (Dec 2026):</p>
      <div class="timeline">
        <div><span class="t-date">Since Mar 2026</span><b>Data Scientist at Project 990</b>: data validation, anomaly detection and recommender evaluation in production.</div>
        <div><span class="t-date">Graduating May 2027</span><b>M.S. Data Science, IU Bloomington</b>: GPA 3.95.</div>
        <div><span class="t-date">Finished Nov 2026</span><b>Quantum data research internship</b> at Uncharted Lab.</div>
      </div>
      <p>I'm also looking for my next role in <b>Data Science or ML Engineering</b>.</p>`,
    links: [L.email, L.linkedin, L.resume],
    followups: ["Tell me about Project 990", "Tell me about your diffusion work", "How can I contact you?"],
  },
  {
    id: "matxtract",
    keywords: ["matxtract", "gpu", "cuda", "hpc project", "high performance computing", "benchmark", "benchmarking", "profiling", "nsight", "sparse", "rtx", "4050", "cusparse"],
    answer: `
      <p><b>MatXtract GPU Benchmarking</b> (IU High Performance Computing course): I benchmarked and profiled a CUDA sparse-matrix library on an RTX 4050 laptop GPU.</p>
      <ul>
        <li>10 SuiteSparse matrices × 3 modes (cruxBO, cruxML, cuSPARSE): 90 runs, 0 failures, 20 Nsight Systems traces.</li>
        <li>cruxML had the fastest mean runtime (<b>125.8 ms</b>). The optimized build's best speedup was <b>1.43×</b>.</li>
        <li>Key finding: fast-math helped compute-bound matrices but hurt memory-bound ones, so profiling should be per matrix.</li>
      </ul>`,
    links: [L.pMatx],
    followups: ["Tell me about your projects", "What are your skills?"],
  },
  {
    id: "compression",
    keywords: ["hackathon project", "compression", "neural compression", "huffman", "ocr", "dncnn", "denoising", "denoise", "hackathon", "vision creator", "vision-creator", "document", "psnr"],
    answer: `
      <p><b>Neural Compression Pipeline</b> (hackathon): noisy scanned image → median filter + DnCNN denoiser → OCR CNN → lossless adaptive Huffman compression, as two FastAPI microservices.</p>
      <ul>
        <li>OCR accuracy on salt-and-pepper noise: <b>95.5% → 99.1%</b> with denoising.</li>
        <li>Average PSNR <b>21.4 → 29.8 dB</b> (+8.4 dB).</li>
        <li>Lossless: <b>0 / 100</b> decompression failures.</li>
      </ul>`,
    links: [L.pCompression],
    followups: ["Tell me about your diffusion work", "Tell me about your projects"],
  },
  {
    id: "cricket",
    keywords: ["cricket", "ipl", "database project", "course project", "team project", "database systems", "mysql", "schema", "flask", "react", "dashboard", "sports"],
    answer: `
      <p><b>IPL Cricket Analytics</b> (team project, IU Database Systems, Spring 2026): a full-stack analytics platform for 12 IPL seasons.</p>
      <ul>
        <li>An 8-table MySQL schema in Third Normal Form, with constraints and triggers that reject bad data.</li>
        <li>A Flask + SQLAlchemy API with CTE and window-function analytics, such as salary vs. performance.</li>
        <li>A React + TypeScript dashboard.</li>
      </ul>`,
    links: [L.pCricket],
    followups: ["How do you approach data validation?", "Tell me about your projects"],
  },
  {
    id: "experience",
    keywords: ["experience", "work", "jobs", "career", "employment", "roles", "where have you worked", "companies", "history"],
    answer: `
      <p>Here's my work history:</p>
      <div class="timeline">
        <div><span class="t-date">Mar 2026 – Present</span><b>Data Scientist</b> · Project 990 Inc., Bloomington, IN</div>
        <div><span class="t-date">May 2026 – Nov 2026</span><b>Research Quantum Data Intern</b> · Uncharted Lab, Indiana University</div>
        <div><span class="t-date">Jan 2023 – Jul 2025</span><b>Data Engineer</b> · IBM (clients: Pfizer, Vision Service Plan), Hyderabad</div>
      </div>
      <p>Ask about any of them for details.</p>`,
    links: [L.resume, L.linkedin],
    followups: ["What did you do at IBM?", "Tell me about Project 990", "What did you do at Uncharted Lab?"],
  },
  {
    id: "p990",
    keywords: ["project 990", "990", "current job", "current role", "data scientist", "anomaly", "anomaly detection", "recommender", "precision@10", "precision", "delta lake", "ydata", "profiling" ],
    answer: `
      <p><b>Data Scientist</b> at <b>Project 990 Inc.</b> (Mar 2026 – Present). I started as a volunteer and was promoted.</p>
      <ul>
        <li>Built <b>automated data validation</b> covering null patterns, schema inconsistencies and missing records, using YData Profiling plus <b>LLM-assisted triage</b>. Root-cause analysis went from <b>days to hours</b>.</li>
        <li>Built an <b>anomaly detection</b> pipeline that monitors <b>130K+ records</b>. It cut false positives by <b>15%</b> and caught <b>15 critical cases</b> before they reached downstream users.</li>
        <li>Redesigned ingestion with <b>Delta Lake checkpointing</b> so loads are exactly-once and reproducible. That ended the duplicate and skipped records people used to reconcile by hand.</li>
        <li>Defined the evaluation metric (<b>precision@10</b>) for a recommender trained on <b>10M records</b> on Linux HPC, and iterated from a <b>0.42</b> baseline to <b>0.61</b>.</li>
      </ul>`,
    links: [L.pML, L.linkedin],
    followups: ["What did you do at Uncharted Lab?", "What did you do at IBM?", "How do you approach data validation?"],
  },
  {
    id: "uncharted",
    keywords: ["uncharted", "lab", "quantum", "research", "intern", "internship", "gnn", "graph neural", "ground truth", "ground-truth", "mae", "graph"],
    answer: `
      <p><b>Research Quantum Data Intern</b> at <b>Uncharted Lab, Indiana University</b> (May 2026 – Nov 2026).</p>
      <ul>
        <li><b>Ground truth:</b> built a graph-dataset pipeline that tripled the training data (<b>5K to 15K</b>). Automated validation across configurations, metadata and energy values brought failures down from <b>20% to 5%</b>.</li>
        <li><b>Synthetic data:</b> used conditional <b>diffusion models</b> to generate 1,000 samples per run, 80% of them valid. I audited the outputs with A/B tests and embedding scoring, which raised top-5 accuracy from <b>64% to 83%</b>.</li>
        <li><b>Modeling:</b> trained PyTorch <b>GNNs</b> and evaluated them on held-out data. MAE went from <b>0.31 to 0.12</b> and recall from <b>71% to 89%</b>.</li>
      </ul>`,
    links: [L.pQuantum, L.pDiffusion],
    followups: ["Tell me about Project 990", "Tell me about your diffusion work", "Tell me about your projects"],
  },
  {
    id: "ibm",
    keywords: ["ibm", "pfizer", "vision service plan", "vsp", "hyderabad", "data engineer", "migration", "db2", "snowflake", "aws glue", "glue", "etl", "clinical", "sap", "cost savings", "2.5m", "india", "watsonx", "fine-tune", "fine tuned", "fine-tuned", "foundation model"],
    answer: `
      <p><b>Data Engineer</b> at <b>IBM</b> in Hyderabad (Jan 2023 – Jul 2025). My clients were Pfizer and Vision Service Plan.</p>
      <ul>
        <li>Built production pipelines in Python, SQL and PySpark on AWS Glue and Snowflake to onboard, normalize and validate SAP BW, DB2 and <b>privacy-sensitive clinical-trial data</b> for Pfizer. Data prep time dropped by <b>60%</b>.</li>
        <li><b>Fine-tuned foundation models</b> on IBM watsonx.ai for medical clients, and built the evaluation pipelines that scored the models before client delivery.</li>
        <li>Worked with data scientists to put ML pipelines into production at <b>99% reliability</b>, containerized with Docker.</li>
        <li>Led the migration of <b>600+ tables</b> from DB2 to AWS and Snowflake. Redesigning <b>80+ ETL workflows</b> made queries <b>40% faster</b> and saved <b>$2.5M</b>.</li>
        <li>Was a <b>junior team lead</b>: ran code reviews and onboarded new engineers.</li>
        <li>Worked with pricing analysts, clinical technicians and product owners, and explained results and trade-offs to them.</li>
      </ul>`,
    links: [L.ibm, L.watsonx, L.linkedin],
    followups: ["Do you have leadership experience?", "What awards have you won?", "What are your data engineering skills?"],
  },
  {
    id: "projects",
    keywords: ["projects", "project", "built", "portfolio", "side project", "what have you built", "repos", "repositories", "code samples", "showcase", "work samples"],
    answer: `
      <p>Open any project for a full summary, graphs and why I built it. Most code is private, but the engineering projects have public repos.</p>
      <div class="card"><div class="card-title">Diffusion models across domains <span class="dom df">Diffusion</span></div>
        <p><b>Quantum</b> (80% valid samples, top-5 accuracy 64% → 83%), <b>computer vision</b> and <b>autonomous racing</b>.</p></div>
      <div class="card"><div class="card-title">Recovery Engine <span class="dom med">Medical</span></div>
        <p>A medical RAG system with LLM-as-judge scoring (faithfulness <b>78% → 92%</b>), MCP drug-name verification and a BERT router (<b>−35%</b> tokens).</p></div>
      <div class="card"><div class="card-title">Quantum Ground-Truth Pipeline <span class="dom q">Quantum</span></div>
        <p>Validated graph datasets (<b>5K → 15K</b>) and GNNs (MAE <b>0.31 → 0.12</b>).</p></div>
      <div class="card"><div class="card-title">Recommender &amp; Anomaly Detection <span class="dom ml">ML</span></div>
        <p>Production ML on 10M records: precision@10 <b>0.42 → 0.61</b>.</p></div>
      <div class="card"><div class="card-title">Engineering &amp; course projects <span class="dom ml">Public repos</span></div>
        <p><b>MatXtract</b> GPU benchmarking (1.43× best speedup), <b>Neural Compression</b> (99.1% OCR, +8.4 dB PSNR), and <b>IPL Cricket Analytics</b> (3NF MySQL + Flask + React).</p></div>`,
    links: [L.pDiffusion, L.pDiffCV, L.pDiffRacing, L.recovery, L.pQuantum, L.pML, L.pMatx, L.pCompression, L.pCricket],
    followups: ["Tell me about your diffusion work", "How does Recovery Engine work?", "What are you doing now?"],
  },
  {
    id: "recovery",
    keywords: ["recovery engine", "recovery", "rag", "retrieval", "medical rag", "mcp", "tool-use", "tool use", "agent", "agents", "langchain", "bert", "qwen", "qwen3", "router", "faithfulness", "drug", "how does it work"],
    answer: `
      <p><b>Recovery Engine</b> is a medical retrieval-augmented generation (RAG) system I built in Jun 2026.</p>
      <ul>
        <li><b>LLM-as-judge evaluation:</b> an evaluation step scores how faithful each answer is to the retrieved sources. I used it to push faithfulness from <b>78% to 92%</b>.</li>
        <li><b>Tool-use agent (MCP):</b> checks every retrieved drug name against trusted APIs, so the system doesn't make up medications.</li>
        <li><b>BERT router</b> (<b>0.91 F1</b>): sends easy queries away from the large model, which cut LLM token cost by <b>35%</b>.</li>
      </ul>
      <p>Stack: LangChain, Qwen3-14B, BERT, MCP.</p>`,
    links: [L.recovery],
    followups: ["How do you evaluate LLMs?", "What LLM tools do you know?", "What's your experience?"],
  },
  {
    id: "llmeval",
    keywords: ["evaluate llms", "llm evaluation", "evaluate", "evaluation", "llm-as-judge", "llm as judge", "judge", "eval", "evals", "benchmark", "metric", "metrics", "metric design", "agent evaluation"],
    answer: `
      <p>LLM and data evaluation is my core specialty. Some examples:</p>
      <ul>
        <li><b>LLM-as-judge</b> faithfulness scoring in Recovery Engine (78% → 92%).</li>
        <li><b>Evaluation pipelines</b> at IBM that scored fine-tuned watsonx.ai models before they went to medical clients.</li>
        <li><b>Metric design:</b> I defined precision@10 for a recommender at Project 990 (0.42 → 0.61).</li>
        <li><b>Output auditing</b> with A/B tests and embedding scoring for synthetic data at Uncharted Lab.</li>
      </ul>
      <p>My view: a model can only be as good as the metric and ground truth used to judge it, so I put those in place first.</p>`,
    links: [L.recovery, L.resume],
    followups: ["How does Recovery Engine work?", "How do you approach data validation?", "What are your skills?"],
  },
  {
    id: "validation",
    keywords: ["data validation", "validation", "data quality", "quality", "data cleaning", "schema", "root cause", "root-cause", "triage", "testing", "pytest"],
    answer: `
      <p>Data validation is something I've built in every role:</p>
      <ul>
        <li><b>Project 990:</b> automated checks for nulls, schema drift and missing records, plus LLM-assisted triage. Root-cause analysis went from days to hours.</li>
        <li><b>Uncharted Lab:</b> validation across configurations, metadata and energy values brought pipeline failures down from 20% to 5%.</li>
        <li><b>IBM:</b> onboarded and validated privacy-sensitive clinical-trial data for Pfizer.</li>
      </ul>
      <p>I write tests with <b>pytest</b> and run every change through code review.</p>`,
    links: [L.resume],
    followups: ["Tell me about Project 990", "How do you evaluate LLMs?", "What are your skills?"],
  },
  {
    id: "skills",
    keywords: ["skills", "skill", "tech stack", "stack", "technologies", "tools", "languages", "programming", "good at", "expertise", "proficient"],
    answer: `
      <div class="skills">
        <div><h4>ML Data & Evaluation</h4><p>Data ingestion & curation, data validation, ground-truth construction, synthetic data, LLM-as-judge, agent evaluation, metric design, statistics, A/B testing</p></div>
        <div><h4>LLMs & Agents</h4><p>Prompt engineering, RAG, tool-use agents (MCP), LangChain, BERT, Qwen3-14B, IBM watsonx.ai</p></div>
        <div><h4>Engineering</h4><p>Python, SQL, Java, UNIX/Linux HPC, pytest, Git, Docker, code review</p></div>
        <div><h4>Data Processing</h4><p>PySpark, Snowflake, AWS Glue, Delta Lake, FAISS, YData Profiling</p></div>
        <div><h4>Machine Learning</h4><p>PyTorch, GNNs, diffusion models, XGBoost, LightGBM</p></div>
        <div><h4>Agentic Coding</h4><p>Claude Code, Cursor</p></div>
      </div>`,
    links: [L.github, L.resume],
    followups: ["What LLM tools do you know?", "What ML frameworks do you use?", "What are your data engineering skills?"],
  },
  {
    id: "llmskills",
    keywords: ["llm tools", "llm", "llms", "genai", "generative ai", "gen ai", "prompt", "prompt engineering", "faiss", "vector", "embeddings", "claude", "cursor", "agentic"],
    answer: `
      <p><b>LLMs & agents:</b> prompt engineering, RAG, tool-use agents with <b>MCP</b>, LangChain, BERT, Qwen3-14B, IBM watsonx.ai and FAISS for vector search.</p>
      <p><b>Agentic coding:</b> I use Claude Code and Cursor every day.</p>
      <p>To see this in practice, ask about Recovery Engine.</p>`,
    links: [L.recovery],
    followups: ["How does Recovery Engine work?", "How do you evaluate LLMs?"],
  },
  {
    id: "mlskills",
    keywords: ["ml frameworks", "machine learning", "deep learning", "pytorch", "xgboost", "lightgbm", "models", "modeling", "neural", "ml"],
    answer: `
      <p><b>Machine learning:</b> PyTorch, GNNs, diffusion models, XGBoost, LightGBM.</p>
      <p>Recent results: GNNs at Uncharted Lab (MAE 0.31 → 0.12, recall 71% → 89%), conditional diffusion models for synthetic data, and a recommender trained on 10M records on Linux HPC.</p>`,
    links: [L.github],
    followups: ["What did you do at Uncharted Lab?", "Tell me about Project 990"],
  },
  {
    id: "deskills",
    keywords: ["data engineering", "pyspark", "spark", "sql", "aws", "cloud", "pipelines", "pipeline", "docker", "python", "java", "unix", "linux", "hpc"],
    answer: `
      <p><b>Data engineering:</b> Python, SQL, PySpark, Snowflake, AWS Glue, Delta Lake, Docker and UNIX/Linux HPC.</p>
      <p>At IBM I migrated <b>600+ tables</b> from DB2 to AWS and Snowflake, which saved $2.5M and made queries 40% faster. I'm also an AWS Certified Cloud Practitioner.</p>`,
    links: [L.awsCert, L.resume],
    followups: ["What did you do at IBM?", "What awards have you won?"],
  },
  {
    id: "education",
    keywords: ["education", "degree", "university", "college", "school", "study", "studying", "masters", "master's", "ms", "m.s.", "gpa", "indiana", "iu", "bloomington", "sastra", "btech", "b.tech", "bachelor", "graduate", "graduation", "student"],
    answer: `
      <div class="timeline">
        <div><span class="t-date">Expected May 2027</span><b>M.S. in Data Science</b> · Indiana University Bloomington · <b>GPA 3.95/4.00</b></div>
        <div><span class="t-date">May 2022</span><b>B.Tech. in Electrical and Electronics Engineering</b> · SASTRA University · GPA 3.2/4.0</div>
      </div>`,
    links: [L.iu, L.sastra],
    followups: ["What's your experience?", "Are you open to new roles?"],
  },
  {
    id: "awards",
    keywords: ["awards", "award", "certifications", "certification", "certified", "certificate", "achievements", "achievement", "recognition", "honors", "innoquest", "developer of the year"],
    answer: `
      <ul>
        <li><b>AWS Certified Cloud Practitioner</b></li>
        <li><b>Developer of the Year</b>, Consumer Products & Goods sector (IBM)</li>
        <li><b>Innoquest</b> runner-up</li>
      </ul>`,
    links: [L.awsCert, L.linkedin],
    followups: ["What did you do at IBM?", "Do you have leadership experience?"],
  },
  {
    id: "leadership",
    keywords: ["leadership experience", "leadership", "lead", "leader", "team", "teamwork", "mentor", "mentoring", "code review", "collaboration", "communication", "stakeholders", "soft skills"],
    answer: `
      <p>At IBM I was a <b>junior team lead</b>. I ran code reviews, onboarded new engineers to the team's pipeline standards, and <b>led the migration of 600+ tables</b>.</p>
      <p>I also worked directly with pricing analysts, clinical technicians and product owners, explaining results and trade-offs in plain terms. At Project 990 I started as a volunteer and was promoted to Data Scientist.</p>`,
    links: [L.linkedin],
    followups: ["What did you do at IBM?", "What awards have you won?"],
  },
  {
    id: "hire",
    keywords: ["hire", "hiring", "open to", "looking for", "available", "availability", "opportunities", "job search", "full-time", "full time", "relocate", "role", "why should", "fit"],
    answer: `
      <p>Yes, I'm open to <b>Data Science and Machine Learning Engineer</b> roles, especially ones involving quantum or medical data, data quality, evaluation or LLM systems. My M.S. finishes in <b>May 2027</b>.</p>
      <p>What I bring: production pipeline experience from IBM, recent research on ground-truth construction and synthetic data, and hands-on work in LLM evaluation.</p>`,
    links: [L.email, L.linkedin, L.resume],
    followups: ["How can I contact you?", "What's your experience?"],
  },
  {
    id: "contact",
    keywords: ["contact", "email", "reach", "reach out", "get in touch", "connect", "linkedin", "phone", "message", "talk"],
    answer: `
      <p>The quickest way to reach me is email: <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>.</p>
      <p>You can also connect with me on LinkedIn or see my code on GitHub.</p>`,
    links: [L.email, L.linkedin, L.github],
    followups: ["Can I see your resume?", "Are you open to new roles?"],
  },
  {
    id: "github",
    keywords: ["github", "code", "source", "source code", "repo", "repository"],
    answer: `<p>My code is on GitHub at <a href="${PROFILE.github}" target="_blank" rel="noopener">github.com/nithishsrirams</a>.</p>`,
    links: [L.github, L.recovery],
    followups: ["Tell me about your projects"],
  },
  {
    id: "resume",
    keywords: ["resume", "cv", "pdf", "download"],
    answer: `<p>My resume is linked below.</p>`,
    links: [L.resume],
    followups: ["What's your experience?", "How can I contact you?"],
  },
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "yo", "good morning", "good afternoon", "good evening", "sup", "hola"],
    answer: `<p>Hi! 👋 Ask me anything about Nithish: experience, projects, skills or how to get in touch.</p>`,
    links: [],
    followups: ["Who are you?", "Tell me about your projects", "What are your skills?"],
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "thx", "appreciate", "cool", "awesome", "great", "bye", "goodbye"],
    answer: `<p>Thanks for stopping by! If you'd like to talk, email is the best way to reach me.</p>`,
    links: [L.email, L.linkedin],
    followups: [],
  },
];

const FALLBACK = {
  answer: `<p>I don't have an answer for that yet. Try asking about my <b>experience</b>, <b>projects</b>, <b>skills</b>, <b>education</b> or how to <b>contact</b> me.</p>`,
  links: [L.email],
  followups: ["Who are you?", "Tell me about your projects", "What are your skills?", "How can I contact you?"],
};

const STARTERS = [
  "Who are you?",
  "What are you doing now?",
  "Tell me about your diffusion work",
  "Tell me about your projects",
  "What did you do at IBM?",
  "How can I contact you?",
];
