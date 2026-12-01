# AI Advent Calendar — December 2026

**31 days · 31 topics · Strictly 45–60 minutes per day**

A curriculum for building stronger AI engineering fundamentals, covering mathematical intuition, model training, inference, application engineering, agentic systems, and AI security.

## Phase 1 — Core AI foundations

*December 1–6 · Understand how AI models actually work.*

| Day | Topic | Learning scope | Time |
|---|---|---|---:|
| 01 | Tokenization | BPE, vocabulary, special tokens and token IDs. Manually simulate a tokenizer. | 55 min |
| 02 | Embeddings & Vector Mathematics | Vector dimensions, dot products, cosine similarity and semantic relationships using simple numbers. | 60 min |
| 03 | Neural Networks & Learning | Loss functions, gradient descent, backpropagation and learning rates. Manually calculate a weight update. | 60 min |
| 04 | Transformer Architecture | Attention, feed-forward networks, positional encoding, residual connections and normalization. Follow a token through the model. | 60 min |
| 05 | LLM Sampling | Logits, softmax, temperature, top-k and top-p. Calculate token probabilities and understand generation decisions. | 50 min |
| 06 | GPU Architecture for AI | CUDA, tensor cores, parallel computation, VRAM and memory bandwidth. Understand why GPUs are suited to AI workloads. | 60 min |

## Phase 2 — Model training, optimization & inference

*December 7–14 · Understand how models are trained, improved and run efficiently.*

| Day | Topic | Learning scope | Time |
|---|---|---|---:|
| 07 | LLM Fine-Tuning & SFT | Training data formats, next-token prediction loss, loss masking, epochs and how fine-tuning modifies weights. | 60 min |
| 08 | LoRA, QLoRA & PEFT | Low-rank matrix decomposition, adapter training, rank selection and weight merging using small matrices. | 60 min |
| 09 | RLHF & DPO | Preference datasets, reward models and preference optimization. Work through a simplified DPO loss example. | 60 min |
| 10 | GRPO & RLVR | Group-relative rewards, advantage estimation and verifiable feedback. Calculate relative advantages for generated answers. | 60 min |
| 11 | Knowledge Distillation | Teacher-student architectures, soft targets and how smaller models learn from larger models. Compare probability distributions. | 50 min |
| 12 | Model Quantization | FP32, FP16, BF16, INT8 and INT4. Quantize a small weight matrix and calculate memory savings. | 55 min |
| 13 | Mixture of Experts (MoE) | Expert routing, gating networks and sparse activation. Calculate total versus active parameters. | 55 min |
| 14 | LLM Inference & KV Caching | Prefill, decoding, KV cache, batching and inference bottlenecks. Calculate cache memory requirements. | 60 min |

## Phase 3 — AI application engineering

*December 15–20 · Build practical, reliable AI applications.*

| Day | Topic | Learning scope | Time |
|---|---|---|---:|
| 15 | FastAPI for AI Applications | API endpoints, Pydantic, async execution, request validation and streaming. Build a minimal LLM endpoint. | 60 min |
| 16 | Structured Outputs & Function Calling | JSON schemas, constrained decoding, tool selection and argument generation. Implement a validated tool call. | 50 min |
| 17 | RAG Internals & Vector Databases | Chunking, indexing, approximate nearest-neighbour search and HNSW. Trace how document retrieval actually works. | 60 min |
| 18 | Advanced Retrieval & Reranking | BM25, hybrid search, bi-encoders, cross-encoders and reciprocal rank fusion. Manually combine ranked results. | 60 min |
| 19 | LLM Evals & Benchmarking | Golden datasets, evaluation metrics, LLM-as-a-judge, judge biases and regression testing. Design a small evaluation dataset. | 60 min |
| 20 | Multimodal & Voice AI | Vision and audio encoders, modality alignment, speech-to-text pipelines and native speech-to-speech architectures. | 60 min |

## Phase 4 — Agentic AI & production systems

*December 21–26 · Understand the engineering behind modern AI agents.*

| Day | Topic | Learning scope | Time |
|---|---|---|---:|
| 21 | Model Context Protocol (MCP) | Client-server architecture, transports, tools, resources and protocol messages. Trace a complete MCP tool call. | 55 min |
| 22 | Agentic Design Patterns | ReAct, planner-executor, reflection, state machines and multi-agent systems. Agents versus deterministic workflows. | 55 min |
| 23 | Harness Engineering | Agent execution loops, tool orchestration, skills, permissions, state management and failure recovery. | 55 min |
| 24 | Context Engineering & Agent Memory | Context assembly, compaction, prompt caching, episodic and semantic memory. Design a context management strategy. | 60 min |
| 25 | Agentic Evals | Trajectory evaluation, tool-call correctness, task completion, state verification and agent reliability. | 55 min |
| 26 | AI Observability & LLMOps | Traces, spans, latency, token consumption, versioning and production monitoring. Analyse an agent execution trace. | 50 min |

## Phase 5 — AI security

*December 27–31 · Learn how AI systems fail and how to protect them.*

| Day | Topic | Learning scope | Time |
|---|---|---|---:|
| 27 | Prompt Injection & Jailbreaking | Direct and indirect injection, instruction hierarchy, trust boundaries and defensive limitations. | 55 min |
| 28 | AI Guardrails | Input/output validation, semantic filtering, PII detection and layered safety controls. Design a guardrail pipeline. | 55 min |
| 29 | Agentic AI & MCP Security | Tool poisoning, excessive agency, privilege escalation, sandboxing, least-privilege access and human approval. | 60 min |
| 30 | Data Poisoning & AI Supply Chain Security | Training-data poisoning, model backdoors, RAG poisoning, unsafe serialization and dependency verification. | 50 min |
| 31 | AI Red Teaming | Threat modelling, adversarial testing, attack success rates and mitigation verification. Design a controlled security evaluation suite. | 60 min |

## Curriculum breakdown

| Phase | Days |
|---|---:|
| Core AI foundations | 6 |
| Model training, optimization & inference | 8 |
| AI application engineering | 6 |
| Agentic AI & production systems | 6 |
| AI security | 5 |
| **Total** | **31** |

**Total planned study time:** 29h 25m · **Daily average:** 56.9 minutes

## Standard format for every lesson

| Section | Time | Objective |
|---|---:|---|
| Intuition & motivation | 5 min | What problem does this solve? Why does it exist? |
| Core concepts | 15 min | Terminology, architecture and theoretical understanding. |
| Under the hood | 20 min | Simplified mathematics or a technical walkthrough, scaled to a real-world system. |
| Practical application | 15 min | A small coding exercise, worked example or engineering scenario. |
| Knowledge check | 5 min | 3–5 questions to test understanding. |
| **Maximum total** | **60 min** | No mandatory homework beyond the allocated time. |

For shorter lessons, proportionally reduce the theory and practical sections. Any required reading or video counts towards the daily time limit.

## Learning rules

- **Simple mathematics:** Start with small numbers, vectors and matrices before extrapolating to actual LLM dimensions.
- **Depth over breadth:** Understand a few important mechanisms properly rather than memorizing twenty definitions.
- **Engineering perspective:** Cover why a technique exists, when to use it, when not to use it and its trade-offs.
- **Framework-independent first:** Understand the underlying mechanism before learning how a library abstracts it.
- **Reliable resources:** Prefer official documentation, original research papers and high-quality technical explanations.
- **Strict timeboxing:** Stop at 60 minutes. No mandatory additional reading or lengthy model-training exercises.

## Learning order rationale

GPU architecture precedes fine-tuning, function calling precedes MCP, LLM evals precede agentic evals, and red teaming comes at the end as a cumulative security exercise. All 29 previously approved topics and the two new additions (GPU Architecture for AI and AI Guardrails) are included.

The goal is not to master 31 entire disciplines in a month. It is to build a strong technical mental model of each topic that can be applied in projects, engineering interviews and further independent study.

## Progress tracker

- [ ] Day 01 — Tokenization (55 min)
- [ ] Day 02 — Embeddings & Vector Mathematics (60 min)
- [ ] Day 03 — Neural Networks & Learning (60 min)
- [ ] Day 04 — Transformer Architecture (60 min)
- [ ] Day 05 — LLM Sampling (50 min)
- [ ] Day 06 — GPU Architecture for AI (60 min)
- [ ] Day 07 — LLM Fine-Tuning & SFT (60 min)
- [ ] Day 08 — LoRA, QLoRA & PEFT (60 min)
- [ ] Day 09 — RLHF & DPO (60 min)
- [ ] Day 10 — GRPO & RLVR (60 min)
- [ ] Day 11 — Knowledge Distillation (50 min)
- [ ] Day 12 — Model Quantization (55 min)
- [ ] Day 13 — Mixture of Experts (MoE) (55 min)
- [ ] Day 14 — LLM Inference & KV Caching (60 min)
- [ ] Day 15 — FastAPI for AI Applications (60 min)
- [ ] Day 16 — Structured Outputs & Function Calling (50 min)
- [ ] Day 17 — RAG Internals & Vector Databases (60 min)
- [ ] Day 18 — Advanced Retrieval & Reranking (60 min)
- [ ] Day 19 — LLM Evals & Benchmarking (60 min)
- [ ] Day 20 — Multimodal & Voice AI (60 min)
- [ ] Day 21 — Model Context Protocol (MCP) (55 min)
- [ ] Day 22 — Agentic Design Patterns (55 min)
- [ ] Day 23 — Harness Engineering (55 min)
- [ ] Day 24 — Context Engineering & Agent Memory (60 min)
- [ ] Day 25 — Agentic Evals (55 min)
- [ ] Day 26 — AI Observability & LLMOps (50 min)
- [ ] Day 27 — Prompt Injection & Jailbreaking (55 min)
- [ ] Day 28 — AI Guardrails (55 min)
- [ ] Day 29 — Agentic AI & MCP Security (60 min)
- [ ] Day 30 — Data Poisoning & AI Supply Chain Security (50 min)
- [ ] Day 31 — AI Red Teaming (60 min)
