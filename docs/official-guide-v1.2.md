# AIF-C01 exam guide — version 1.2 (published 2026-10-29), objectives verbatim

Source: https://docs.aws.amazon.com/en_us/aws-certification/latest/ai-practitioner-01/ (fetched 2026-12-06).
Exam updates are reflected ~1 month after publication → exams in Dec 2026 use v1.2.

## D1 Fundamentals of AI and ML (20%)
**1.1 Explain basic AI concepts and terminologies.**
- Define basic AI terms (AI, ML, deep learning, neural networks, computer vision, NLP, model, algorithm, training and inferencing, bias, fairness, fit, LLM, GenAI, **agentic AI**).
- Similarities and differences between AI, ML, GenAI, deep learning, and **agentic AI**.
- Types of inferencing (batch, real-time, asynchronous, serverless).
- Types of data (labeled/unlabeled, tabular, time-series, image, text, structured/unstructured).
- Types of learning (supervised, unsupervised, reinforcement learning methods).

**1.2 Identify practical use cases for AI.**
- Applications where AI/ML provides value (assist human decision making, solution scalability, automation).
- When AI/ML is not appropriate (cost-benefit analyses, a specific outcome needed instead of a prediction).
- Select techniques (regression, classification, clustering).
- Real-world applications (computer vision, NLP, speech recognition, recommendation systems, fraud detection, forecasting, knowledge bases, **agentic AI**).
- Capabilities of AWS managed AI/ML services (SageMaker AI, Transcribe, Translate, Comprehend, Lex, Polly).
- **When traditional ML models vs FMs are appropriate** (regulatory concerns, explainability requirements, operational constraints).

**1.3 Describe the AI/ML development lifecycle.**
- Components of an AI/ML pipeline.
- **Sources of FM models** (open source pre-trained models, training custom models).
- **Methods to use a model in production** (managed API service, self-hosted API).
- AWS services for each pipeline stage (Amazon Bedrock, **Amazon Quick, Kiro**, SageMaker AI).
- MLOps (experimentation, repeatable processes, scalable systems, managing technical debt, production readiness, model monitoring, re-training).
- Model metrics (accuracy, precision, recall, F1) and business metrics (cost per user, development costs, customer feedback, ROI).

## D2 Fundamentals of GenAI (24%)
**2.1 Basic GenAI concepts.**
- Tokens, chunking, embeddings, vectors, prompt engineering, transformer LLMs, FMs, multi-modal, diffusion.
- Use cases (image/video/audio generation, summarization, AI assistants, translation, code generation, customer service agents, search, recommendation engines).
- FM lifecycle (data selection, model selection, pre-training, fine-tuning, evaluation, deployment, feedback).
- **Token-based pricing model and its effect on cost and performance for inference.**
- **Role of context engineering in FM applications.**
- **Foundational agentic AI concepts** (multi-agent system patterns, **Model Context Protocol (MCP)** and its role connecting agents to external systems, multi-agent communication patterns, memory management, tool usage, workflow orchestration).

**2.2 Capabilities and limitations.**
- Advantages (adaptability, responsiveness, conversational capabilities, content generation).
- Disadvantages (hallucinations, interpretability, inaccuracy, nondeterminism).
- Selection factors (model types, performance requirements, capabilities, constraints, compliance, cost, latency, model complexity).
- Business value/metrics (cross-domain performance, ROI, efficiency, conversion rate, ARPU, accuracy, CLV).

**2.3 AWS infrastructure and technologies for GenAI.**
- Services: Amazon Bedrock, SageMaker AI, SageMaker JumpStart, **Amazon Quick, Kiro, Strands Agents, Amazon Bedrock AgentCore**.
- Advantages (accessibility, lower barrier to entry, efficiency, cost-effectiveness, speed to market, business objectives).
- Benefits of AWS infrastructure (security, compliance, responsibility, safety).
- Cost tradeoffs (responsiveness, availability, redundancy, performance, regional coverage, token-based pricing, provisioned throughput, custom models).

## D3 Applications of Foundation Models (28%)
**3.1 Design considerations.**
- FM selection criteria (cost, modality, latency, multi-lingual, model size, model complexity, customization, input/output length, **prompt caching**).
- Inference parameters (temperature, input/output length).
- RAG and business applications (Amazon Bedrock Knowledge Bases).
- Vector DB services (OpenSearch Service, Aurora, Neptune, RDS for PostgreSQL).
- Cost tradeoffs of customization (pre-training, fine-tuning, **in-context learning**, RAG, **model distillation**).
- Role and business applications of AI agents.

**3.2 Prompt engineering.**
- Concepts/constructs (context, instruction, negative prompts).
- Techniques (chain-of-thought, zero-shot, single-shot, few-shot, prompt templates).
- Benefits/best practices (response quality, experimentation, guardrails, discovery, specificity and concision, using multiple comments).
- Risks (exposure, poisoning, hijacking, jailbreaking).
- **Prompt versioning and management with Amazon Bedrock Prompt Management.**

**3.3 Training and fine-tuning.**
- Key elements (pre-training, fine-tuning, continuous pre-training, distillation).
- Methods (instruction tuning, domain adaptation, transfer learning, continuous pre-training).
- Data preparation (curation, governance, size, labeling, representativeness, RLHF).

**3.4 Evaluate FM performance.**
- Approaches (human-in-the-loop, benchmark datasets, Amazon Bedrock Model Evaluation).
- Metrics (ROUGE, BLEU, BERTScore, **LLM-as-a-judge**).
- Business objectives (productivity, user engagement, task engineering).
- **Evaluate applications built with FMs (RAG, agents, workflows).**
- **Business alignment metrics (task completion rate, user satisfaction, cost per interaction).**

## D4 Guidelines for Responsible AI (14%)
**4.1 Responsible AI systems.**
- Features (bias, fairness, inclusivity, robustness, safety, veracity).
- Tools (Amazon Bedrock Guardrails).
- **Responsible model selection (environmental considerations, sustainability).**
- Legal risks (IP infringement, biased outputs, loss of customer trust, end user risk, hallucinations).
- Dataset characteristics (inclusivity, diversity, curated sources, balanced).
- Effects of bias and variance (demographic groups, inaccuracy, overfitting, underfitting).
- Tools to detect/monitor bias, trustworthiness, truthfulness (**analyzing label quality, human audits, subgroup analysis**).

**4.2 Transparent and explainable models.**
- Transparent/explainable vs not.
- Tools (SageMaker Model Cards, Bedrock Model Evaluations, open source models, data, licensing).
- Tradeoffs safety vs transparency (interpretability vs performance).
- Human-centered design for explainable AI (user-feedback mechanisms, AI decision transparency).

## D5 Security, Compliance, and Governance (14%)
**5.1 Secure AI systems.**
- Services (IAM roles/policies/permissions, encryption, Macie, PrivateLink, shared responsibility, **Amazon Bedrock AgentCore Identity, Policy in AgentCore**, Bedrock Guardrails).
- Source citation and data origins (data lineage, data cataloging, SageMaker Model Cards).
- Secure data engineering (data quality, privacy-enhancing technologies, access control, data integrity).
- Security/privacy considerations (application security, threat detection, vulnerability management, infrastructure protection, prompt injection, encryption at rest/in transit, **data leakage prevention, output filtering and validation, audit trail and logging for AI interactions**, toxicity).
- **Hallucination detection and grounding (RAG grounding, output validation, confidence scoring).**

**5.2 Governance and compliance.**
- Services (AWS Config, Amazon Inspector, AWS Artifact, AWS CloudTrail, AWS Trusted Advisor).
- Data governance (lifecycles, logging, residency, monitoring, observation, retention).
- Governance protocols (policies, review cadence, review strategies, Generative AI Security Scoping Matrix, transparency standards, team training).

## In-scope services (v1.2)
Analytics: Data Exchange, EMR, Glue, Glue DataBrew, Lake Formation, OpenSearch Service, Amazon Quick, Redshift ·
Cost: Budgets, Cost Explorer · Compute: EC2, Lambda · Containers: ECS, EKS ·
Database: Aurora, DocumentDB, DynamoDB, ElastiCache, Neptune, RDS · Developer Tools: **Kiro, Strands Agents** ·
ML: Bedrock, **Bedrock AgentCore**, Comprehend, Lex, **Nova**, Personalize, Polly, Rekognition, SageMaker AI, SageMaker JumpStart, Textract, Transcribe, Translate, **AWS Transform** ·
Mgmt & Gov: CloudTrail, CloudWatch, Config, Trusted Advisor, Well-Architected Tool · Networking: CloudFront, VPC ·
Security: Artifact, IAM, Inspector, KMS, Macie, Secrets Manager · Storage: S3, S3 Glacier.

Not in either list (non-exhaustive lists): Kendra, Q Business, Q Developer, A2I, Forecast, Fraud Detector, Audit Manager,
Ground Truth, Mechanical Turk, PartyRock → keep as secondary/distractors, do not make them the focus.
Explicitly out of scope (relevant): GuardDuty, Security Hub, Cognito, WAF, Shield, Detective, Security Lake, Clean Rooms.
