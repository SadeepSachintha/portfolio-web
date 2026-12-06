# 🚀 Engineering Project Portfolio & Technical Dossier

**Author:** Sadeep Sachintha — Systems Engineer & MLOps Architect  
**Live Portfolio:** [sadeepsachintha.github.io/portfolio-web](https://sadeepsachintha.github.io/portfolio-web/)  
**GitHub Profile:** [@SadeepSachintha](https://github.com/SadeepSachintha)  
**Total Projects Cataloged:** 42 Production-Grade Systems  

> [!NOTE]
> This technical dossier provides an exhaustive architecture breakdown of all 42 projects in Sadeep Sachintha's portfolio. Each entry details the real-world **Problem Statement**, the **Architectural Solution & Core Algorithms**, and the **Production Tech Stack**.

---

## 📑 Table of Contents
- [MLOps & AI Systems (10 Systems)](#mlops-ai-systems)
- [Streaming & Financial Systems (9 Systems)](#streaming-financial-systems)
- [Cybersecurity, Telemetry & Developer Tools (4 Systems)](#cybersecurity-telemetry-developer-tools)
- [Logistics & Enterprise Systems (7 Systems)](#logistics-enterprise-systems)
- [Real-Time Trackers & Automation Bots (5 Systems)](#real-time-trackers-automation-bots)
- [Consumer, Web & Mobile Platforms (7 Systems)](#consumer-web-mobile-platforms)

---

## 📊 Executive Summary Matrix

| # | Project Name | Domain Vertical | Primary Technologies | Core Engineering Focus |
|---|---|---|---|---|
| 01 | [BourseIQ — CSE Quantitative Market Intelligence Terminal](https://github.com/SadeepSachintha/BourseIQ) | Streaming & Financial Systems | Python, DuckDB, dbt-core, LightGBM | Architected a $0/month serverless batch + static-edge quantitative intelligence platform covering ~288... |
| 02 | [KubeScale AI — Cloud-Native ML Serving & Distributed Streaming Platform](https://github.com/SadeepSachintha/KubeScale-AI) | MLOps & AI Systems | Amazon EKS, Terraform, NVIDIA Triton, Strimzi Kafka | Re-architected the stack into an enterprise-grade cloud-native ML serving and streaming platform pro... |
| 03 | [Vanguard Lakehouse — Enterprise Open Data Lakehouse](https://github.com/SadeepSachintha/Vanguard-Lakehouse) | MLOps & AI Systems | Apache Iceberg, Project Nessie, dbt-core, DuckDB | Architected an enterprise-grade open data lakehouse adopting the Medallion architecture (Bronze/Silv... |
| 04 | [Automated Commodity Price Forecasting](https://github.com/SadeepSachintha/mlo-pipeline-cbsl) | MLOps & AI Systems | Python, FastAPI, MLflow, Streamlit | Architected an end-to-end automated MLOps pipeline ingesting daily commodity data from the Central B... |
| 05 | [BioVision AI — Crop Disease Intelligence & Yield Optimizer](https://github.com/SadeepSachintha/BioVision-AI) | MLOps & AI Systems | PyTorch, ONNX Runtime, Grad-CAM, FastAPI | Engineered an edge-ready agricultural computer vision intelligence system delivering sub-30ms crop d... |
| 06 | [Nexus Stream — Real-Time Financial Fraud Detection Engine](https://github.com/SadeepSachintha/Nexus-Stream) | Streaming & Financial Systems | Redpanda / Apache Kafka, Apache Flink, FastAPI, XGBoost | Engineered an enterprise event-driven streaming platform for real-time fraud scoring. Implemented Re... |
| 07 | [Delta Trade — High-Frequency Crypto Arbitrage Engine](https://github.com/SadeepSachintha/Delta-Trade) | Streaming & Financial Systems | Python 3.12+, FastAPI, WebSockets, Bellman-Ford Graph Solver | Developed a low-latency algorithmic crypto arbitrage and market surveillance engine. Reconstructs mi... |
| 08 | [BGP-Shield — Cyber Threat Intelligence & BGP Sentinel](https://github.com/SadeepSachintha/BGP-Shield) | Cybersecurity, Telemetry & Developer Tools | Python 3.14, Laravel 12, React 19, DuckDB | Built an infrastructure-grade network observability and active threat defense sentinel. Ingests raw... |
| 09 | [AuditCortex — Autonomous Agentic Code Reviewer & PR Security Auditor](https://github.com/SadeepSachintha/AuditCortex) | Cybersecurity, Telemetry & Developer Tools | Laravel 12, PHP 8.2+, Python 3.14, FastAPI | Architected an autonomous developer tools SaaS executing a 6-pass multi-agent review loop. Uses Tree... |
| 10 | [GridFlow — Smart Grid & Renewable Energy Yield Forecaster](https://github.com/SadeepSachintha/Grid-Flow) | Cybersecurity, Telemetry & Developer Tools | Python 3.14, FastAPI, LightGBM, HiGHS Linear Solver | Engineered an industrial SCADA digital twin microgrid optimization platform for a hybrid renewable p... |
| 11 | [DocuTrace AI — Multilingual Enterprise RAG Assistant](https://github.com/SadeepSachintha/DocuTrace-AI) | MLOps & AI Systems | Python, FastAPI, PostgreSQL (pgvector & GIN), OpenAI API | Developed a decoupled, production-optimized Retrieval-Augmented Generation (RAG) assistant. Integrat... |
| 12 | [Courier Radar — Live Fleet & Delivery Tracker](https://github.com/SadeepSachintha/Courier-Radar) | Logistics & Enterprise Systems | Apache Kafka, Apache Spark, PostgreSQL (PostGIS), Redis | Engineered a high-throughput spatial fleet tracking architecture. Ingests raw GPS telemetry via Apac... |
| 13 | [FinancePulse — Automated Financial Intelligence Platform](https://github.com/SadeepSachintha/Finance-Pulse) | Streaming & Financial Systems | React 18, Vite, Tailwind CSS, PHP (Laravel) | Architected an automated financial intelligence SaaS platform. Automates invoice ingestion via Paddl... |
| 14 | [ThermalPulse — Smart Cold Chain & IoT Sensor Telemetry Engine](https://github.com/SadeepSachintha/Thermal-Pulse) | Cybersecurity, Telemetry & Developer Tools | Apache Kafka, TimescaleDB, EMQX (MQTT), Faust (Python) | Engineered a biopharma IoT cold chain monitoring engine. Ingests high-frequency sensor readings via... |
| 15 | [Aura MCMS — Standalone Turnkey Clinical & EMR Solution](https://github.com/SadeepSachintha/Medical-Center-Management-System) | Logistics & Enterprise Systems | React 19, TypeScript, Tailwind CSS, Node.js | Built a standalone turnkey clinical management and EMR system designed for 100% offline-ready operat... |
| 16 | [Guest Pulse — Localized AI Reputation Hub](https://github.com/SadeepSachintha/Guest-Pulse) | Consumer, Web & Mobile Platforms | Vue 3, Laravel 12, FastAPI, Python | Developed a localized reputation intelligence platform. Aggregates guest reviews and processes them... |
| 17 | [StockSense AI — Predictive Demand Forecasting & Inventory SaaS](https://github.com/SadeepSachintha/StockSense-AI) | Logistics & Enterprise Systems | Laravel 12, Vue 3, FastAPI, Python | Built a multi-tenant predictive inventory SaaS. Features a partitioned TimescaleDB hypertable storag... |
| 18 | [Sync Retail — "Air-Gap Friendly" Offline-First POS & Cloud Sync](https://github.com/SadeepSachintha/Sync-Retail) | Logistics & Enterprise Systems | Node.js, Express.js, SQLite (AES-256-CBC), PostgreSQL (Neon) | Architected an air-gap friendly offline-first POS and cloud aggregation system. Deployed local regis... |
| 19 | [EasyQ — Multi-Tenant Real-Time Queue & Booking SaaS](https://github.com/SadeepSachintha/EasyQ) | Logistics & Enterprise Systems | Laravel 12, Stancl/Tenancy, Inertia.js, Vue 3 | Designed a multi-tenant real-time queue orchestration and appointment booking SaaS. Features strict... |
| 20 | [Institute Management System (IMS)](https://github.com/SadeepSachintha/Institute-Management-System) | Logistics & Enterprise Systems | Laravel 12, React, Inertia.js, Keycloak SSO | Created an enterprise cloud platform and native desktop administrative terminal (NativePHP & Electro... |
| 21 | [Sinhala Sentiment Analysis API](https://github.com/SadeepSachintha/NLP-Model-Deployment) | MLOps & AI Systems | Python, Transformers (Hugging Face), PyTorch, FastAPI | Trained, fine-tuned, and deployed a transformer-based NLP model specifically optimized for Sinhala t... |
| 22 | [Ceylon Gold Rate — Live Price Tracker](https://github.com/SadeepSachintha/Ceylon-Gold-Rate) | Real-Time Trackers & Automation Bots | PHP, Vanilla JavaScript, Vanilla CSS, Chart.js | Built a lightweight, high-availability web tracking application. Built a server-side cURL web-scrapi... |
| 23 | [FlyRates — Telegram Exchange Rate Bot](https://github.com/SadeepSachintha/FlyRates) | Real-Time Trackers & Automation Bots | Python, FastAPI, Aiogram 3.x (Telegram Bot API), Chart.js | Built a 100% key-less, resilient foreign exchange intelligence bot and companion dashboard. Employs... |
| 24 | [CSE Investment Advisor](https://github.com/SadeepSachintha/CSE-Investment-Advisor) | Streaming & Financial Systems | HTML5, Vanilla CSS, Vanilla JavaScript, Chart.js | Built a client-side Single Page Application (SPA) offering simulated portfolio tracking with sector... |
| 25 | [ML System Observability](https://github.com/SadeepSachintha/Monitoring-Observability-for-ML-Systems) | MLOps & AI Systems | Python, FastAPI, Prometheus, Grafana | Engineered a production-grade ML observability and telemetry pipeline. Exposes Prometheus operationa... |
| 26 | [Automated ML Deployment System](https://github.com/SadeepSachintha/Automated-ML-Deployment-System) | MLOps & AI Systems | Python, FastAPI, Docker, Hugging Face Spaces | Built an automated MLOps CI/CD deployment pipeline. Automates dataset validation, model training, ar... |
| 27 | [Real-Time Analytics System for SL Market](https://github.com/SadeepSachintha/Real-Time-Analytics-System) | Streaming & Financial Systems | Apache Kafka, Apache Spark Streaming, PostgreSQL, Grafana | Implemented a high-performance streaming analytics pipeline. Utilizes Apache Kafka for distributed s... |
| 28 | [Sri Lankan Open Data ETL (DataOps)](https://github.com/SadeepSachintha/SL-Open-Data-Pipeline) | Real-Time Trackers & Automation Bots | Apache Airflow, MinIO (S3), PostgreSQL, MongoDB | Designed an enterprise DataOps Lakehouse architecture following the Medallion pattern (Bronze raw, S... |
| 29 | [CSE-Predictor 1.0](https://github.com/SadeepSachintha/CSE-Predictor-1.0) | Streaming & Financial Systems | Laravel 12, FastAPI, Python, Scikit-Learn | Developed a hybrid stock market prediction engine. Combines a Long Short-Term Memory (LSTM) recurren... |
| 30 | [Real-Time Dividend Tracker](https://github.com/SadeepSachintha/Dividend-Tracker) | Streaming & Financial Systems | Laravel 12, Python, BeautifulSoup, Redis | Engineered an automated producer-consumer scraping and alerting system. Periodically scrapes officia... |
| 31 | [HMS 2.0 — Hotel Management System](https://github.com/SadeepSachintha/HMS) | Logistics & Enterprise Systems | Laravel 12, MySQL, Pusher (WebSockets), Redis | Built an enterprise hotel management platform. Implements atomic real-time room reservation locks us... |
| 32 | [Crypto Data Engineering Pipeline](https://github.com/SadeepSachintha/crypto-etl-project) | Streaming & Financial Systems | Python, PostgreSQL, SQL, ETL Scripts | Built an automated ETL pipeline extracting market feeds from CoinGecko API. Flattens, cleans, and no... |
| 33 | [SL Government Exam Tracker Bot](https://github.com/SadeepSachintha/Government-Exam-Tracker) | Real-Time Trackers & Automation Bots | Python, Flask, SQLite, Telegram Bot API | Built an automated web scraping daemon and Telegram notification bot. Regularly polls official gover... |
| 34 | [BIT Announcement Tracker](https://github.com/SadeepSachintha/BIT-Announcement-Tracker) | Real-Time Trackers & Automation Bots | Python, Flask, BeautifulSoup, SQLite | Designed a multi-source web scraping aggregation bot. Ingests announcement feeds from the BIT VLE an... |
| 35 | [Antigravity Agentic Studio](https://github.com/SadeepSachintha/antigravity-agentic-studio) | MLOps & AI Systems | Python, FastAPI, Google Antigravity SDK, Gemini AI API | Created a cooperative multi-agent workspace utilizing the Google Antigravity SDK and Gemini multimod... |
| 36 | [Proactive System Sentinel](https://github.com/SadeepSachintha/Proactive-System-Sentinel) | MLOps & AI Systems | Python, Google Antigravity SDK, Gemini AI API, SQLite | Engineered a lightweight system automation daemon that monitors real-time CPU, RAM, and disk utiliza... |
| 37 | [Salon Colombia Pvt Ltd](https://github.com/SadeepSachintha/Salon-Colombia) | Consumer, Web & Mobile Platforms | HTML5, Vanilla CSS, Vanilla JavaScript, Leaflet.js | Engineered a client-side web platform themed in luxury gold and charcoal. Employs LocalStorage for r... |
| 38 | [Zeylan — Premium DTF T-Shirt Customizer](https://github.com/SadeepSachintha/Zeylan) | Consumer, Web & Mobile Platforms | HTML5, Vanilla CSS, Vanilla JavaScript, HTML5 Canvas API | Built an interactive web application for Direct to Film (DTF) apparel printing. Features a live HTML... |
| 39 | [LankaTransit Hub — Sri Lankan Train & Bus Schedules](https://github.com/SadeepSachintha/Sri-Lankan-Transportation-Hub) | Consumer, Web & Mobile Platforms | HTML5, Vanilla CSS, Vanilla JavaScript, Supabase (PostgreSQL & RLS) | Engineered a comprehensive, high-performance transit portal and dashboard. Integrates Supabase with... |
| 40 | [SS Labz — Custom Software & Web Agency](https://github.com/SadeepSachintha/SS-Labz) | Consumer, Web & Mobile Platforms | HTML5, Vanilla CSS, Vanilla JavaScript, vCard API | Designed and developed the flagship agency website for SS Labz. Built with a sleek cyberpunk dark ae... |
| 41 | [Ceylon Tourism (Web & Native Mobile App)](https://github.com/SadeepSachintha/Ceylon-Tourism) | Consumer, Web & Mobile Platforms | Flutter, Dart, HTML5, Vanilla CSS | Developed a travel platform featuring a responsive web application and companion Native Mobile App (... |
| 42 | [AuraHR — SaaS Portal, PWA & Native Mobile App](https://github.com/SadeepSachintha/AuraHR) | Consumer, Web & Mobile Platforms | Flutter, Dart, Progressive Web App (PWA), Supabase | Architected a multi-tenant SaaS HR portal featuring a Progressive Web App (PWA) with service worker... |

---

## 📁 MLOps & AI Systems

### 02. [KubeScale AI — Cloud-Native ML Serving & Distributed Streaming Platform](https://github.com/SadeepSachintha/KubeScale-AI)
- **Domain:** `MLOps & AI Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/KubeScale-AI](https://github.com/SadeepSachintha/KubeScale-AI)

#### ⚠️ Problem Statement
Mid-market enterprises running mission-critical machine learning and event-processing workloads on single-host docker-compose environments suffer from single points of failure (node/process crash halts entire serving stack), inference head-of-line (HoL) blocking and Python GIL lock contention when web APIs share runtimes with heavy CPU/GPU model execution, manual scaling bottlenecks (either paying high idle VM costs or suffering outages during sudden surges), and configuration drift from unversioned manual cloud console setups.

#### 💡 Architectural Solution
Re-architected the stack into an enterprise-grade cloud-native ML serving and streaming platform provisioned on Amazon EKS (v1.30) via modular Terraform with remote state locking (S3 + DynamoDB) and least-privilege OIDC/IRSA IAM roles. Deployed NVIDIA Triton Inference Server with dynamic ONNX batching (sub-15ms P99 latency) over high-performance gRPC (:8001), Strimzi Kafka Operator with 3-broker StatefulSets on dynamic PVCs with zero-message-loss ISR guarantees (min.insync.replicas=2, acks=all), KEDA event-driven autoscaling based on Kafka consumer lag, ArgoCD GitOps continuous delivery, Flagger automated canary rollbacks with Prometheus metric gating, Kyverno zero-trust policies, and Chaos Mesh fault-injection resilience suites.

#### 🛠️ Tech Stack & Protocols
`Amazon EKS` `Terraform` `NVIDIA Triton` `Strimzi Kafka` `FastAPI` `gRPC` `KEDA` `Kubernetes HPA` `ArgoCD` `Flagger Canaries` `Prometheus & Grafana` `OpenTelemetry` `External Secrets Operator` `Kyverno` `Chaos Mesh` `Helm` `Docker` `Pytest`

---

### 03. [Vanguard Lakehouse — Enterprise Open Data Lakehouse](https://github.com/SadeepSachintha/Vanguard-Lakehouse)
- **Domain:** `MLOps & AI Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Vanguard-Lakehouse](https://github.com/SadeepSachintha/Vanguard-Lakehouse)

#### ⚠️ Problem Statement
Traditional data platforms dump raw, unvalidated JSON/CSV payloads directly into unversioned object storage or relational tables without ACID guarantees. This leads to silent schema drift, lack of transactional isolation (dirty reads during concurrent batch writes), expensive full-table scans across large macroeconomic and commodity time-series, and an inability to reproduce historical ML feature datasets due to missing point-in-time time-travel and data versioning capabilities.

#### 💡 Architectural Solution
Architected an enterprise-grade open data lakehouse adopting the Medallion architecture (Bronze/Silver/Gold). Implements Apache Iceberg table format with hidden monthly partitioning to eliminate file pruning overhead, Project Nessie REST catalog providing Git-style data branching (main, feature/q3-reconcile) enabling zero-copy Write-Audit-Publish (WAP) patterns, MinIO S3-compatible distributed storage, dbt-core for dimensional star-schema transformations with enforced schema contracts and SCD Type 2 history tracking, automated Soda Core and Great Expectations CI/CD data quality gates, and sub-second analytical querying via DuckDB and PyIceberg with snapshot time-travel queries.

#### 🛠️ Tech Stack & Protocols
`Apache Iceberg` `Project Nessie` `dbt-core` `DuckDB` `PyIceberg` `MinIO (S3)` `Soda Core` `Great Expectations` `Docker Compose` `GitHub Actions` `Python` `SQL`

---

### 04. [Automated Commodity Price Forecasting](https://github.com/SadeepSachintha/mlo-pipeline-cbsl)
- **Domain:** `MLOps & AI Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/mlo-pipeline-cbsl](https://github.com/SadeepSachintha/mlo-pipeline-cbsl)

#### ⚠️ Problem Statement
Retail food and essential commodity prices in Sri Lanka experience severe seasonal volatility, supply chain disruptions, and inflationary shocks. Policy analysts and retail supply chain managers lack automated, production-grade forecasting pipelines and continuous statistical drift detection to anticipate market shifts before predictions degrade.

#### 💡 Architectural Solution
Architected an end-to-end automated MLOps pipeline ingesting daily commodity data from the Central Bank of Sri Lanka (CBSL). Built automated Kolmogorov-Smirnov (KS-test) data drift monitoring, comparative baseline model evaluation (ARIMA, Prophet, XGBoost, LightGBM), MLflow experiment tracking and artifact logging, 7-day recursive multi-step forecasting, and interactive Streamlit and Power BI dashboards deployed on Hugging Face Spaces with automated GitHub Actions CI/CD.

#### 🛠️ Tech Stack & Protocols
`Python` `FastAPI` `MLflow` `Streamlit` `Power BI` `Docker` `DVC` `XGBoost` `Hugging Face Spaces` `GitHub Actions`

---

### 05. [BioVision AI — Crop Disease Intelligence & Yield Optimizer](https://github.com/SadeepSachintha/BioVision-AI)
- **Domain:** `MLOps & AI Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/BioVision-AI](https://github.com/SadeepSachintha/BioVision-AI)

#### ⚠️ Problem Statement
Agricultural smallholders and commercial crop farms suffer devastating yield loss due to delayed diagnosis of leaf pathogens. Existing diagnostic software requires heavy cloud bandwidth, provides black-box predictions without visual verification, and fails to calculate real-world financial and agronomic yield risks.

#### 💡 Architectural Solution
Engineered an edge-ready agricultural computer vision intelligence system delivering sub-30ms crop disease diagnoses. Incorporates Grad-CAM visual thermodynamic explainability heatmaps to highlight leaf infection zones, ONNX Runtime graph execution for low-power edge hardware, DVC data versioning, MLflow experiment tracking, automated yield loss risk formulas, and actionable Integrated Pest Management (IPM) agronomic advisories.

#### 🛠️ Tech Stack & Protocols
`PyTorch` `ONNX Runtime` `Grad-CAM` `FastAPI` `DVC` `MLflow` `Docker` `GitHub Actions` `HTML5/CSS` `Vanilla JS`

---

### 11. [DocuTrace AI — Multilingual Enterprise RAG Assistant](https://github.com/SadeepSachintha/DocuTrace-AI)
- **Domain:** `MLOps & AI Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/DocuTrace-AI](https://github.com/SadeepSachintha/DocuTrace-AI)

#### ⚠️ Problem Statement
Enterprises managing documents across multiple languages (English, Sinhala, Tamil) suffer from severe hallucinations, poor semantic retrieval across non-English alphabets, and unauthorized cross-department data exposure with generic RAG setups.

#### 💡 Architectural Solution
Developed a decoupled, production-optimized Retrieval-Augmented Generation (RAG) assistant. Integrates SHA-256 document deduplication, parent-child contextual chunking, HyDE (Hypothetical Document Embeddings) query expansion, hybrid pgvector cosine similarity + lexical GIN indexing, Reciprocal Rank Fusion (RRF), Cross-Encoder re-ranking, multimodal vision-language table extraction, Role-Based Access Control (RBAC) token filtering, and Langfuse tracing observability.

#### 🛠️ Tech Stack & Protocols
`Python` `FastAPI` `PostgreSQL (pgvector & GIN)` `OpenAI API` `Hugging Face Transformers` `Langfuse` `PyMuPDF` `Docker` `Vanilla JS`

---

### 21. [Sinhala Sentiment Analysis API](https://github.com/SadeepSachintha/NLP-Model-Deployment)
- **Domain:** `MLOps & AI Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/NLP-Model-Deployment](https://github.com/SadeepSachintha/NLP-Model-Deployment)

#### ⚠️ Problem Statement
Natural Language Processing models predominantly cater to English and Latin scripts, leaving morphologically rich low-resource languages like Sinhala without production-ready sentiment APIs for commercial or academic applications.

#### 💡 Architectural Solution
Trained, fine-tuned, and deployed a transformer-based NLP model specifically optimized for Sinhala text morphology. Packaged the model inside a high-throughput Python FastAPI microservice, paired it with a modern glassmorphic web testing interface, containerized the runtime with Docker, and configured automated CI/CD deployment pipelines to Hugging Face Spaces.

#### 🛠️ Tech Stack & Protocols
`Python` `Transformers (Hugging Face)` `PyTorch` `FastAPI` `Docker` `Hugging Face Spaces` `GitHub Actions`

---

### 25. [ML System Observability](https://github.com/SadeepSachintha/Monitoring-Observability-for-ML-Systems)
- **Domain:** `MLOps & AI Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Monitoring-Observability-for-ML-Systems](https://github.com/SadeepSachintha/Monitoring-Observability-for-ML-Systems)

#### ⚠️ Problem Statement
Production machine learning models experience silent accuracy degradation caused by statistical data drift and covariate shift without triggering standard HTTP errors or software crash logs.

#### 💡 Architectural Solution
Engineered a production-grade ML observability and telemetry pipeline. Exposes Prometheus operational metrics (inference latency, prediction distribution, feature summary statistics) from a FastAPI model serving layer, integrates MLflow for model registry tracking, and builds live Grafana dashboards with automated alerting rules triggered by statistical distribution drift.

#### 🛠️ Tech Stack & Protocols
`Python` `FastAPI` `Prometheus` `Grafana` `MLflow` `Scikit-Learn` `Docker`

---

### 26. [Automated ML Deployment System](https://github.com/SadeepSachintha/Automated-ML-Deployment-System)
- **Domain:** `MLOps & AI Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Automated-ML-Deployment-System](https://github.com/SadeepSachintha/Automated-ML-Deployment-System)

#### ⚠️ Problem Statement
Transitioning machine learning models from experimentation notebooks into containerized production endpoints involves high manual friction, missing unit tests, and runtime dependency mismatches.

#### 💡 Architectural Solution
Built an automated MLOps CI/CD deployment pipeline. Automates dataset validation, model training, artifact testing, Docker containerization, and blue/green deployment to Hugging Face Spaces via GitHub Actions. Features an interactive web test dashboard for real-time model interrogation.

#### 🛠️ Tech Stack & Protocols
`Python` `FastAPI` `Docker` `Hugging Face Spaces` `GitHub Actions` `Scikit-Learn`

---

### 35. [Antigravity Agentic Studio](https://github.com/SadeepSachintha/antigravity-agentic-studio)
- **Domain:** `MLOps & AI Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/antigravity-agentic-studio](https://github.com/SadeepSachintha/antigravity-agentic-studio)

#### ⚠️ Problem Statement
Single-prompt LLM interactions fail to solve complex research, drafting, and verification tasks due to prompt hallucination, superficial reasoning, and lack of rigorous adversarial critique.

#### 💡 Architectural Solution
Created a cooperative multi-agent workspace utilizing the Google Antigravity SDK and Gemini multimodal reasoning. Deploys 4 specialized sequential agents: an Orchestrator (task decomposition), Researcher (context synthesis), Drafting Agent (solution synthesis), and Critic (adversarial verification and refinement loop). Features live token thought streaming, real-time markdown parsing, and custom system prompt tuning.

#### 🛠️ Tech Stack & Protocols
`Python` `FastAPI` `Google Antigravity SDK` `Gemini AI API` `Vanilla JavaScript` `CSS Grid / Flexbox`

---

### 36. [Proactive System Sentinel](https://github.com/SadeepSachintha/Proactive-System-Sentinel)
- **Domain:** `MLOps & AI Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Proactive-System-Sentinel](https://github.com/SadeepSachintha/Proactive-System-Sentinel)

#### ⚠️ Problem Statement
Developers and DevOps engineers waste time identifying rogue memory-leaking processes, disk exhaustion, and disorganized scratch directories on development workstations.

#### 💡 Architectural Solution
Engineered a lightweight system automation daemon that monitors real-time CPU, RAM, and disk utilization thresholds in the background. Incorporates an autonomous AI file organizer that classifies untracked files into structured directory taxonomies using Gemini multimodal reasoning. Features an interactive terminal UI powered by Python's Rich library.

#### 🛠️ Tech Stack & Protocols
`Python` `Google Antigravity SDK` `Gemini AI API` `SQLite` `CLI` `Rich Terminal Library`

---

## 📁 Streaming & Financial Systems

### 01. [BourseIQ — CSE Quantitative Market Intelligence Terminal](https://github.com/SadeepSachintha/BourseIQ)
- **Domain:** `Streaming & Financial Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/BourseIQ](https://github.com/SadeepSachintha/BourseIQ)
- **Live Demo:** [https://bourseiq.pages.dev](https://bourseiq.pages.dev) (Flagship product of [SS Labz](https://ss-labz.pages.dev))

#### ⚠️ Problem Statement
Retail and institutional analysts tracking the ~288 listed equities on the Colombo Stock Exchange (CSE) lack accessible, institutional-grade quantitative screening, walk-forward ML forecasting, and portfolio optimization tools that properly account for Sri Lankan market microstructure—specifically thin counter liquidity, statutory 2.24% round-trip CSE transaction fees (1.12% per leg), and 15% final dividend withholding tax—without incurring expensive recurring cloud hosting or proprietary terminal fees.

#### 💡 Architectural Solution
Architected a decoupled **Serverless Batch + Static-Edge** quantitative intelligence platform operating at **$0/month**. A daily GitHub Actions cron ingests live CSE market feeds (`tradeSummary`, `aspiData`, and 20 GICS sectors) alongside 1-year historical OHLCV data into Bronze Parquet files and DuckDB, executes `dbt-core` dimensional marts with enforced YAML data contracts and Kolmogorov-Smirnov (KS) drift surveillance, and exports precomputed static JSON snapshots to Cloudflare Pages for sub-second React 19 + TradingView Lightweight Charts v5 execution. Integrates purged expanding-window isotonic-calibrated LightGBM directional classifiers, 1,000-path 30-day Geometric Brownian Motion (GBM) Monte Carlo cones with tiered `FULL_QUANT` vs. `QUOTE_ONLY` liquidity safeguards, and statutory fee-/tax-aware engines for **Dividend Capture** (15% WHT + 2.24% round-trip fees), **Markowitz / CAPM Portfolio Optimization** (3,500-portfolio Monte Carlo Efficient Frontier over 252D liquid covariance), and **Walk-Forward Strategy Backtesting**. Complete with ASPI Market Regime & Sri Lanka Fear Index gauges, Net Foreign Flow tracking, Corporate Disclosure Event Studies (±5d Cumulative Abnormal Returns), 1-click PDF research tear-sheets, PWA offline support, automated daily Telegram market briefs, and a BourseIQ MCP server.

#### 🛠️ Tech Stack & Protocols
`Python` `DuckDB` `dbt-core` `LightGBM` `SciPy` `React 19` `TypeScript` `Tailwind CSS` `TradingView Lightweight Charts` `GitHub Actions` `Cloudflare Pages` `MCP`

---

### 06. [Nexus Stream — Real-Time Financial Fraud Detection Engine](https://github.com/SadeepSachintha/Nexus-Stream)
- **Domain:** `Streaming & Financial Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Nexus-Stream](https://github.com/SadeepSachintha/Nexus-Stream)

#### ⚠️ Problem Statement
Payment processing systems process massive transaction volumes where delayed batch processing enables fraudulent accounts to drain funds before flags are raised. High network jitter, out-of-order event streams, and rapid laundering patterns easily overwhelm traditional rule-based filters.

#### 💡 Architectural Solution
Engineered an enterprise event-driven streaming platform for real-time fraud scoring. Implemented Redpanda/Kafka distributed stream brokers, Apache Flink for stateful sliding-window feature enrichment (velocity metrics, sudden transaction surges), sub-15ms FastAPI inference powered by an optimized XGBoost classifier, DuckDB in-memory columnar OLAP storage for real-time forensic auditing, automated Grafana alert dispatching, and a live Streamlit triage dashboard for operational dispute management.

#### 🛠️ Tech Stack & Protocols
`Redpanda / Apache Kafka` `Apache Flink` `FastAPI` `XGBoost` `DuckDB` `Python` `Docker` `Grafana` `Streamlit`

---

### 07. [Delta Trade — High-Frequency Crypto Arbitrage Engine](https://github.com/SadeepSachintha/Delta-Trade)
- **Domain:** `Streaming & Financial Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Delta-Trade](https://github.com/SadeepSachintha/Delta-Trade)

#### ⚠️ Problem Statement
Cross-exchange pricing discrepancies across spot and perpetual futures markets vanish in sub-second windows. Top-of-book quotes are illusory because thin order book depth causes severe market impact and slippage, exchange taker fees erode nominal margins, and uncoordinated leg execution results in disastrous partial fills and toxic adverse selection.

#### 💡 Architectural Solution
Developed a low-latency algorithmic crypto arbitrage and market surveillance engine. Reconstructs microsecond Level-2 order book depth (micro-price, order book imbalance, non-linear VWAP slippage curve walking across k–k depths). Implemented a graph-based Bellman-Ford negative-cycle solver on a directed currency matrix incorporating exchange taker fees that resolves profitable triangular cycles in 870 µs to 1.3 ms (sub-5ms guaranteed). Features multi-venue async WebSockets (Binance, Bybit, OKX), an atomic multi-leg execution simulator with queue latency modeling, a PHP 8.2 emergency kill switch console, and a React 19 + TypeScript + TradingView Trader Terminal.

#### 🛠️ Tech Stack & Protocols
`Python 3.12+` `FastAPI` `WebSockets` `Bellman-Ford Graph Solver` `React 19` `TypeScript` `Tailwind CSS v4` `TradingView Lightweight Charts` `SQLite WAL` `PHP 8.2` `Pytest`

---

### 13. [FinancePulse — Automated Financial Intelligence Platform](https://github.com/SadeepSachintha/Finance-Pulse)
- **Domain:** `Streaming & Financial Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Finance-Pulse](https://github.com/SadeepSachintha/Finance-Pulse)

#### ⚠️ Problem Statement
Finance and Accounts Payable teams lose hundreds of hours to manual invoice data entry, fraudulent vendor billing, and reconciliation errors across multi-line invoices, Purchase Orders, and Goods Received Notes.

#### 💡 Architectural Solution
Architected an automated financial intelligence SaaS platform. Automates invoice ingestion via PaddleOCR, performs automated 3-way matching (Invoice vs. Purchase Order vs. Goods Received Note), implements SHA-256 duplicate detection shields, tracks vendor pricing behavior with historical self-learning memory, calculates landed inventory costs, and integrates real-time multi-currency Forex rate conversions.

#### 🛠️ Tech Stack & Protocols
`React 18` `Vite` `Tailwind CSS` `PHP (Laravel)` `FastAPI` `Python` `PaddleOCR` `PostgreSQL` `Docker`

---

### 24. [CSE Investment Advisor](https://github.com/SadeepSachintha/CSE-Investment-Advisor)
- **Domain:** `Streaming & Financial Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/CSE-Investment-Advisor](https://github.com/SadeepSachintha/CSE-Investment-Advisor)

#### ⚠️ Problem Statement
Retail investors trading on the Colombo Stock Exchange (CSE) lack accessible tools to model portfolio diversification, compute statutory broker fee drag, and analyze stocks without expensive proprietary subscriptions.

#### 💡 Architectural Solution
Built a client-side Single Page Application (SPA) offering simulated portfolio tracking with sector diversification charts, automated calculation of statutory CSE fee drag (brokerage commissions, SEC fees, CDS charges), and "Ariya AI Advisor"—an interactive terminal-style chatbot assistant that delivers automated stock insights and fundamental risk assessments.

#### 🛠️ Tech Stack & Protocols
`HTML5` `Vanilla CSS` `Vanilla JavaScript` `Chart.js` `LocalStorage` `Hugging Face Spaces`

---

### 27. [Real-Time Analytics System for SL Market](https://github.com/SadeepSachintha/Real-Time-Analytics-System)
- **Domain:** `Streaming & Financial Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Real-Time-Analytics-System](https://github.com/SadeepSachintha/Real-Time-Analytics-System)

#### ⚠️ Problem Statement
High-velocity trade event streams overwhelm conventional relational databases, preventing financial analysts from executing streaming moving averages and instant volatility calculations.

#### 💡 Architectural Solution
Implemented a high-performance streaming analytics pipeline. Utilizes Apache Kafka for distributed stream ingestion of market trades, Apache Spark Streaming for 30-second tumbling and sliding window aggregations, PostgreSQL for structured storage of time-series aggregates, and live Grafana dashboards for financial market liquidity visualization.

#### 🛠️ Tech Stack & Protocols
`Apache Kafka` `Apache Spark Streaming` `PostgreSQL` `Grafana` `Docker`

---

### 29. [CSE-Predictor 1.0](https://github.com/SadeepSachintha/CSE-Predictor-1.0)
- **Domain:** `Streaming & Financial Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/CSE-Predictor-1.0](https://github.com/SadeepSachintha/CSE-Predictor-1.0)

#### ⚠️ Problem Statement
Stock price movements on emerging frontier markets exhibit volatile non-linear behavior, rendering static moving averages and linear regressions ineffective for traders.

#### 💡 Architectural Solution
Developed a hybrid stock market prediction engine. Combines a Long Short-Term Memory (LSTM) recurrent neural network and Random Forest ensemble models to forecast price trends. Backed by a Laravel 12 / MySQL application layer and FastAPI model server, delivering predictions directly into interactive TradingView technical chart overlays via WebSockets.

#### 🛠️ Tech Stack & Protocols
`Laravel 12` `FastAPI` `Python` `Scikit-Learn` `TensorFlow / PyTorch (LSTM)` `MySQL` `WebSockets` `TradingView`

---

### 30. [Real-Time Dividend Tracker](https://github.com/SadeepSachintha/Dividend-Tracker)
- **Domain:** `Streaming & Financial Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Dividend-Tracker](https://github.com/SadeepSachintha/Dividend-Tracker)

#### ⚠️ Problem Statement
CSE investors often miss corporate dividend announcements and critical ex-dividend (XD) cut-off dates published in unstructured exchange notices.

#### 💡 Architectural Solution
Engineered an automated producer-consumer scraping and alerting system. Periodically scrapes official exchange announcement feeds using BeautifulSoup, queues raw disclosures into Redis, processes announcement metadata in Laravel 12 workers, and broadcasts real-time dividend alerts to connected investor dashboards via WebSockets.

#### 🛠️ Tech Stack & Protocols
`Laravel 12` `Python` `BeautifulSoup` `Redis` `Docker` `MySQL` `WebSockets` `GitHub Actions`

---

### 32. [Crypto Data Engineering Pipeline](https://github.com/SadeepSachintha/crypto-etl-project)
- **Domain:** `Streaming & Financial Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/crypto-etl-project](https://github.com/SadeepSachintha/crypto-etl-project)

#### ⚠️ Problem Statement
Raw crypto market REST endpoints return rate-limited, nested JSON that is poorly suited for direct SQL analytical queries and historical aggregations.

#### 💡 Architectural Solution
Built an automated ETL pipeline extracting market feeds from CoinGecko API. Flattens, cleans, and normalizes coin prices, volumes, and market capitalizations. Loads transformed data into a dimensional Star Schema data warehouse hosted on PostgreSQL with optimized indexing for rapid OLAP querying and market trend analysis.

#### 🛠️ Tech Stack & Protocols
`Python` `PostgreSQL` `SQL` `ETL Scripts` `Crontab`

---

## 📁 Cybersecurity, Telemetry & Developer Tools

### 08. [BGP-Shield — Cyber Threat Intelligence & BGP Sentinel](https://github.com/SadeepSachintha/BGP-Shield)
- **Domain:** `Cybersecurity, Telemetry & Developer Tools`
- **GitHub Repository:** [https://github.com/SadeepSachintha/BGP-Shield](https://github.com/SadeepSachintha/BGP-Shield)

#### ⚠️ Problem Statement
Internet routing via Border Gateway Protocol (BGP) lacks cryptographic verification by default, leaving autonomous systems (AS) vulnerable to malicious IP prefix hijacks, Gao-Rexford route leaks, and volumetric DDoS amplification vectors that intercept or blackhole critical sovereign infrastructure.

#### 💡 Architectural Solution
Built an infrastructure-grade network observability and active threat defense sentinel. Ingests raw BGP updates from RIPE RIS Live and NetFlow telemetry streams in real time. Performs stateful D3.js force-directed AS-path graph traversals, verifies route authorizations against cryptographic RPKI ROA databases, stores flow telemetry in DuckDB columnar OLAP, and deploys an Autonomous AI Threat Analyst mapped to MITRE ATT&CK for rapid incident isolation.

#### 🛠️ Tech Stack & Protocols
`Python 3.14` `Laravel 12` `React 19` `DuckDB` `D3.js` `FastAPI` `RIPE RIS Live` `RPKI` `Docker`

---

### 09. [AuditCortex — Autonomous Agentic Code Reviewer & PR Security Auditor](https://github.com/SadeepSachintha/AuditCortex)
- **Domain:** `Cybersecurity, Telemetry & Developer Tools`
- **GitHub Repository:** [https://github.com/SadeepSachintha/AuditCortex](https://github.com/SadeepSachintha/AuditCortex)

#### ⚠️ Problem Statement
Engineering teams spend hours manually catching boilerplate security flaws (SQL injection, SSRF, command execution, toxic dependencies) during code reviews that regex linters miss due to lack of interprocedural context. Simultaneously, using cloud AI reviewers exposes proprietary source code and intellectual property to third-party public clouds.

#### 💡 Architectural Solution
Architected an autonomous developer tools SaaS executing a 6-pass multi-agent review loop. Uses Tree-sitter multi-language AST syntax parsers (Python, JS/TS, PHP, Go) to locate execution sinks. Employs an Adversarial Security Critic agent to eradicate false positives, an AST-verified Fix Synthesizer agent to produce self-healing unified diff patches, a 100% localhost Zero Code-Leak Guarantee via local LLM runners (Ollama / vLLM running Qwen2.5-Coder / DeepSeek-Coder), OASIS SARIF 2.1.0 compliance for merge gating, and a cyber-defense Review Terminal with split Git diff viewing.

#### 🛠️ Tech Stack & Protocols
`Laravel 12` `PHP 8.2+` `Python 3.14` `FastAPI` `Tree-sitter AST` `Ollama / vLLM (Qwen2.5-Coder)` `Vue 3` `OASIS SARIF 2.1.0` `Docker Compose` `Redis Queues`

---

### 10. [GridFlow — Smart Grid & Renewable Energy Yield Forecaster](https://github.com/SadeepSachintha/Grid-Flow)
- **Domain:** `Cybersecurity, Telemetry & Developer Tools`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Grid-Flow](https://github.com/SadeepSachintha/Grid-Flow)

#### ⚠️ Problem Statement
Hybrid renewable microgrids (solar, wind, BESS) face volatile weather-driven generation swings, battery degradation from suboptimal dispatch schedules, and severe grid imbalance penalties.

#### 💡 Architectural Solution
Engineered an industrial SCADA digital twin microgrid optimization platform for a hybrid renewable plant (20 MW Solar, 5 MW Wind, 10 MWh BESS). Streams 2s IoT MQTT telemetry into TimescaleDB, generates multi-quantile probabilistic LightGBM power forecasts (P10/P50/P90), runs 4-hour rolling horizon Model Predictive Control (MPC) linear programming via HiGHS to optimize battery cycling, renders an interactive Three.js 3D WebGL digital twin, calculates optical flow cloud motion radar, and simulates peer-to-peer virtual power plant (VPP) trading.

#### 🛠️ Tech Stack & Protocols
`Python 3.14` `FastAPI` `LightGBM` `HiGHS Linear Solver` `Laravel 12` `Vue 3` `Three.js WebGL` `TimescaleDB` `MQTT / EMQX` `Apache Kafka` `Docker`

---

### 14. [ThermalPulse — Smart Cold Chain & IoT Sensor Telemetry Engine](https://github.com/SadeepSachintha/Thermal-Pulse)
- **Domain:** `Cybersecurity, Telemetry & Developer Tools`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Thermal-Pulse](https://github.com/SadeepSachintha/Thermal-Pulse)

#### ⚠️ Problem Statement
Temperature excursions during storage and shipment of pharmaceutical vaccines and biologics lead to potency loss. Cold chain operators lack real-time kinetic temperature modeling, automated shelf-life degradation calculations, and instant alerting across regional distribution depots.

#### 💡 Architectural Solution
Engineered a biopharma IoT cold chain monitoring engine. Ingests high-frequency sensor readings via EMQX MQTT into Apache Kafka, streams telemetry into TimescaleDB hypertables, computes WHO Haynes Mean Kinetic Temperature (MKT) compliance in real time, applies Arrhenius chemical kinetics to predict vaccine shelf-life decay percentage, and triggers automated alerting to Slack and Telegram upon threshold breaches.

#### 🛠️ Tech Stack & Protocols
`Apache Kafka` `TimescaleDB` `EMQX (MQTT)` `Faust (Python)` `PostGIS` `Laravel 12` `React` `Tailwind CSS` `Docker`

---

## 📁 Logistics & Enterprise Systems

### 12. [Courier Radar — Live Fleet & Delivery Tracker](https://github.com/SadeepSachintha/Courier-Radar)
- **Domain:** `Logistics & Enterprise Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Courier-Radar](https://github.com/SadeepSachintha/Courier-Radar)

#### ⚠️ Problem Statement
Logistics dispatch operations experience communication blind spots, stale delivery ETAs, and extreme database lockups when broadcasting high-frequency GPS coordinate streams from hundreds of courier vehicles to client dispatch maps.

#### 💡 Architectural Solution
Engineered a high-throughput spatial fleet tracking architecture. Ingests raw GPS telemetry via Apache Kafka and Apache Spark Streaming, caches hot coordinates in Redis geospatial indexes with TTL invalidation, executes PostGIS spatial queries on PostgreSQL for geofence and proximity matching, and broadcasts real-time coordinate updates over WebSockets via Laravel Reverb to a reactive Vue 3 + Leaflet map interface.

#### 🛠️ Tech Stack & Protocols
`Apache Kafka` `Apache Spark` `PostgreSQL (PostGIS)` `Redis` `Laravel 12` `Laravel Reverb (WebSockets)` `Vue 3` `Leaflet.js` `Docker`

---

### 15. [Aura MCMS — Standalone Turnkey Clinical & EMR Solution](https://github.com/SadeepSachintha/Medical-Center-Management-System)
- **Domain:** `Logistics & Enterprise Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Medical-Center-Management-System](https://github.com/SadeepSachintha/Medical-Center-Management-System)

#### ⚠️ Problem Statement
Outpatient clinics in low-connectivity areas struggle with network outages, paper queue bottlenecks, transcription errors during consultation, and security risks associated with multi-tenant cloud medical software.

#### 💡 Architectural Solution
Built a standalone turnkey clinical management and EMR system designed for 100% offline-ready operations with zero-latency. Features a guarded multi-role dashboard (Admin, Doctor, Receptionist, Pharmacist), automated Web Speech API audio patient queue announcements, visual neonatal/adult triage threshold warnings, digital prescription builder with drug interaction and stock alerts, hands-free voice-to-text consultation dictation, QR code patient badge check-ins, automated PDFKit invoice generation with verification QR codes, keyboard-wedge barcode scanner interception for pharmacy dispensing, and 80mm ESC/POS thermal receipt printing.

#### 🛠️ Tech Stack & Protocols
`React 19` `TypeScript` `Tailwind CSS` `Node.js` `Express` `Socket.io` `Zustand` `TanStack Query` `Web Speech API` `PDFKit` `Nodemailer` `Docker`

---

### 17. [StockSense AI — Predictive Demand Forecasting & Inventory SaaS](https://github.com/SadeepSachintha/StockSense-AI)
- **Domain:** `Logistics & Enterprise Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/StockSense-AI](https://github.com/SadeepSachintha/StockSense-AI)

#### ⚠️ Problem Statement
Multi-branch retail enterprises suffer from stockouts on high-velocity items and working capital lockup on dead stock due to naive historical averages and manual inventory reorder points.

#### 💡 Architectural Solution
Built a multi-tenant predictive inventory SaaS. Features a partitioned TimescaleDB hypertable storage core, automated Apache Airflow ETL ingestion pipelines, and a Python FastAPI forecasting service deploying LightGBM, Prophet, and LSTM neural networks. Integrates Great Expectations data quality checks, MLflow experiment tracking, automated concept drift retraining, offline-resilient POS caching with Web Audio API feedback, smart SKU autocomplete, and a secure  control portal.

#### 🛠️ Tech Stack & Protocols
`Laravel 12` `Vue 3` `FastAPI` `Python` `LightGBM` `Prophet` `LSTM` `Apache Airflow` `PostgreSQL` `TimescaleDB` `MinIO (S3)` `Chart.js` `Web Audio API` `Docker`

---

### 18. [Sync Retail — "Air-Gap Friendly" Offline-First POS & Cloud Sync](https://github.com/SadeepSachintha/Sync-Retail)
- **Domain:** `Logistics & Enterprise Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Sync-Retail](https://github.com/SadeepSachintha/Sync-Retail)

#### ⚠️ Problem Statement
Retail registers in areas with intermittent internet connectivity experience failed transactions, frozen checkouts, and stock record discrepancies when offline checkouts fail to reconcile with cloud backends.

#### 💡 Architectural Solution
Architected an air-gap friendly offline-first POS and cloud aggregation system. Deployed local registers backed by AES-256-CBC encrypted SQLite databases that queue offline sales transactions and auto-sync to a serverless Neon PostgreSQL database via HTTPS upon internet restoration. Employs vector clocks for conflict-free catalog delta replication, HTML5 BroadcastChannel for cross-tab register state synchronization, Web Audio status tones, Code39 barcode sticker generation, and global keyboard scanner interception.

#### 🛠️ Tech Stack & Protocols
`Node.js` `Express.js` `SQLite (AES-256-CBC)` `PostgreSQL (Neon)` `WebSockets` `HTML5 Canvas` `Web Audio API` `BroadcastChannel` `Docker`

---

### 19. [EasyQ — Multi-Tenant Real-Time Queue & Booking SaaS](https://github.com/SadeepSachintha/EasyQ)
- **Domain:** `Logistics & Enterprise Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/EasyQ](https://github.com/SadeepSachintha/EasyQ)

#### ⚠️ Problem Statement
Service businesses (clinics, banks, customer centers) suffer from chaotic physical customer queues, frustrated waiting clients, and lack of real-time multi-location queue visibility.

#### 💡 Architectural Solution
Designed a multi-tenant real-time queue orchestration and appointment booking SaaS. Features strict multi-database tenant isolation (), dynamic subdomain routing, live bidirectional state synchronization via Laravel Reverb WebSockets, predictive wait-time algorithms based on rolling service durations, an automated Lobby TV digital signage display with browser speech synthesis alerts, and a cross-platform desktop application compiled using NativePHP (Electron).

#### 🛠️ Tech Stack & Protocols
`Laravel 12` `Stancl/Tenancy` `Inertia.js` `Vue 3` `Tailwind CSS` `Laravel Reverb (WebSockets)` `MariaDB` `NativePHP` `Electron` `GitHub Actions`

---

### 20. [Institute Management System (IMS)](https://github.com/SadeepSachintha/Institute-Management-System)
- **Domain:** `Logistics & Enterprise Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Institute-Management-System](https://github.com/SadeepSachintha/Institute-Management-System)

#### ⚠️ Problem Statement
Educational institutes struggle with disjointed software where student identity, course enrollment, grade books, automated fee invoicing, and student dropout risks exist in disconnected silos.

#### 💡 Architectural Solution
Created an enterprise cloud platform and native desktop administrative terminal (NativePHP & Electron). Integrates Keycloak Single Sign-On (SSO) with auto-provisioning, a modular student dashboard for transcript auditing and course enrollment, automated invoice billing schedulers with secure Stripe Checkout integration, and an integrated FastAPI machine learning microservice predicting student dropout risk for timely academic intervention.

#### 🛠️ Tech Stack & Protocols
`Laravel 12` `React` `Inertia.js` `Keycloak SSO` `Stripe API` `NativePHP` `Electron` `FastAPI` `Python` `Scikit-Learn` `MySQL` `GitHub Actions`

---

### 31. [HMS 2.0 — Hotel Management System](https://github.com/SadeepSachintha/HMS)
- **Domain:** `Logistics & Enterprise Systems`
- **GitHub Repository:** [https://github.com/SadeepSachintha/HMS](https://github.com/SadeepSachintha/HMS)

#### ⚠️ Problem Statement
Hospitality operations face double-booking conflicts, manual checkout billing errors, lack of audit trails for room status changes, and difficulty generating operational revenue reports.

#### 💡 Architectural Solution
Built an enterprise hotel management platform. Implements atomic real-time room reservation locks using Redis, Role-Based Access Control (RBAC) across reception, housekeeping, and management staff, real-time WebSocket room status updates via Pusher, automated invoice and tax calculations, comprehensive activity log audit trails with dynamic filtering, and automated Excel financial report exports.

#### 🛠️ Tech Stack & Protocols
`Laravel 12` `MySQL` `Pusher (WebSockets)` `Redis` `Docker` `Excel Export (Laravel Excel)`

---

## 📁 Real-Time Trackers & Automation Bots

### 22. [Ceylon Gold Rate — Live Price Tracker](https://github.com/SadeepSachintha/Ceylon-Gold-Rate)
- **Domain:** `Real-Time Trackers & Automation Bots`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Ceylon-Gold-Rate](https://github.com/SadeepSachintha/Ceylon-Gold-Rate)

#### ⚠️ Problem Statement
Gold buyers and jewelry investors in Sri Lanka rely on scattered, non-standardized dealer quotes that lack historical price transparency, karat breakdown comparisons (24K, 22K, 21K, 18K), or manufacturing cost calculations.

#### 💡 Architectural Solution
Built a lightweight, high-availability web tracking application. Built a server-side cURL web-scraping engine with a 4-hour file-based caching layer to prevent upstream rate limiting, responsive Chart.js historical trend graphs, persistent client-side dark theme toggles, and an interactive jewelry cost calculator incorporating sovereign karat weights, wastage (vaddap), and making charges.

#### 🛠️ Tech Stack & Protocols
`PHP` `Vanilla JavaScript` `Vanilla CSS` `Chart.js` `Docker` `Hugging Face Spaces` `GitHub Actions`

---

### 23. [FlyRates — Telegram Exchange Rate Bot](https://github.com/SadeepSachintha/FlyRates)
- **Domain:** `Real-Time Trackers & Automation Bots`
- **GitHub Repository:** [https://github.com/SadeepSachintha/FlyRates](https://github.com/SadeepSachintha/FlyRates)

#### ⚠️ Problem Statement
Importers, expatriates, and freelancers in Sri Lanka struggle to monitor volatile foreign exchange (FX) rates (USD, EUR, GBP, AED to LKR) due to expensive, paid API paywalls and rate-limited public APIs.

#### 💡 Architectural Solution
Built a 100% key-less, resilient foreign exchange intelligence bot and companion dashboard. Employs automated server-side web-scraping to collect real-time interbank buy/sell rates from premier Sri Lankan commercial banks. Operates an asynchronous Aiogram 3.x Telegram bot delivering on-demand FX conversion, automated daily rate broadcast alerts, and interactive Chart.js weekly trend charts.

#### 🛠️ Tech Stack & Protocols
`Python` `FastAPI` `Aiogram 3.x (Telegram Bot API)` `Chart.js` `SQLAlchemy` `Docker` `Hugging Face Spaces` `GitHub Actions`

---

### 28. [Sri Lankan Open Data ETL (DataOps)](https://github.com/SadeepSachintha/SL-Open-Data-Pipeline)
- **Domain:** `Real-Time Trackers & Automation Bots`
- **GitHub Repository:** [https://github.com/SadeepSachintha/SL-Open-Data-Pipeline](https://github.com/SadeepSachintha/SL-Open-Data-Pipeline)

#### ⚠️ Problem Statement
Public weather and agricultural market datasets in Sri Lanka are fragmented across disparate CSV, JSON, and legacy formats, lacking data quality validation, automated ingestion, or lakehouse structuring.

#### 💡 Architectural Solution
Designed an enterprise DataOps Lakehouse architecture following the Medallion pattern (Bronze raw, Silver cleaned/validated, Gold analytical). Automated ingestion workflows using Apache Airflow, stored object payloads in MinIO (S3-compatible), structured dimensional data in PostgreSQL and unstructured documents in MongoDB, with automated schema enforcement and data quality checks.

#### 🛠️ Tech Stack & Protocols
`Apache Airflow` `MinIO (S3)` `PostgreSQL` `MongoDB` `Docker`

---

### 33. [SL Government Exam Tracker Bot](https://github.com/SadeepSachintha/Government-Exam-Tracker)
- **Domain:** `Real-Time Trackers & Automation Bots`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Government-Exam-Tracker](https://github.com/SadeepSachintha/Government-Exam-Tracker)

#### ⚠️ Problem Statement
Public service job seekers and students frequently miss exam deadlines and admission card releases because official government portals do not provide automated alerts.

#### 💡 Architectural Solution
Built an automated web scraping daemon and Telegram notification bot. Regularly polls official government portals for new gazettes, exam notifications, and results releases, parses document metadata into an SQLite database, and instantly dispatches Telegram alert broadcasts with direct PDF download links. Paired with a dark-mode monitoring dashboard deployed on Railway.

#### 🛠️ Tech Stack & Protocols
`Python` `Flask` `SQLite` `Telegram Bot API` `Docker` `Railway`

---

### 34. [BIT Announcement Tracker](https://github.com/SadeepSachintha/BIT-Announcement-Tracker)
- **Domain:** `Real-Time Trackers & Automation Bots`
- **GitHub Repository:** [https://github.com/SadeepSachintha/BIT-Announcement-Tracker](https://github.com/SadeepSachintha/BIT-Announcement-Tracker)

#### ⚠️ Problem Statement
University of Colombo School of Computing (UCSC) BIT undergraduates must manually monitor multiple university websites and learning management portals to avoid missing critical exam notices.

#### 💡 Architectural Solution
Designed a multi-source web scraping aggregation bot. Ingests announcement feeds from the BIT VLE and official university domains, normalizes notification payloads, deduplicates alerts in an SQLite datastore, and broadcasts instantaneous notification updates to student Telegram channels.

#### 🛠️ Tech Stack & Protocols
`Python` `Flask` `BeautifulSoup` `SQLite` `JavaScript` `Telegram Bot API`

---

## 📁 Consumer, Web & Mobile Platforms

### 16. [Guest Pulse — Localized AI Reputation Hub](https://github.com/SadeepSachintha/Guest-Pulse)
- **Domain:** `Consumer, Web & Mobile Platforms`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Guest-Pulse](https://github.com/SadeepSachintha/Guest-Pulse)

#### ⚠️ Problem Statement
Boutique hotel managers face review fragmentation across Google, Booking.com, and TripAdvisor, struggling to isolate specific department complaints (housekeeping, dining, front desk) and deliver rapid, brand-consistent guest replies.

#### 💡 Architectural Solution
Developed a localized reputation intelligence platform. Aggregates guest reviews and processes them using a local Python FastAPI microservice powered by NLTK VADER sentiment analysis to extract aspect-level sentiment vectors. Provides interactive Chart.js sentiment trends, a sliding options drawer offering AI response recommendations categorized by tone (Professional, Empathetic, Promotional), General Manager warning alerts for negative reviews, and Levenshtein edit distance audits.

#### 🛠️ Tech Stack & Protocols
`Vue 3` `Laravel 12` `FastAPI` `Python` `NLTK VADER` `Chart.js` `SQLite` `Vanilla CSS` `Artisan Scheduler`

---

### 37. [Salon Colombia Pvt Ltd](https://github.com/SadeepSachintha/Salon-Colombia)
- **Domain:** `Consumer, Web & Mobile Platforms`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Salon-Colombia](https://github.com/SadeepSachintha/Salon-Colombia)

#### ⚠️ Problem Statement
Boutique luxury brands require an elegant digital storefront that loads instantaneously, handles bookings locally without complex database infrastructure, and communicates business operating hours dynamically.

#### 💡 Architectural Solution
Engineered a client-side web platform themed in luxury gold and charcoal. Employs LocalStorage for resilient client-side appointment scheduling, dynamically computes opening/closing status against Sri Lankan standard time (UTC+5:30), embeds interactive Leaflet.js mapping, and displays automated scheduled maintenance and outage notices.

#### 🛠️ Tech Stack & Protocols
`HTML5` `Vanilla CSS` `Vanilla JavaScript` `Leaflet.js` `LocalStorage` `Netlify`

---

### 38. [Zeylan — Premium DTF T-Shirt Customizer](https://github.com/SadeepSachintha/Zeylan)
- **Domain:** `Consumer, Web & Mobile Platforms`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Zeylan](https://github.com/SadeepSachintha/Zeylan)

#### ⚠️ Problem Statement
Custom apparel printing businesses face high customer drop-off when clients cannot preview their uploaded graphics on shirts in real time or calculate tiered volume print pricing before placing orders.

#### 💡 Architectural Solution
Built an interactive web application for Direct to Film (DTF) apparel printing. Features a live HTML5 Canvas mockup visualizer allowing customers to upload graphics, reposition/scale designs on 2D shirt templates, recalculate pricing dynamically based on artwork dimensions and tiered volume discounts, and complete orders via an automated WhatsApp order dispatch generator.

#### 🛠️ Tech Stack & Protocols
`HTML5` `Vanilla CSS` `Vanilla JavaScript` `HTML5 Canvas API` `WhatsApp API` `Netlify`

---

### 39. [LankaTransit Hub — Sri Lankan Train & Bus Schedules](https://github.com/SadeepSachintha/Sri-Lankan-Transportation-Hub)
- **Domain:** `Consumer, Web & Mobile Platforms`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Sri-Lankan-Transportation-Hub](https://github.com/SadeepSachintha/Sri-Lankan-Transportation-Hub)

#### ⚠️ Problem Statement
Commuters in Sri Lanka lack a consolidated transit schedule platform combining rail and bus routes, live vehicle tracking, multi-currency fare estimation, and offline ticket storage.

#### 💡 Architectural Solution
Engineered a comprehensive, high-performance transit portal and dashboard. Integrates Supabase with Row Level Security (RLS) and stored RPC procedures for schedule lookups, interactive Leaflet.js route mapping with real-time transit status alerts and weather hazard overlays, a dynamic fare calculator, a LocalStorage-backed digital ticket wallet with html2pdf.js ticket generation, and a multi-language transit operator analytics dashboard with Chart.js.

#### 🛠️ Tech Stack & Protocols
`HTML5` `Vanilla CSS` `Vanilla JavaScript` `Supabase (PostgreSQL & RLS)` `Leaflet.js` `Chart.js` `html2pdf.js` `Netlify`

---

### 40. [SS Labz — Custom Software & Web Agency](https://github.com/SadeepSachintha/SS-Labz)
- **Domain:** `Consumer, Web & Mobile Platforms`
- **GitHub Repository:** [https://github.com/SadeepSachintha/SS-Labz](https://github.com/SadeepSachintha/SS-Labz)

#### ⚠️ Problem Statement
Modern software engineering agencies need high-impact digital brand surfaces that stand out from generic templates and communicate technical excellence, speed, and design mastery.

#### 💡 Architectural Solution
Designed and developed the flagship agency website for SS Labz. Built with a sleek cyberpunk dark aesthetic, high-frame-rate CSS micro-interactions, an interactive 3D-flipping digital business card, dynamic vCard contact exporter, a custom HTML5 canvas social badge generator, and a secure Web3Forms API contact submission system.

#### 🛠️ Tech Stack & Protocols
`HTML5` `Vanilla CSS` `Vanilla JavaScript` `vCard API` `HTML5 Canvas API` `Web3Forms` `Netlify`

---

### 41. [Ceylon Tourism (Web & Native Mobile App)](https://github.com/SadeepSachintha/Ceylon-Tourism)
- **Domain:** `Consumer, Web & Mobile Platforms`
- **GitHub Repository:** [https://github.com/SadeepSachintha/Ceylon-Tourism](https://github.com/SadeepSachintha/Ceylon-Tourism)

#### ⚠️ Problem Statement
International tourists exploring Sri Lanka face patchy mobile internet in rural tourist zones, losing access to online itinerary bookings, navigation routes, and travel budget planners.

#### 💡 Architectural Solution
Developed a travel platform featuring a responsive web application and companion Native Mobile App (Flutter & Dart). The web platform provides a multi-step booking wizard with Netlify Forms, while the Flutter mobile app delivers an interactive multi-step itinerary planner, daily budget tracking in multiple currencies, and offline-accessible digital boarding passes.

#### 🛠️ Tech Stack & Protocols
`Flutter` `Dart` `HTML5` `Vanilla CSS` `Vanilla JavaScript` `Lucide Icons` `Netlify Forms` `Netlify`

---

### 42. [AuraHR — SaaS Portal, PWA & Native Mobile App](https://github.com/SadeepSachintha/AuraHR)
- **Domain:** `Consumer, Web & Mobile Platforms`
- **GitHub Repository:** [https://github.com/SadeepSachintha/AuraHR](https://github.com/SadeepSachintha/AuraHR)

#### ⚠️ Problem Statement
Modern enterprises with remote and field employees face time fraud, delayed leave sign-offs, and payroll calculation errors when attendance tracking requires on-premise hardware.

#### 💡 Architectural Solution
Architected a multi-tenant SaaS HR portal featuring a Progressive Web App (PWA) with service worker caching and a native Flutter mobile application. Supports biometric fingerprint authentication, offline-first SQLite sync queues, geofenced GPS clock-in validation on interactive Leaflet maps, serverless PHP API routing to Supabase Cloud DB, and dynamic attendance analytics via Chart.js.

#### 🛠️ Tech Stack & Protocols
`Flutter` `Dart` `Progressive Web App (PWA)` `Supabase` `PHP` `Node.js` `HTML5` `Vanilla CSS` `Vanilla JavaScript` `Chart.js` `Leaflet.js` `Netlify`

---
