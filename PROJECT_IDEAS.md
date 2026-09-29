# Portfolio Projects That Stand Out for FDE / Solutions Engineering (AI)

What FDE/SE hiring managers actually screen a portfolio for:

1. **Speed-to-POC** — can you stand up a convincing demo on a customer's problem fast?
2. **Integration with messy real systems** — APIs, auth, legacy data; not toy datasets.
3. **Production rigor** — evals, observability, cost/latency awareness, guardrails.
4. **Communication** — a recruiter spends ~60 seconds: live demo link, 2-minute video,
   architecture diagram, and a metrics table beat any wall of text.

A project only counts if it has: **live URL + short demo video + architecture diagram +
eval/metrics table**. A GitHub repo alone is table stakes.

---

## The four candidate ideas

### 1. ⭐ POC Factory — config-driven enterprise AI assistant (RECOMMENDED)

One codebase that spins up a fully branded, client-specific RAG + agent assistant from a
config file and a document dump. Demo it with 2–3 fictional "clients" (e.g., a fab
equipment vendor, an insurer, a government agency) switchable from one deployment.

- **Why it stands out:** this *is* the FDE job — repeatable demo engineering. The pitch
  line writes itself: *"I can stand up a credible enterprise POC in under an hour."*
  Nobody else's portfolio has this; everyone has a chatbot.
- **Proof artifacts:** client switcher demo, per-client eval scores, cost/latency
  dashboard, a one-page "discovery brief" per fictional client (an FDE deliverable in
  itself).

### 2. ERP Copilot — agent operating a real legacy system

Deploy open-source Odoo (or ERPNext), then build an agent that takes natural language —
*"create a quote for 50 units for Acme, but check stock first"* — and executes real tool
calls against the live ERP API with human-in-the-loop confirmation for writes.

- **Why it stands out:** integration against a stateful, authenticated, real enterprise
  system. Screenshots of the agent's actions appearing inside Odoo are extremely
  convincing.
- **Cost:** highest setup effort (running Odoo, learning its API).

### 3. theta-agent v2 — hosted, evaluated, observable

Upgrade the existing CLI agent into a deployed web app: streaming UI, tools exposed via
an MCP server, an eval suite that scores proposed strategies against historical
backtests, and a cost/latency dashboard.

- **Why it stands out:** leverages an existing asset; adds the "production rigor" signal
  (evals + observability) that the CLI version lacks. Lowest effort of the four.

### 4. Eval-driven RAG benchmark — productionize the BTO assistant

Build a golden dataset of ~100 Q&A pairs from HDB policy pages, then publish a rigorous
comparison: naive RAG vs. DSPy-optimized vs. reranker variants, with retrieval and
answer-quality metrics. Live demo + benchmark blog post.

- **Why it stands out:** evals are the #1 thing AI companies say candidates lack; pairs
  perfectly with the blog (communication signal). Very relatable in SG interviews.

### Recommendation

Do **#1 (POC Factory)** as the flagship — it's the only one that demonstrates the actual
shape of FDE work. Fold #4's eval harness into it (evals per client config), and keep
**#3** as a quick weekend win since theta-agent already exists. Skip #2 unless a target
company is Palantir-style heavy on legacy integration — or add a "live system" tool to
one POC Factory client as a stretch goal.

---

## Project plan: POC Factory (6 weeks, ~6–10 hrs/week)

**Stack:** Next.js frontend · FastAPI backend · Anthropic API (tool use + citations) ·
embeddings + vector store (Vertex AI or pgvector) · Cloud Run + GCS (plays to the GCP
story) · Langfuse (or homegrown) tracing.

### Week 1 — Discovery artifacts + scaffold
- Invent 2 fictional clients with distinct domains and gather/synthesize a doc corpus
  for each (manuals, policy docs, FAQs).
- Write a 1-page **discovery brief** per client: stakeholders, pain, success criteria.
  (Publish these — they prove discovery skill, not just coding.)
- Scaffold monorepo; define the client config schema: branding, corpus path, system
  prompt, enabled tools, eval set path.
- **Exit:** `config/acme.yaml` renders a branded empty shell at a URL.

### Week 2 — Core RAG + agent loop
- Ingestion pipeline: chunking, embeddings, vector store per client.
- Agent loop on the Anthropic API with tool use: `search_docs`, `get_document`, plus one
  client-specific tool (e.g., a mock pricing API).
- Citations in every answer (non-negotiable for enterprise credibility).
- **Exit:** both clients answer corpus questions correctly with citations.

### Week 3 — Observability + admin console
- Trace every conversation: tool calls, tokens, cost, latency.
- Admin page: conversation explorer, per-client cost/latency stats.
- **Exit:** you can replay any conversation and see its full trace and cost.

### Week 4 — Eval harness
- 25–40 golden Q&A pairs per client; retrieval metrics (hit rate) + LLM-as-judge for
  answer quality; one command runs the whole suite.
- Run evals in CI; README badge with current scores.
- **Exit:** eval table per client, e.g., "92% answer quality, p50 latency 2.1s,
  $0.004/query".

### Week 5 — Deploy + harden
- Cloud Run deployment, basic auth, rate limiting, nightly demo-data reset.
- Polish the client switcher UX (this is the money shot of every demo).
- **Exit:** stable public URL you'd happily open in an interview.

### Week 6 — Packaging (do not skip)
- 2–3 minute demo video: discovery brief → config file → live branded assistant → eval
  dashboard. Tell it as a client story, not a feature tour.
- Architecture diagram in the README.
- Blog post: "Anatomy of a one-hour enterprise AI POC".
- Update the portfolio Projects card: Problem / Built / **Result with real numbers**.

### Definition of done
- [ ] Live URL with ≥2 switchable clients
- [ ] Demo video linked from portfolio + README
- [ ] Architecture diagram
- [ ] Eval table with real numbers in README and portfolio card
- [ ] Discovery briefs published
- [ ] Blog post live

### Stretch goals
- Third client whose tools hit a *real* external system (Odoo/ERPNext — folds in idea #2)
- DSPy-optimized prompt variant with before/after eval scores (folds in idea #4)
- "New client onboarding" timer: record yourself going from doc dump to working POC in
  under an hour
