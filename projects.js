// =========================================================
//  PROJECTS + PROJECT POP-UP
//  Edit the PROJECTS list to change what the pop-up shows.
//  repo: GitHub URL, or null to keep the code private. Private
//  projects get a "Private repository" screen that offers a
//  walkthrough by email (privateNote explains why, optional).
//  Used by index.html and chat.html: call openProject("recovery").
// =========================================================

const GITHUB_PROFILE = "https://github.com/nithishsrirams";
const CONTACT_EMAIL = "anushsriram09@gmail.com";

const PROJECTS = [
  {
    id: "recovery",
    aliases: ["recovery engine", "recovery", "medicalengine", "medical engine", "medical rag", "drug verification"],
    charts: [
      { type: "ba", title: "Before → after", unit: "%", rows: [["Answer faithfulness", 78, 92, 100], ["LLM token cost (relative)", 100, 65, 100, true]] },
      { type: "bars", title: "BERT router quality", unit: "", max: 1, rows: [["Router F1", 0.91]] },
    ],
    domain: "Medical",
    color: "#3dffc5",
    title: "Recovery Engine",
    tagline: "A medical RAG system that checks its own answers",
    context: "Personal project · Jun 2026",
    repo: null, // private by choice
    privateNote: "",
    summary: {
      overview: "A retrieval-augmented question-answering system for medical questions. Evaluation is built into the pipeline instead of added at the end: every answer is scored for faithfulness, and every drug name is verified before the user sees it.",
      problem: "Medical LLM answers have to stay faithful to their sources. A made-up drug name is a safety problem, not a typo. Running a large model on every query is also expensive.",
      approach: [
        ["BERT router", "classifies incoming queries (0.91 F1) so the large model is only used when needed"],
        ["Retriever", "LangChain RAG over trusted medical sources"],
        ["Qwen3-14B", "generates the answer from the retrieved context"],
        ["MCP tool-use agent", "verifies every retrieved drug name against trusted APIs"],
        ["LLM-as-judge", "scores each answer's faithfulness to its sources"],
      ],
      results: [
        ["Answer faithfulness", "78%", "92%"],
        ["LLM token cost", "", "−35%"],
        ["Router F1", "", "0.91"],
      ],
      stack: ["LLM Evaluation", "RAG", "MCP", "LangChain", "BERT", "Qwen3-14B"],
    },
    why: {
      lead: "In medicine, a fluent answer that's wrong is worse than no answer.",
      points: [
        ["Trust over fluency", "I wanted a system that can show its answers are grounded, not one that only sounds confident."],
        ["Evaluation as a component", "At IBM I built the evaluation pipelines that scored fine-tuned models for medical clients. Here, evaluation runs on every answer instead of once before delivery."],
        ["Cost-aware by design", "Routing easy queries away from the large model made the system cheaper to run without lowering answer quality."],
      ],
    },
  },
  {
    id: "quantum",
    aliases: ["quantum pipeline", "ground truth pipeline", "ground-truth pipeline", "graph dataset", "gnn project"],
    charts: [
      { type: "ba", title: "Dataset: before → after", rows: [["Training samples (K)", 5, 15, 16, false, "K"], ["Pipeline failures (%)", 20, 5, 25, true, "%"]] },
      { type: "ba", title: "GNN on held-out data", rows: [["MAE", 0.31, 0.12, 0.35, true, ""], ["Recall (%)", 71, 89, 100, false, "%"]] },
    ],
    domain: "Quantum",
    color: "#9d7bff",
    title: "Quantum Ground-Truth Pipeline",
    tagline: "Validated graph datasets and GNNs for quantum systems",
    context: "Research · Uncharted Lab, Indiana University · 2026",
    repo: null, // private: research code
    privateNote: " because it's part of my research at Uncharted Lab",
    summary: {
      overview: "A pipeline that turns quantum-system configurations into a clean, validated graph dataset, and the PyTorch graph neural networks trained on it.",
      problem: "The training set was small (about 5K samples), and about 1 in 5 generated entries failed because of bad configurations, metadata or energy values.",
      approach: [
        ["Graph-dataset builder", "converts each configuration into a graph sample"],
        ["Automated validation", "checks configurations, metadata and energy values before anything enters the training set"],
        ["GNN training", "PyTorch GNNs evaluated on held-out data"],
      ],
      results: [
        ["Training samples", "5K", "15K"],
        ["Pipeline failures", "20%", "5%"],
        ["GNN MAE", "0.31", "0.12"],
        ["GNN recall", "71%", "89%"],
      ],
      stack: ["Python", "PyTorch", "GNNs", "Data Validation"],
    },
    why: {
      lead: "Ground truth sets the ceiling for every model trained on it.",
      points: [
        ["Expensive data", "Quantum data costs a lot to produce, so every invalid sample is wasted compute and a corrupted label."],
        ["Fix data before models", "Tripling the clean data did more for the GNN than any architecture change would have."],
        ["Trustworthy evaluation", "Held-out evaluation means the MAE and recall numbers measure real generalization."],
      ],
    },
  },
  {
    id: "ml",
    aliases: ["recommender", "recommendation system", "anomaly detection", "project 990 ml", "precision@10"],
    charts: [
      { type: "ba", title: "Recommender · precision@10", rows: [["Precision@10", 0.42, 0.61, 1, false, ""]] },
      { type: "ba", title: "Anomaly detection", rows: [["False positives (relative)", 100, 85, 100, true, "%"]] },
    ],
    domain: "Machine Learning",
    color: "#2de2ff",
    title: "Recommender & Anomaly Detection at Scale",
    tagline: "Production ML on 10M records",
    context: "Work · Project 990 Inc. · Mar 2026 – Present",
    repo: null, // private: company work
    privateNote: " because it's production work at Project 990",
    summary: {
      overview: "Production ML at Project 990: a recommender trained on 10M records on Linux HPC, plus an anomaly detection and validation layer that keeps the data feeding it reliable.",
      problem: "There was no agreed way to measure whether the recommender was improving. Bad records were also reaching downstream users, and finding the root cause took days.",
      approach: [
        ["Metric design", "defined precision@10 as the evaluation metric, then iterated against it"],
        ["Anomaly detection", "monitors 130K+ records before they're used downstream"],
        ["Automated validation", "YData Profiling for nulls, schema and missing records, plus LLM-assisted triage"],
        ["Reliable ingestion", "Delta Lake checkpointing for exactly-once, reproducible loads"],
      ],
      results: [
        ["Precision@10", "0.42", "0.61"],
        ["False positives", "", "−15%"],
        ["Root-cause analysis", "days", "hours"],
        ["Critical cases caught", "", "15"],
      ],
      stack: ["Python", "Delta Lake", "YData Profiling", "Linux HPC", "Metric Design"],
    },
    why: {
      lead: "Choosing the metric is the most important modeling decision.",
      points: [
        ["Define 'better' first", "Without precision@10, every change to the recommender was a matter of opinion."],
        ["Data reliability is model reliability", "A good model fed duplicate or skipped records still gives bad recommendations."],
        ["Days to hours", "Faster root-cause analysis means problems get fixed instead of worked around."],
      ],
    },
  },
  {
    id: "diffusion",
    aliases: ["quantum diffusion", "conditional diffusion", "synthetic quantum data"],
    charts: [
      { type: "ba", title: "Audit result", rows: [["Top-5 accuracy (%)", 64, 83, 100, false, "%"]] },
      { type: "bars", title: "Valid samples per run", unit: "%", max: 100, rows: [["Valid", 80], ["Rejected", 20]] },
    ],
    domain: "Diffusion · Quantum",
    color: "#9d7bff",
    title: "Conditional Diffusion for Quantum Data",
    tagline: "Generating and auditing synthetic samples of quantum systems",
    context: "Research · Uncharted Lab, Indiana University · 2026",
    repo: null, // private: research code
    privateNote: " because it's part of my research at Uncharted Lab",
    summary: {
      overview: "Conditional diffusion models that generate synthetic samples to expand scarce scientific training data, plus an audit step that proves the samples help.",
      problem: "Real samples are scarce and expensive. Synthetic data only helps if you can show it's valid and actually improves downstream models.",
      approach: [
        ["Conditional diffusion", "generates 1,000 samples per run, conditioned on target properties"],
        ["Validity filter", "rejects physically invalid samples"],
        ["Audit", "A/B tests and embedding scoring compare models trained with and without the synthetic data"],
      ],
      results: [
        ["Valid samples per run", "", "80%"],
        ["Top-5 accuracy", "64%", "83%"],
      ],
      stack: ["PyTorch", "Diffusion Models", "A/B Testing", "Embeddings"],
    },
    why: {
      lead: "Synthetic data is only as good as the audit behind it.",
      points: [
        ["Scarcity is the norm", "In science and medicine, real data is limited, expensive or private."],
        ["Generate, then prove", "The A/B audit is what turns generated samples into evidence: top-5 accuracy went from 64% to 83%."],
        ["Bridges both domains", "The same generate-then-audit approach carries over to privacy-sensitive medical data."],
      ],
    },
  },
  // ---- Projects from public GitHub repos (images downloaded into assets/projects/) ----
  {
    id: "matxtract",
    highlight: "best speedup 1.43×, 90 runs, 0 failures",
    aliases: ["matxtract", "gpu benchmarking", "benchmark-testing-of-4050", "rtx 4050", "cuda benchmark", "hpc project", "sparse matrix"],
    domain: "HPC · GPU",
    color: "#2de2ff",
    title: "MatXtract GPU Benchmarking",
    tagline: "Benchmarking and profiling a CUDA sparse-matrix library on an RTX 4050",
    context: "Course project · IU High Performance Computing (E517)",
    repo: "https://github.com/nithishsrirams/BenchMark-Testing-of-4050",
    summary: {
      overview: "A full benchmarking and profiling pipeline for MatXtract, a CUDA sparse-matrix extraction library, on an NVIDIA RTX 4050 laptop GPU. Ten real SuiteSparse matrices, three execution modes, a baseline vs. an sm_89-optimized build, and Nsight Systems traces for every run.",
      problem: "Does a blanket compiler optimization (fast-math, -O3, SM89 targeting) actually speed up sparse workloads, and how do custom kernels compare to NVIDIA's cuSPARSE?",
      approach: [
        ["Benchmark harness", "1 warm-up + 3 timed runs × 10 matrices × 3 modes = 90 rows, 0 failed runs"],
        ["Two builds", "unprofiled baseline vs. optimized (--use_fast_math, -O3, line-info)"],
        ["Profiling", "20 Nsight Systems traces (cruxBO + cruxML for every matrix)"],
        ["Analysis", "speedup per matrix-mode pair, plus heuristic bottleneck classification"],
      ],
      results: [
        ["Fastest mean mode", "", "cruxML · 125.8 ms"],
        ["Strongest speedup", "", "1.43× (west0479)"],
        ["Optimized faster in", "", "11 / 20 cases"],
      ],
      stack: ["CUDA", "C++", "CMake", "Nsight Systems", "Python", "SuiteSparse"],
    },
    gallery: [
      { src: "assets/projects/matxtract/baseline.png", caption: "Baseline runtime per matrix across cruxBO, cruxML and cuSPARSE" },
      { src: "assets/projects/matxtract/cruxBO.png", caption: "cruxBO: baseline vs. optimized build" },
      { src: "assets/projects/matxtract/cruxML.png", caption: "cruxML: baseline vs. optimized build" },
    ],
    charts: [
      { type: "bars", title: "Mean runtime by mode (ms, lower is better)", unit: " ms", max: 140, lowerBetter: true, rows: [["cruxBO", 133.028], ["cruxML", 125.81], ["cuSPARSE", 127.29]] },
      { type: "bars", title: "Optimized build vs. baseline (20 cases)", unit: "", max: 20, rows: [["Faster", 11], ["Regressed", 9]] },
    ],
    why: {
      lead: "One optimization flag doesn't fit every matrix.",
      points: [
        ["Measure, don't assume", "Fast-math helped compute-bound, irregular matrices like west0479 (1.43×) but slowed memory-bound, regular-grid ones like poisson3Da."],
        ["Profile per workload", "Those regressions are why per-matrix profiling beats a blanket optimization strategy."],
        ["Reproducible pipeline", "Scripts for download, benchmarking, tracing, comparison and plotting, so every number can be regenerated."],
      ],
    },
  },
  {
    id: "compression",
    aliases: ["neural compression", "vision-creator", "vision creator", "hackathon project", "ocr pipeline", "dncnn"],
    domain: "Computer Vision · Hackathon",
    color: "#ff4fd8",
    title: "Neural Compression Pipeline",
    tagline: "Noisy document image → denoising + OCR → lossless compression",
    context: "Hackathon project",
    repo: "https://github.com/nithishsrirams/Vision-Creator",
    summary: {
      overview: "An end-to-end document digitization pipeline built as two FastAPI microservices. A noisy scanned image is denoised and read by a CNN, and the text is compressed losslessly with adaptive Huffman coding.",
      problem: "Scanned documents arrive with salt-and-pepper and Gaussian noise that breaks OCR, and the extracted text still needs to be stored compactly without losing a single character.",
      approach: [
        ["Median filter", "removes salt-and-pepper spikes (+6.5 dB PSNR)"],
        ["DnCNN", "17-layer residual CNN that predicts and subtracts the noise map (+1.9 dB more)"],
        ["OCRNet", "two-block CNN digit classifier trained with noise augmentation"],
        ["Adaptive Huffman (FGK)", "lossless compression in pure Python, decoded and verified on every run"],
      ],
      results: [
        ["OCR accuracy (S&P noise)", "95.5%", "99.10%"],
        ["Average PSNR", "21.4 dB", "29.8 dB"],
        ["Lossless failures", "", "0 / 100 runs"],
      ],
      stack: ["PyTorch", "DnCNN", "CNN", "FastAPI", "Docker", "Huffman coding"],
    },
    gallery: [
      { src: "assets/projects/compression/noisy.png", caption: "Noisy scanned document from the training set" },
      { src: "assets/projects/compression/clean_va.png", caption: "Clean document from the validation set" },
      { src: "assets/projects/compression/benchmark.png", caption: "Pipeline latency benchmark: per-stage p50 / p95 / p99 and end-to-end latency per image" },
    ],
    charts: [
      { type: "bars", title: "OCR accuracy on salt-and-pepper noise (%)", unit: "%", min: 94, max: 100, rows: [["No denoiser", 95.5], ["+ Median", 98.5], ["+ Median + DnCNN", 99.1]] },
      { type: "bars", title: "Average PSNR through the pipeline (dB)", unit: " dB", max: 32, rows: [["Raw noisy input", 21.4], ["After median", 27.9], ["After median + DnCNN", 29.8]] },
    ],
    why: {
      lead: "Clean the data first, and the model downstream gets easy.",
      points: [
        ["Classical + learned", "A cheap median filter does most of the denoising; the DnCNN adds the last gain that pushes OCR to 99.1%."],
        ["Measured at every stage", "PSNR and accuracy are tracked after each step, so each component earns its place."],
        ["Provably lossless", "Every compressed output is decoded and checked against the original: 0 failures in 100 runs."],
      ],
    },
  },
  {
    id: "cricket",
    highlight: "8-table 3NF schema covering 12 seasons",
    aliases: ["ipl", "cricket", "cricket analytics", "database project", "ipl analytics"],
    domain: "Data Engineering · Analytics",
    color: "#3dffc5",
    title: "IPL Cricket Analytics",
    tagline: "A normalized MySQL database, Flask API and React dashboard for 12 IPL seasons",
    context: "Team project · IU Database Systems, Spring 2026 · with Tarun Malepati and Aditya Hiraman Gaidhani",
    repo: "https://github.com/nithishsrirams/Cricket_Analytics",
    summary: {
      overview: "A full-stack analytics platform for the Indian Premier League: a relational database in Third Normal Form covering 12 seasons (2008–2019), a Flask REST API, and a React + TypeScript dashboard.",
      problem: "Raw cricket data from Cricsheet and Kaggle needs a clean, constrained schema before you can trust questions like 'which players give the best value for their salary?'",
      approach: [
        ["3NF schema", "8 tables linked by foreign keys: seasons, venues, teams, players, matches, contracts, batting and bowling stats"],
        ["Constraints + triggers", "CHECK constraints on roles and stats, and triggers that stop a team playing itself"],
        ["Analytics API", "Flask + SQLAlchemy endpoints using CTEs and window functions (top batsmen, value players)"],
        ["Dashboard", "React, TypeScript, Vite and Tailwind views for every table plus analytics"],
      ],
      results: [
        ["Seasons covered", "", "12"],
        ["Tables (3NF)", "", "8"],
        ["Analytics endpoints", "", "5"],
      ],
      stack: ["MySQL", "SQL", "Flask", "SQLAlchemy", "React", "TypeScript"],
    },
    charts: [
      { type: "bars", title: "Rows per table", unit: "", max: 300, rows: [["batting_stats", 300], ["bowling_stats", 183], ["contracts", 141], ["players", 75], ["matches", 63], ["seasons", 12], ["venues", 11], ["teams", 10]] },
    ],
    why: {
      lead: "Good analytics starts with a schema that refuses bad data.",
      points: [
        ["Validation in the database", "Constraints and triggers catch invalid rows at insert time instead of in the dashboard."],
        ["Questions worth asking", "Window-function queries like salary vs. performance turn raw stats into decisions."],
        ["End to end", "From schema to API to UI, built as a team."],
      ],
    },
  },
  // ---- Featured repositories ----
  {
    id: "alzhrag",
    aliases: ["alzhrag", "alzh rag", "alzheimer", "alzheimers", "alzheimer's", "ontorag", "knowledge graph rag", "kg rag", "medcpt", "ontology rag"],
    domain: "Medical AI · RAG · Knowledge Graph",
    color: "#3dffc5",
    title: "AlzhRAG: Ontology-Guided RAG for Alzheimer's Research",
    tagline: "Answers about Alzheimer's disease from 2023 research papers, with every claim cited",
    context: "Course project · ontology-guided retrieval-augmented generation",
    repo: "https://github.com/nithishsrirams/AlzhRag_FullPipeline",
    demo: "https://nithishsrirams.github.io/alzhrag/",
    summary: {
      overview: "An end-to-end RAG system over 2023 Alzheimer's disease papers from PubMed Central (69,521 passages). It combines MedCPT dense retrieval with a knowledge graph of about 32,000 concepts, and a local LLM (Qwen2.5-7B) answers with a citation on every sentence: [S#] for passages and [K#] for knowledge-graph facts.",
      problem: "Dense retrieval alone struggles with structural questions such as 'what subtypes of X are described?' or 'what does Y contribute to?', and medical answers need to be traceable to their sources.",
      approach: [
        ["Hierarchical chunking", "Results sections split into ~350-token chunks, each linked to its section and paper"],
        ["MedCPT + FAISS", "dense retrieval with MedCPT encoders, then cross-encoder reranking"],
        ["Ontology layer", "entity linking to ~32K concepts and information-content-weighted graph expansion"],
        ["Fusion + generation", "reciprocal rank fusion of passages and KG facts; Qwen2.5-7B via Ollama writes the cited answer"],
        ["Confidence + web search", "a calibrated confidence score; low-confidence answers trigger a web-search MCP tool"],
      ],
      results: [
        ["Judged correct (141 questions)", "70.6%", "79.1%"],
        ["Exact answers", "50.5%", "77.8%"],
        ["Citation faithfulness", "93.6%", "98.2%"],
        ["Relation questions", "55%", "85%"],
      ],
      stack: ["Python", "MedCPT", "FAISS", "RDF / knowledge graph", "Qwen2.5-7B", "Ollama", "MCP", "LLM-as-judge"],
    },
    gallery: [
      { src: "assets/projects/alzhrag/demo.jpg", caption: "The live AlzhRAG web app: 69,521 passages, 32,447 concepts, a citation on every sentence" },
    ],
    charts: [
      { type: "bars", title: "Judged correct by configuration (141 questions)", unit: "%", max: 100, rows: [["Dense only", 70.6], ["Dense + labels", 71.6], ["Hybrid, fixed hops", 78.4], ["Hybrid, IC", 79.1], ["Hybrid, depth", 79.8]] },
      { type: "ba", title: "Dense only → Hybrid IC, by question type", rows: [["Relation questions (30)", 55, 85, 100, false, "%"], ["Subtype questions (15)", 13, 57, 100, false, "%"], ["Content questions (86)", 83, 78, 100, false, "%"]] },
    ],
    why: {
      lead: "Medical answers should be traceable, and a knowledge graph has to earn its place.",
      points: [
        ["Every claim cited", "Each sentence cites a passage or a knowledge-graph fact, so a reader can check it."],
        ["Controlled experiments", "An empty-ontology control matched dense-only exactly, which shows the gains come from the ontology itself."],
        ["Honest evaluation", "Bootstrap confidence intervals, an ontology-corruption test, and reporting where the hybrid is worse (content questions)."],
      ],
    },
  },
  {
    id: "freshq",
    highlight: "ViT label suggestions that learn from each confirmed capture",
    aliases: ["freshq", "fresh q", "fridge", "fridge camera", "inventory app", "food inventory", "vit app"],
    domain: "Computer Vision · Product",
    color: "#ff6a3d",
    title: "FreshQ: Fridge-Camera Inventory",
    tagline: "A camera that tracks what goes in and out of your fridge, and learns your items",
    context: "Personal project · working prototype",
    repo: null,
    privateNote: "",
    summary: {
      overview: "A local, end-to-end prototype for a portable fridge camera. FreshQ works with any camera the browser can see, infers from motion whether an item is going in or coming out, captures a frame automatically, suggests a label with a vision transformer, and keeps a timestamped inventory and activity log.",
      problem: "Keeping track of what's in the fridge, and for how long, without typing everything in by hand.",
      approach: [
        ["Motion direction", "frame differencing in the browser: vertical movement means added, horizontal means taken out"],
        ["Auto capture", "a frame is captured once movement settles; the user only confirms the label"],
        ["ViT label suggestions", "zero-shot SigLIP suggestions; every confirmed image-label pair becomes a few-shot example"],
        ["Fine-tuning", "a transfer-learning script for training a ViT classifier on labelled image folders"],
        ["Local service", "standard-library Python server, REST API, and a SQLite inventory with an event log"],
      ],
      results: [
        ["Packages needed to run", "", "0 (standard library)"],
        ["REST API endpoints", "", "8"],
      ],
      stack: ["Python", "Vision Transformers (SigLIP / ViT)", "JavaScript", "SQLite", "REST API"],
    },
    gallery: [
      { src: "assets/projects/freshq/logo.png", caption: "FreshQ logo", fit: "contain" },
    ],
    why: {
      lead: "Let the model suggest, and let the person confirm.",
      points: [
        ["Trustworthy inventory", "A label is only a suggestion until the user accepts it, so the inventory never holds a guess."],
        ["Learns from your own data", "Each confirmed capture becomes an example for recognizing that item next time."],
        ["Privacy first", "Motion is processed in the browser and no continuous video is stored, only confirmed captures."],
      ],
    },
  },
  // ---- Diffusion projects whose write-ups are still being prepared ----
  // TODO(Nithish): fill summary.problem / approach / results / stack and why.points,
  // then remove `pending: true`.
  {
    id: "diffusion-cv",
    aliases: ["computer vision diffusion", "stereo vision", "neuroplasticity", "vision diffusion"],
    domain: "Diffusion · Computer Vision",
    color: "#2de2ff",
    title: "Diffusion Models for Computer Vision",
    tagline: "Applying diffusion models to visual data",
    context: "Diffusion project",
    repo: null,
    privateNote: "",
    pending: true,
    summary: {
      overview: "A diffusion-model project in computer vision, applying the same generative approach I use for quantum data to images.",
      stack: ["Diffusion Models", "Computer Vision"],
    },
    why: null,
  },
  {
    id: "diffusion-racing",
    aliases: ["autonomous racing", "racing", "self-driving", "driving diffusion"],
    domain: "Diffusion · Autonomous Racing",
    color: "#ff6a3d",
    title: "Diffusion Models for Autonomous Racing",
    tagline: "Applying diffusion models to autonomous racing",
    context: "Diffusion project",
    repo: null,
    privateNote: "",
    pending: true,
    summary: {
      overview: "A diffusion-model project in autonomous racing, applying generative modeling to driving and racing data.",
      stack: ["Diffusion Models", "Autonomous Racing"],
    },
    why: null,
  },
];

// ---------------------------------------------------------
//  Pop-up component (3 screens: Summary → Why → Link)
// ---------------------------------------------------------
(function () {
  const STEPS = ["Summary", "Why this project", "Code access"];
  let modal, current, step = 0, lastFocus = null;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function build() {
    modal = document.createElement("div");
    modal.className = "pm";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="pm-scrim" data-close></div>
      <div class="pm-panel" tabindex="-1">
        <div class="pm-corners"><i></i><i></i><i></i><i></i></div>
        <header class="pm-head">
          <div class="pm-id"><span class="pm-domain"></span><span class="pm-ctx"></span></div>
          <button class="pm-x" data-close aria-label="Close">✕</button>
        </header>
        <h2 class="pm-title"></h2>
        <p class="pm-tag"></p>
        <ol class="pm-steps">${STEPS.map((s, i) => `<li data-step="${i}"><span>0${i + 1}</span>${s}</li>`).join("")}</ol>
        <div class="pm-body"></div>
        <footer class="pm-foot">
          <button class="pm-btn ghost" data-prev>← Back</button>
          <div class="pm-dots">${STEPS.map(() => "<i></i>").join("")}</div>
          <button class="pm-btn" data-next>Next →</button>
        </footer>
      </div>`;
    document.body.appendChild(modal);
    const lb = document.createElement("div");
    lb.className = "pm-lightbox";
    lb.innerHTML = '<img alt="" /><p></p><span class="mono">click or press Esc to close</span>';
    lb.addEventListener("click", () => lb.classList.remove("open"));
    document.body.appendChild(lb);
    modal.addEventListener("click", (e) => {
      const shot = e.target.closest("[data-shot]");
      if (shot) {
        const im = current.gallery[+shot.dataset.shot];
        lb.querySelector("img").src = im.src; lb.querySelector("img").alt = im.caption;
        lb.querySelector("p").textContent = im.caption;
        lb.classList.add("open");
        return;
      }
      if (e.target.closest("[data-close]")) close();
      else if (e.target.closest("[data-prev]")) go(step - 1);
      else if (e.target.closest("[data-next]")) go(step + 1);
      else if (e.target.closest(".pm-steps li")) go(+e.target.closest("li").dataset.step);
    });
    addEventListener("keydown", (e) => {
      if (!modal.classList.contains("open")) return;
      const lbOpen = document.querySelector(".pm-lightbox.open");
      if (lbOpen) { if (e.key === "Escape") lbOpen.classList.remove("open"); return; }
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(step + 1);
      if (e.key === "ArrowLeft") go(step - 1);
    });
  }

  // ---------- charts (pure HTML/CSS bars, themed by project colour) ----------
  const fmtv = (v, u = "") => (Number.isInteger(v) ? v : (+v).toFixed(2).replace(/0$/, "")) + u;
  function chartHTML(c, compact) {
    if (c.type === "ba") {
      return `<figure class="pc ${compact ? "mini" : ""}"><figcaption>${esc(c.title)}</figcaption>${c.rows.map(([label, a, b, max, lower, unit]) => {
        const u = unit !== undefined ? unit : (c.unit || "");
        const arrow = b > a ? "▲" : b < a ? "▼" : "=";
        const improved = lower ? b < a : b > a;
        return `<div class="pc-row${improved ? "" : " worse"}"><span class="pc-l">${esc(label)}</span>
          <div class="pc-bars"><i class="b0" style="--w:${(a / max) * 100}%"></i><i class="b1" style="--w:${(b / max) * 100}%"></i></div>
          <span class="pc-v">${fmtv(a, u)} → <b>${fmtv(b, u)}</b> <em>${arrow}${improved ? "" : " lower"}</em></span></div>`;
      }).join("")}</figure>`;
    }
    const min = c.min || 0, max = c.max;
    const vals = c.rows.map((r) => r[1]);
    const best = c.lowerBetter ? Math.min(...vals) : Math.max(...vals);
    return `<figure class="pc ${compact ? "mini" : ""}"><figcaption>${esc(c.title)}</figcaption>${c.rows.map(([label, v]) => `
      <div class="pc-row single${v === best && c.rows.length > 1 ? " best" : ""}"><span class="pc-l">${esc(label)}</span>
        <div class="pc-bars"><i class="b1" style="--w:${Math.max(2, ((v - min) / (max - min)) * 100)}%"></i></div>
        <span class="pc-v"><b>${fmtv(v, c.unit || "")}</b></span></div>`).join("")}</figure>`;
  }
  function galleryHTML(g) {
    return `<div class="pm-gallery">${g.map((im, i) => `
      <button class="pm-shot" data-shot="${i}" aria-label="Enlarge: ${esc(im.caption)}"><img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy" /><span>${esc(im.caption)}</span></button>`).join("")}</div>`;
  }
  // a thumbnail for project cards on the page: first image, else first chart
  window.projectThumb = (id) => {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return "";
    if (p.gallery) return `<img src="${esc(p.gallery[0].src)}" alt="${esc(p.gallery[0].caption)}" loading="lazy"${p.gallery[0].fit === "contain" ? ' class="fit-contain"' : ""} />`;
    if (p.charts) return chartHTML(p.charts[0], true);
    return "";
  };

  const PENDING = `<div class="pm-pending"><b>Full write-up in progress.</b> Ask me about this project or request a walkthrough. I'm happy to go through it in detail.</div>`;

  function screenSummary(p) {
    const s = p.summary;
    return `
      <section class="pm-screen">
        <p class="pm-lead">${esc(s.overview)}</p>
        ${s.problem ? `<div class="pm-block"><h4>// problem</h4><p>${esc(s.problem)}</p></div>` : ""}
        ${s.approach ? `<div class="pm-block"><h4>// approach</h4>
          <ol class="pm-flow">${s.approach.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join("")}</ol>
        </div>` : ""}
        ${s.results ? `<div class="pm-block"><h4>// results</h4>
          <div class="pm-results">${s.results.map(([k, a, b]) => `
            <div><span class="pm-rl">${esc(k)}</span><span class="pm-rv">${a ? `<s>${esc(a)}</s> → ` : ""}<b>${esc(b)}</b></span></div>`).join("")}
          </div>
        </div>` : ""}
        ${p.gallery ? `<div class="pm-block"><h4>// from the repo</h4>${galleryHTML(p.gallery)}</div>` : ""}
        ${p.charts ? `<div class="pm-block"><h4>// graphs</h4><div class="pm-charts">${p.charts.map((c) => chartHTML(c)).join("")}</div></div>` : ""}
        ${p.pending ? PENDING : ""}
        <div class="pm-stack">${(s.stack || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      </section>`;
  }

  function screenWhy(p) {
    if (!p.why) return `<section class="pm-screen">${PENDING}</section>`;
    return `
      <section class="pm-screen">
        <p class="pm-quote">“${esc(p.why.lead)}”</p>
        <div class="pm-why">${p.why.points.map(([k, v], i) => `
          <div class="pm-why-item"><span class="pm-n">0${i + 1}</span><div><b>${esc(k)}</b><p>${esc(v)}</p></div></div>`).join("")}
        </div>
      </section>`;
  }

  const GH_SVG = '<svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>';
  const LOCK_SVG = '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10.5" width="16" height="11" rx="1.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/><circle cx="12" cy="16" r="1.4" fill="currentColor"/></svg>';

  function screenLink(p) {
    if (p.repo) {
      return `
      <section class="pm-screen pm-link">
        <div class="pm-portal"><div class="pm-ring"></div><div class="pm-ring r2"></div><div class="pm-gh">${GH_SVG}</div></div>
        <h3>Source code</h3>
        <p>The full code for <b>${esc(p.title)}</b> is on GitHub.</p>
        <code class="pm-url">${esc(p.repo.replace(/^https?:\/\//, ""))}</code>
        <div class="pm-actions">
          <a class="pm-btn big" href="${esc(p.repo)}" target="_blank" rel="noopener">Open repository ↗</a>
          ${p.demo ? `<a class="pm-btn ghost" href="${esc(p.demo)}" target="_blank" rel="noopener">Open live demo ↗</a>` : ""}
        </div>
      </section>`;
    }
    const subject = encodeURIComponent(`Walkthrough request: ${p.title}`);
    return `
      <section class="pm-screen pm-link">
        <div class="pm-portal"><div class="pm-ring"></div><div class="pm-ring r2"></div><div class="pm-gh">${LOCK_SVG}</div></div>
        <div class="pm-badge">PRIVATE REPOSITORY</div>
        <h3>Code available on request</h3>
        <p>The code for <b>${esc(p.title)}</b> is private${esc(p.privateNote || "")}. I'm happy to walk through the architecture, design decisions and results.</p>
        <div class="pm-actions">
          <a class="pm-btn big" href="mailto:${CONTACT_EMAIL}?subject=${subject}">Request a walkthrough ✉</a>
          <a class="pm-btn ghost" href="${GITHUB_PROFILE}" target="_blank" rel="noopener">View GitHub profile ↗</a>
        </div>
      </section>`;
  }

  function render() {
    const p = current;
    modal.style.setProperty("--pc", p.color);
    modal.querySelector(".pm-domain").textContent = p.domain;
    modal.querySelector(".pm-ctx").textContent = p.context;
    modal.querySelector(".pm-title").textContent = p.title;
    modal.querySelector(".pm-tag").textContent = p.tagline;
    const body = modal.querySelector(".pm-body");
    body.innerHTML = [screenSummary, screenWhy, screenLink][step](p);
    body.scrollTop = 0;
    modal.querySelectorAll(".pm-steps li").forEach((li, i) => {
      li.classList.toggle("on", i === step);
      li.classList.toggle("done", i < step);
    });
    modal.querySelectorAll(".pm-dots i").forEach((d, i) => d.classList.toggle("on", i === step));
    modal.querySelector("[data-prev]").style.visibility = step === 0 ? "hidden" : "visible";
    const next = modal.querySelector("[data-next]");
    next.style.visibility = step === STEPS.length - 1 ? "hidden" : "visible";
    next.textContent = step === 0 ? "Why this project →" : "Code access →";
  }

  function go(i) {
    if (!current || i < 0 || i >= STEPS.length || i === step) return;
    step = i;
    const body = modal.querySelector(".pm-body");
    body.classList.remove("swap"); void body.offsetWidth; body.classList.add("swap");
    render();
  }

  function open(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;
    if (!modal) build();
    current = p; step = 0;
    lastFocus = document.activeElement;
    render();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("pm-lock");
    setTimeout(() => modal.querySelector(".pm-panel").focus(), 50);
  }

  function close() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("pm-lock");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  window.openProject = open;
  window.closeProject = close;
})();
